import Link from "next/link";
import styles from "./page.module.css";

const HomePage = () => {
  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <h1 className={styles.title}>Главная страница приложения</h1>
        <p className={styles.subtitle}>
          Возможен просмотр каталога товаров и добавление новых
        </p>

        <div className={styles.actions}>
          <Link
            href="/products"
            className={`${styles.btn} ${styles.btnPrimary}`}
          >
            Перейти к товарам
          </Link>

          <Link
            href="/create-product"
            className={`${styles.btn} ${styles.btnSecondary}`}
          >
            Создать товар
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HomePage;