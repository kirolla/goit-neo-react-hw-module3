import { FaUser, FaPhoneAlt } from "react-icons/fa";
import styles from "./Contact.module.css";

export default function Contact({ name, number, onDelete }) {
  return (
    <div className={styles.card}>
      <div className={styles.info}>
        <div className={styles.row}>
          <FaUser className={styles.icon} />
          <span>{name}</span>
        </div>
        <div className={styles.row}>
          <FaPhoneAlt className={styles.icon} />
          <span>{number}</span>
        </div>
      </div>

      <div className={styles.deleteBtnWrapper}>
        <button className={styles.deleteBtn} onClick={onDelete}>
          Delete
        </button>
      </div>
    </div>
  );
}
