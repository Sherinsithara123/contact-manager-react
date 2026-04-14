function ContactCard({ contact }) {
  return (
    <div className="contact-card">
      <div className="card-header">
        {/* The Circle Avatar */}
        <div className="avatar">
          {contact.name.charAt(0).toUpperCase()}
        </div>
        
        {/* Name and Company Group */}
        <div className="user-info">
          <h3>{contact.name}</h3>
          <span className="company-tag">{contact.company}</span>
        </div>
      </div>

      <div className="card-body">
        <p className="email-row">
          <span className="icon">📧</span> {contact.email}
        </p>
        <p className="bio-text">{contact.bio}</p>
      </div>
    </div>
  );
}

export default ContactCard;