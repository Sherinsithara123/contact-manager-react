import { useState } from 'react';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';
import SearchBar from './components/SearchBar';
import './App.css';

function App() {
  // 1. State for the list of contacts
  const [contacts, setContacts] = useState([]);
  
  // 2. State for the search filter
  const [searchTerm, setSearchTerm] = useState("");

  // 3. Logic to add a new contact to the list
  const addContact = (newContact) => {
    setContacts([...contacts, { ...newContact, id: Date.now() }]);
  };

  // 4. Logic to filter contacts based on name or company
  const filteredContacts = contacts.filter(contact => 
    contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1>Connectly</h1>
          <p>Manage your digital network</p>
        </div>
        {/* We pass the addContact function as a prop named 'onAdd' */}
        <ContactForm onAdd={addContact} />
      </aside>

      <main className="main-content">
        <div className="top-bar">
          {/* We pass the setSearchTerm function as a prop named 'onSearchChange' */}
          <SearchBar onSearchChange={setSearchTerm} />
        </div>
        <div className="scroll-area">
          {/* We pass the filtered list to the list component */}
          <ContactList contacts={filteredContacts} />
        </div>
      </main>
    </div>
  );
}

export default App;
