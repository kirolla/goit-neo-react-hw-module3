import { useState, useEffect } from "react";
import ContactForm from "./components/ContactForm/ContactForm";
import SearchBox from "./components/SearchBox/SearchBox";
import ContactList from "./components/ContactList/ContactList";
import "./App.css";

export default function App() {
  const [contacts, setContacts] = useState(() => {
    try {
      const stored = localStorage.getItem("contacts");
      if (stored) {
        const parsed = JSON.parse(stored);
        return Array.isArray(parsed) ? parsed : [];
      }

      return [
        {id: 'id-1', name: 'Rosie Simpson', number: '459-12-56'},
        {id: 'id-2', name: 'Hermione Kline', number: '443-89-12'},
        {id: 'id-3', name: 'Eden Clements', number: '645-17-79'},
        {id: 'id-4', name: 'Annie Copeland', number: '227-91-26'},
      ];
    } catch (error) {
      console.error("Ошибка загрузки контактов:", error);
      return [];
    }
  });

  const [filter, setFilter] = useState("");

  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  const handleAdd = (contact) => {

    const isDuplicate = contacts.some(
      c => c.name.toLowerCase() === contact.name.toLowerCase()
    );
    
    if (isDuplicate) {
      alert(`${contact.name} is already in contacts!`);
      return;
    }
    
    setContacts([...contacts, contact]);
  };

  const handleDelete = (id) => setContacts(contacts.filter((c) => c.id !== id));

  const filteredContacts = contacts.filter((c) =>
    c.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="app-container">
      <h1>Phonebook</h1>
      <ContactForm onAddContact={handleAdd} />
      <SearchBox value={filter} onFilterChange={setFilter} />
      <ContactList contacts={filteredContacts} onDelete={handleDelete} />
    </div>
  );
}