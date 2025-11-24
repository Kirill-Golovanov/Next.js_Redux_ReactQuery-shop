"use client";

import { useParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { fetchProductById } from "@/api/fetchProductById";
import ProductDetails from "@/components/ProductDetails/ProductDetails";
import styles from "./ProductDetailPage.module.css";

const OVERRIDES_KEY = "productOverrides";

const ProductDetailPage = () => {
  const { id } = useParams();
  const productId = Number(id);
  const router = useRouter();

  // Сначала ищем в своих товарах (Redux)
  const localProduct = useSelector((state: RootState) =>
    state.products.products.find((p) => p.id === productId)
  );

  // Если не свой — грузим с API
  const {
    data: apiProduct,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["product", productId],
    queryFn: () => fetchProductById(productId),
    enabled: !localProduct && productId <= 1000,
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });

  // Применяем переопределения из localStorage (редактирование API-товара)
  const overriddenProduct = apiProduct
    ? (() => {
        try {
          const overrides = JSON.parse(
            localStorage.getItem(OVERRIDES_KEY) || "{}"
          );
          return overrides[productId]
            ? { ...apiProduct, ...overrides[productId] }
            : apiProduct;
        } catch {
          return apiProduct;
        }
      })()
    : null;

  const product = localProduct || overriddenProduct || apiProduct;

  // Если товар не найден — уходим на список
  if (!isLoading && !product) {
    router.replace("/products");
    return null;
  }

  return (
    <div className={styles.container}>
      {isLoading && <div className={styles.loading}>Загрузка товара...</div>}

      {error && <div className={styles.error}>Не удалось загрузить товар</div>}

      {product && !isLoading && <ProductDetails product={product} />}
    </div>
  );
};

export default ProductDetailPage;
