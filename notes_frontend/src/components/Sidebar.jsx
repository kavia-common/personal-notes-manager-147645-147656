import React from "react";
import { useNotesStore } from "../store/notes";
import clsx from "clsx";
import styles from "../layout.module.css";

// PUBLIC_INTERFACE
/**
 * Sidebar with category and tag filter navigation.
 */
export default function Sidebar() {
  const categories = useNotesStore((s) => s.categories);
  const activeCategory = useNotesStore((s) => s.filterCategory);
  const setFilter = useNotesStore((s) => s.setFilterCategory);
  return (
    <aside className={styles.sidebar}>
      <div className={styles.sidebarTitle}>Categories</div>
      <ul className={styles.categoryList}>
        <li
          className={clsx(
            styles.categoryItem,
            !activeCategory && styles.activeCategory
          )}
          onClick={() => setFilter(null)}
        >
          All
        </li>
        {categories.map((cat) => (
          <li
            key={cat}
            className={clsx(
              styles.categoryItem,
              activeCategory === cat && styles.activeCategory
            )}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </li>
        ))}
      </ul>
    </aside>
  );
}
