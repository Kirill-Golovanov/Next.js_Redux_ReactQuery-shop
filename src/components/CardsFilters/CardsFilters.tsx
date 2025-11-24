import { useRouter } from "next/navigation";
import styles from "./CardsFilters.module.css";

type TabState = "all" | "favorites";

interface CardsFiltersProps {
  search: string;
  searchParams: URLSearchParams;
  categories: string[];
  category: string;
  myOnly: boolean;
  tab: TabState;
  handleReset: () => void;
  router: ReturnType<typeof useRouter>;
}

const CardsFilters = ({
  search,
  searchParams,
  categories,
  category,
  myOnly,
  tab,
  handleReset,
  router,
}: CardsFiltersProps) =>{
  return (
    <div className={styles.filters}>
      <input
        type="text"
        placeholder="Поиск..."
        value={search}
        onChange={(e) => {
          const val = e.target.value;
          const params = new URLSearchParams(searchParams);
          if (val) params.set("search", val);
          else params.delete("search");
          params.set("page", "1");
          router.push(`/products?${params.toString()}`);
        }}
        className={styles.searchInput}
      />

      <select
        value={category}
        aria-label="выбор категории"
        onChange={(e) => {
          const val = e.target.value;
          const params = new URLSearchParams(searchParams);
          if (val) params.set("category", val);
          else params.delete("category");
          params.set("page", "1");
          router.push(`/products?${params.toString()}`);
        }}
        className={styles.select}
      >
        <option value="">Все категории</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </option>
        ))}
      </select>

      <label>
        <input
          type="checkbox"
          checked={myOnly}
          onChange={(e) => {
            const params = new URLSearchParams(searchParams);
            if (e.target.checked) params.set("my", "true");
            else params.delete("my");
            params.set("page", "1");
            router.push(`/products?${params.toString()}`);
          }}
        />
        Только мои
      </label>

      {(search || category || myOnly || tab === "favorites") && (
        <button onClick={handleReset} className={styles.resetBtn}>
          Сбросить
        </button>
      )}
    </div>
  );
}

export default  CardsFilters;