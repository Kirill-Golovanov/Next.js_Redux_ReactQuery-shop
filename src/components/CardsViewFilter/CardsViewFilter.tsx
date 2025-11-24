"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Heart } from "lucide-react";
import styles from "./CardsViewFilter.module.css";
import { Product } from "@/app/types/Product";

interface CardsViewFilterProps {
  currentPageItems: Product[];
  totalItems: number;
  favoriteIds: number[];
}

const CardsViewFilter = ({
  currentPageItems,
  totalItems,
  favoriteIds,
}: CardsViewFilterProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentTab =
    searchParams.get("tab") === "favorites" ? "favorites" : "all";

  return (
    <div className={styles.filter}>
      <div className={styles.filterContent}>
        <div>
          <h1 className={styles.title}>
            {currentTab === "favorites" ? "Избранное" : "Все товары"}
          </h1>
          <p className={styles.subtitle}>
            Показано: <strong>{currentPageItems.length}</strong> из {totalItems}
          </p>
        </div>

        <div className={styles.filterTabs}>
          <button
            onClick={() => router.push("/products")}
            className={`${styles.tab} ${
              currentTab === "all" ? styles.activeTab : styles.inactiveTab
            }`}
          >
            Все товары ({totalItems})
          </button>

          <button
            onClick={() => router.push("/products?tab=favorites")}
            className={`${styles.tab} ${
              currentTab === "favorites" ? styles.activeTab : styles.inactiveTab
            }`}
          >
            <Heart
              size={18}
              fill={currentTab === "favorites" ? "#ec4899" : "none"}
              stroke={currentTab === "favorites" ? "#ec4899" : "currentColor"}
              className={currentTab === "favorites" ? styles.filledHeart : ""}
            />
            Избранное ({favoriteIds.length})
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardsViewFilter;
