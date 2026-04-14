import { useState } from 'react';

function ContactForm({ onAdd }) {
  const [formData, setFormData] = useState({
    name: '', company: '', email: '', bio: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(formData); // Send data to App.jsx
    setFormData({ name: '', company: '', email: '', bio: '' }); // Clear form
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <input 
        type="text" placeholder="Full Name" required
        value={formData.name}
        onChange={(e) => setFormData({...formData, name: e.target.value})}
      />
      <input 
        type="text" placeholder="Company" required
        value={formData.company}
        onChange={(e) => setFormData({...formData, company: e.target.value})}
      />
      <input 
        type="email" placeholder="Email Address" required
        value={formData.email}
        onChange={(e) => setFormData({...formData, email: e.target.value})}
      />
      <textarea 
        placeholder="Short Bio"
        value={formData.bio}
        onChange={(e) => setFormData({...formData, bio: e.target.value})}
      />
      <button type="submit">Create Card</button>
    </form>
  );
}

export default ContactForm;