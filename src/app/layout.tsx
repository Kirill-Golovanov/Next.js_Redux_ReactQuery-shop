import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import { Providers } from "./Providers";
import styles from "./layout.module.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Магазин — Next.js + Redux + React Query",
  description: "Пример приложения с товарами",
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="ru">
      <head />
      <body className={inter.className}>
        <Providers>
          <div className={styles.container}>
            <header className={styles.header}>
              <div className={styles.headerInner}>
                <Link href="/" className={styles.logo}>
                  Главная
                </Link>

                <nav className={styles.nav}>
                  <Link href="/products" className={styles.navLink}>
                    Товары
                  </Link>
                  <Link
                    href="/create-product"
                    className={`${styles.navLink} ${styles.addLink}`}
                  >
                    Новый товар
                  </Link>
                </nav>
              </div>
            </header>

            <main className={styles.main}>{children}</main>

            <footer className={styles.footer}>
              <span>СТЭК: Next.js + Redux + React Query</span>
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  );
};

export default RootLayout;