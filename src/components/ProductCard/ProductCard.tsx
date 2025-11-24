"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Edit2, Trash2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import {
  toggleFavorite,
  deleteProduct,
  deleteApiProduct,
} from "@/store/slices/productsSlice";
import { RootState } from "@/store/store";
import { Product } from "@/app/types/Product";
import styles from "./ProductCard.module.css";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const dispatch = useDispatch();

  const favoriteIds = useSelector(
    (state: RootState) => state.products.favoriteIds
  );
  const isFavorite = favoriteIds.includes(product.id);

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    dispatch(toggleFavorite(product.id));
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();

    if (!confirm("Удалить товар навсегда?")) return;

    if (product.id <= 1000) {
      // API-товар — просто удаляем из Redux
      dispatch(deleteApiProduct(product.id));
    } else {
      // Свой товар
      dispatch(deleteProduct(product.id));
    }

  };

  const imageSrc =
    product.images && product.images.length > 0 ? product.images[0] : "";

  return (
    <div className={styles.card}>
      <Link href={`/products/${product.id}`} className={styles.link}>
        <div className={styles.imageWrapper}>
          {imageSrc ? (
            <Image
              src={imageSrc}
              alt={product.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className={styles.image}
              priority={false}
            />
          ) : (
            <div className={styles.placeholder}>
              <span>Изображение недоступно</span>
            </div>
          )}
        </div>

        <div className={styles.content}>
          <h3 className={styles.title}>{product.title}</h3>
          <p className={styles.price}>${product.price.toFixed(2)}</p>
          <p className={styles.category}>{product.category}</p>
        </div>
      </Link>

      <div className={styles.actions} onClick={(e) => e.stopPropagation()}>
        <button
          onClick={handleToggleFavorite}
          className={`${styles.actionBtn} ${isFavorite ? styles.favorite : ""}`}
          aria-label={
            isFavorite ? "Убрать из избранного" : "Добавить в избранное"
          }
        >
          <Heart
            size={20}
            fill={isFavorite ? "#ec4899" : "none"}
            stroke={isFavorite ? "#ec4899" : "currentColor"}
          />
        </button>

        <Link
          href={`/edit-product/${product.id}`}
          className={styles.actionBtn}
          onClick={(e) => e.stopPropagation()}
        >
          <Edit2 size={20} />
        </Link>

        <button
          onClick={handleDelete}
          className={`${styles.actionBtn} ${styles.deleteBtn}`}
          aria-label="Удалить товар"
        >
          <Trash2 size={20} />
        </button>
      </div>
    </div>
  );
}

export default ProductCard;