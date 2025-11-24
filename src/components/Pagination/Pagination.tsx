import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./Pagination.module.css";
import { generatePageNumbers } from "@/utils/pagination";

type PaginationProps = {
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
};

const Pagination = ({
  totalPages,
  currentPage,
  onPageChange,
}: PaginationProps) => {
  if (totalPages <= 1) return null;

  const pages = generatePageNumbers(totalPages, currentPage);

  return (
    <div className={styles.pagination}>
      <span className={styles.paginationNote}>
        Страница {currentPage} из {totalPages}
      </span>

      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="кнопка назад"
        type="button"
      >
        <ChevronLeft size={20} />
      </button>

      <div className={styles.pageList}>
        {pages.map((item, index) => (
          <button
            key={index}
            className={
              item === currentPage ? styles.activePage : styles.pageButton
            }
            onClick={() => typeof item === "number" && onPageChange(item)}
            disabled={typeof item !== "number"}
            aria-label="кнопка номер страницы"
            type="button"
          >
            {item}
          </button>
        ))}
      </div>

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        aria-label="кнопка вперед"
        type="button"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
};

export default Pagination;
