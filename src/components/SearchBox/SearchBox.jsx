import styles from "./SearchBox.module.css";

export default function SearchBox({ value, onFilterChange }) {
  return (
      <div className={styles.form}>
        <label htmlFor="filter">Find contacts by name</label>
        <input
          id="filter"
          type="text"
          value={value}
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
  );
}
