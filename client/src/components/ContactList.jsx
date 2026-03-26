import React, { useState } from 'react';
import ContactCard from './ContactCard';
import { Search } from 'lucide-react';

const ContactList = ({ contacts, isLoading, onEdit, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredContacts = contacts.filter((c) => {
    const searchString = searchTerm.toLowerCase();
    return (
      c.name.toLowerCase().includes(searchString) ||
      (c.email && c.email.toLowerCase().includes(searchString)) ||
      (c.phone && c.phone.includes(searchString))
    );
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div className="glass-panel" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <Search color="var(--text-muted)" size={20} />
        <input
          type="text"
          placeholder="Search contacts by name, email, or phone..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            flex: 1,
            background: 'transparent',
            border: 'none',
            color: 'var(--text-main)',
            outline: 'none',
            fontSize: '1rem'
          }}
        />
      </div>

      {isLoading ? (
        <div className="flex-center" style={{ padding: '3rem', color: 'var(--text-muted)' }}>
          Loading contacts...
        </div>
      ) : filteredContacts.length === 0 ? (
        <div className="glass-panel flex-center" style={{ padding: '3rem', color: 'var(--text-muted)' }}>
          {searchTerm ? 'No contacts found matching your search.' : 'Your contact book is empty.'}
        </div>
      ) : (
        <div className="grid-cards">
          {filteredContacts.map((contact) => (
            <ContactCard
              key={contact._id}
              contact={contact}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ContactList;
