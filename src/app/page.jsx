import Link from "next/link";
import styles from "./homepage.module.css";
import Menu from "./components/navbar copy 3/Menu";

export default function Home() {
  return (
    <div className={styles.container}>
      <Feauture />
      <CategoryList />
      <div className={styles.content}>
      <CardList />
      <Menu/>
      <Pagination />
      </div>
    </div>
  );
}
