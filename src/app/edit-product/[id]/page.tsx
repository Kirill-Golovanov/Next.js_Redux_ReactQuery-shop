"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { useQuery, useQueryClient } from "@tanstack/react-query";

import { RootState, AppDispatch } from "@/store/store";
import { updateProduct } from "@/store/slices/productsSlice";
import { fetchProductById } from "@/api/fetchProductById";
import ProductForm, {
  ProductFormData,
} from "@/components/ProductForm/ProductForm";
import styles from "./EditProductPage.module.css";
import { Product } from "@/app/types/Product";

const OVERRIDES_KEY = "productOverrides";

const EditProductPage = () => {
  const { id } = useParams();
  const productId = Number(id);
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const queryClient = useQueryClient();

  // Ищем в своих товарах (Redux)
  const localProduct = useSelector((state: RootState) =>
    state.products.products.find((p) => p.id === productId)
  );

  // Если не найден — грузим с API
  const { data: apiProduct, isLoading: isLoadingApi } = useQuery({
    queryKey: ["product", productId],
    queryFn: () => fetchProductById(productId),
    enabled: !localProduct && productId <= 1000,
    staleTime: 5 * 60 * 1000,
  });

  // Применяем переопределения из localStorage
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

  // Если товар не найден — уходим
  useEffect(() => {
    if (!isLoadingApi && !product) {
      router.replace("/products");
    }
  }, [product, isLoadingApi, router]);

  if (isLoadingApi) {
    return <div className={styles.loading}>Загрузка...</div>;
  }

  if (!product) return null;

  const handleSubmit = (data: ProductFormData) => {
    const updatedProduct: Product = {
      ...product,
      title: data.title.trim(),
      price: Number(data.price),
      description: data.description.trim(),
      category: data.category.trim(),
      images: [data.image.trim()],
    };

    if (productId > 1000) {
      // Свой товар — обновляем в Redux
      dispatch(updateProduct(updatedProduct));
    } else {
      // API-товар — сохраняем переопределение в localStorage
      const overrides = JSON.parse(localStorage.getItem(OVERRIDES_KEY) || "{}");
      overrides[productId] = updatedProduct;
      localStorage.setItem(OVERRIDES_KEY, JSON.stringify(overrides));

      // Обновляем кэш React Query
      queryClient.setQueryData(["product", productId], updatedProduct);
    }

    // Плавный редирект
    setTimeout(() => router.push("/products"), 800);
  };

  const initialData: Partial<ProductFormData> = {
    title: product.title,
    price: String(product.price),
    description: product.description,
    category: product.category,
    image: product.images?.[0] || "",
  };

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <div className={styles.header}>
          <h1 className={styles.title}>Редактировать товар</h1>
          <p className={styles.subtitle}>ID: {product.id}</p>
        </div>

        <ProductForm
          initialData={initialData}
          onSubmit={handleSubmit}
          onCancel={() => router.push("/products")}
          submitText="Сохранить изменения"
        />
      </div>
    </div>
  );
};

export default EditProductPage;
