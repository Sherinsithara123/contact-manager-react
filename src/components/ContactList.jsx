import ContactCard from './ContactCard';

function ContactList({ contacts }) {
  // Check if there are any contacts to display
  if (contacts.length === 0) {
    return <p className="no-contacts">No contacts found matching your search.</p>;
  }

  return (
    <div className="contact-list-wrapper">
      {contacts.map((item) => (
        /* We pass the 'item' data as a prop named 'contact' to the Card */
        /* The 'key' is essential in React for performance when lists change */
        <ContactCard key={item.id} contact={item} />
      ))}
    </div>
  );
}

export default ContactList;