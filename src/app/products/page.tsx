// "use client";

// import { useMemo, useEffect } from "react";
// import { useRouter, useSearchParams } from "next/navigation";
// import { useSelector } from "react-redux";
// import { useQuery } from "@tanstack/react-query";
// import { useTransition } from "react";
// import { RootState } from "@/store/store";
// import ProductCard from "@/components/ProductCard/ProductCard";
// import Pagination from "@/components/Pagination/Pagination";
// import CardsViewFilter from "@/components/CardsViewFilter/CardsViewFilter";
// import CardsFilters from "@/components/CardsFilters/CardsFilters";
// import { fetchAllProducts } from "@/api/fetchAllProducts";
// import { Product } from "../types/Product";

// import styles from "./ProductsPage.module.css";

// const PAGE_SIZE = 20;

// const ProductsPage = () => {
//   const router = useRouter();
//   const searchParams = useSearchParams();
//   const [isPending, startTransition] = useTransition();

//   // URL параметры
//   const page = Math.max(1, Number(searchParams.get("page") ?? "1"));
//   const search = searchParams.get("search") ?? "";
//   const category = searchParams.get("category") ?? "";
//   const myOnly = searchParams.get("my") === "true";
//   const tab = searchParams.get("tab") === "favorites" ? "favorites" : "all";

//   // Redux состояние
//   const {
//     products: customProducts,
//     favoriteIds,
//     deletedApiIds,
//   } = useSelector((state: RootState) => state.products);

//   // Глобальный кэш всех товаров
//   const { data: allApiProducts = [], isLoading } = useQuery<Product[]>({
//     queryKey: ["all-products"],
//     queryFn: fetchAllProducts,
//     staleTime: Infinity,
//     gcTime: Infinity,
//   });

//   // Оверрайды из localStorage
//   const overrides = useMemo(() => {
//     try {
//       return JSON.parse(localStorage.getItem("productOverrides") || "{}");
//     } catch {
//       return {};
//     }
//   }, []);

//   // Единый массив всех товаров
//   const allProducts = useMemo(() => {
//     const apiWithOverrides = allApiProducts
//       .filter((p) => !deletedApiIds.includes(p.id))
//       .map((p) => {
//         const override = overrides[p.id];
//         return override ? { ...p, ...override } : p;
//       });

//     return [...apiWithOverrides, ...customProducts];
//   }, [allApiProducts, deletedApiIds, overrides, customProducts]);

//   // Фильтрация
//   const filteredProducts = useMemo(() => {
//     return allProducts.filter((product) => {
//       if (tab === "favorites" && !favoriteIds.includes(product.id))
//         return false;
//       if (search && !product.title.toLowerCase().includes(search.toLowerCase()))
//         return false;
//       if (category && product.category !== category) return false;
//       if (myOnly && product.id <= 1000) return false;
//       return true;
//     });
//   }, [allProducts, tab, search, category, myOnly, favoriteIds]);

//   // Пагинация
//   const totalItems = filteredProducts.length;
//   const totalPages = Math.ceil(totalItems / PAGE_SIZE);
//   const currentPageItems = filteredProducts.slice(
//     (page - 1) * PAGE_SIZE,
//     page * PAGE_SIZE
//   );

//   // Категории
//   const categories = useMemo(() => {
//     return [...new Set(allProducts.map((p) => p.category))].sort();
//   }, [allProducts]);

//   // Навигация
//   const setPage = (newPage: number) => {
//     if (newPage < 1 || newPage > totalPages) return;
//     startTransition(() => {
//       const params = new URLSearchParams(searchParams);
//       params.set("page", String(newPage));
//       router.push(`/products?${params.toString()}`);
//     });
//   };

//   const handleReset = () => {
//     startTransition(() => router.push("/products"));
//   };

//   // Сброс страницы при изменении фильтров
//   useEffect(() => {
//     if (page > 1 && totalPages < page) {
//       setPage(1);
//     }
//   }, [totalPages, page]);

//   return (
//     <div className={styles.container}>
//       <CardsViewFilter
//         currentPageItems={currentPageItems}
//         totalItems={totalItems}
//         favoriteIds={favoriteIds}
//       />

//       <CardsFilters
//         searchParams={searchParams}
//         categories={categories}
//         category={category}
//         myOnly={myOnly}
//         tab={tab}
//         handleReset={handleReset}
//         router={router}
//         search={search}
//       />

//       {isLoading && (
//         <div className={styles.loading}>
//           <div className={styles.spinner} /> Загрузка товаров...
//         </div>
//       )}

//       <div className={styles.grid}>
//         {currentPageItems.map((product) => (
//           <ProductCard key={product.id} product={product} />
//         ))}
//       </div>

//       {!isLoading && currentPageItems.length === 0 && (
//         <div className={styles.empty}>
//           <p>Товары не найдены</p>
//           <button onClick={handleReset}>Показать все</button>
//         </div>
//       )}

//       <Pagination
//         totalPages={totalPages}
//         currentPage={page}
//         onPageChange={setPage}
//       />
//     </div>
//   );
// };

// export default ProductsPage;

// src/app/products/page.tsx
import { Suspense } from "react";
import ProductsContent from "./ProductsContent";
import styles from "./ProductsPage.module.css";

const ProductsPage =() => {
  return (
    <Suspense
      fallback={<div className={styles.loading}>Загрузка товаров...</div>}
    >
      <ProductsContent />
    </Suspense>
  );
}

export default  ProductsPage;


