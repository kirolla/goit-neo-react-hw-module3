import Contact from "../Contact/Contact";
import styles from "./ContactList.module.css";

export default function ContactList({ contacts, onDelete }) {
  return (
    <div className={styles.grid}>
      {contacts.map((c) => (
        <Contact
          key={c.id}
          name={c.name}
          number={c.number}
          onDelete={() => onDelete(c.id)}
        />
      ))}
    </div>
  );
}
