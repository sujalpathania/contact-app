import React from 'react';
import { Mail, Phone, FileText, Trash2, Edit } from 'lucide-react';

const ContactCard = ({ contact, onEdit, onDelete }) => {
  return (
    <div className="glass-panel animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="flex-between">
        <h3 style={{ fontSize: '1.25rem', color: 'var(--text-main)', margin: 0 }}>{contact.name}</h3>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn-icon" onClick={() => onEdit(contact)} title="Edit Contact">
            <Edit size={18} />
          </button>
          <button className="btn-icon danger" onClick={() => onDelete(contact._id)} title="Delete Contact">
            <Trash2 size={18} />
          </button>
        </div>
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {contact.email && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            <Mail size={16} />
            <span>{contact.email}</span>
          </div>
        )}
        {contact.phone && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            <Phone size={16} />
            <span>{contact.phone}</span>
          </div>
        )}
        {contact.notes && (
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: '0.5rem' }}>
            <FileText size={16} style={{ marginTop: '0.125rem' }} />
            <span style={{ lineHeight: '1.4' }}>{contact.notes}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContactCard;
