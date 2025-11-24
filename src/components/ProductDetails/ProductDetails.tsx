"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Product } from "@/app/types/Product";
import styles from "./ProductDetails.module.css";

interface ProductDetailsProps {
  product: Product;
}

const ProductDetails = ({ product }: ProductDetailsProps) => {
  const imageSrc =
    product.images && product.images.length > 0 ? product.images[0] : "";

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>

        <Link href="/products" className={styles.backLink}>
          <ArrowLeft size={20} />
          Назад к товарам
        </Link>

        <div className={styles.content}>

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

          <div className={styles.info}>
            <h2 className={styles.title}>{product.title}</h2>

            <div className={styles.price}>${product.price.toFixed(2)}</div>

            <div className={styles.description}>{product.description}</div>

            <div className={styles.category}>
              <span>Категория:</span> {product.category}
            </div>

            <div className={styles.reviewsSection}>
              <h3>Отзывы</h3>
              {product.reviews && product.reviews.length > 0 ? (
                product.reviews.map((review, index) => (
                  <div key={index} className={styles.review}>
                    <div className={styles.reviewRating}>
                      Рейтинг: {review.rating}/5
                    </div>
                    <p className={styles.reviewComment}>{review.comment}</p>
                    <small>
                      Автор: {review.reviewerName} ({review.reviewerEmail}) |
                      Дата: {review.date}
                    </small>
                  </div>
                ))
              ) : (
                <p>Пока нет отзывов.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default  ProductDetails;
