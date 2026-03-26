import React, { useState, useEffect } from 'react';

const ContactForm = ({ initialData, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    notes: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({ name: '', email: '', phone: '', notes: '' });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="glass-panel animate-fade-in" style={{ marginBottom: '2rem' }}>
      <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-main)' }}>
        {initialData ? 'Edit Contact' : 'Add New Contact'}
      </h3>
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <div className="form-group" style={{ flex: '1 1 200px' }}>
            <label className="form-label" htmlFor="name">Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              className="form-input"
              value={formData.name}
              onChange={handleChange}
              placeholder="abc"
              required
            />
          </div>
          <div className="form-group" style={{ flex: '1 1 200px' }}>
            <label className="form-label" htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              className="form-input"
              value={formData.email}
              onChange={handleChange}
              placeholder="abc@gmail.com"
              required
            />
          </div>
        </div>
        
        <div className="form-group">
          <label className="form-label" htmlFor="phone">Phone Number *</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            className="form-input"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+91 234 567 8900"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="notes">Notes *</label>
          <textarea
            id="notes"
            name="notes"
            className="form-input"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Any additional information..."
            rows="3"
            style={{ resize: 'vertical' }}
            required
          ></textarea>
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
          <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
            {initialData ? 'Update Contact' : 'Save Contact'}
          </button>
          {initialData && (
            <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
