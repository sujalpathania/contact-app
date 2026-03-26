import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './components/Navbar';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';

const API_URL = `${import.meta.env.VITE_API_URL}/api/contacts`;

function App() {
  const [contacts, setContacts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingContact, setEditingContact] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // Fetch all contacts
  const fetchContacts = async () => {
    setIsLoading(true);
    try {
      const { data } = await axios.get(API_URL);
      setContacts(data);
    } catch (error) {
      console.error('Error fetching contacts:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);


  const handleFormSubmit = async (formData) => {
    try {
      if (editingContact) {
        const { data } = await axios.put(`${API_URL}/${editingContact._id}`, formData);
        setContacts(contacts.map((c) => (c._id === data._id ? data : c)));
      } else {
        const { data } = await axios.post(API_URL, formData);
        setContacts([data, ...contacts]);
      }
     
      setEditingContact(null);
      setShowForm(false);
    } catch (error) {
      console.error('Error saving contact:', error);
      const errorMessage = error.response?.data?.message || 'Failed to save contact.';
      alert(errorMessage);
    }
  };

  const handleEdit = (contact) => {
    setEditingContact(contact);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this contact?')) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        setContacts(contacts.filter((c) => c._id !== id));
      } catch (error) {
        console.error('Error deleting contact:', error);
      }
    }
  };

  const handleCancelForm = () => {
    setEditingContact(null);
    setShowForm(false);
  };

  return (
    <>
      <Navbar />
      <main>
        <div className="flex-between" style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2rem', margin: 0 }}>My Contacts</h1>
          {!showForm && (
            <button className="btn btn-primary" onClick={() => setShowForm(true)}>
              + Add New Contact
            </button>
          )}
        </div>

        {showForm && (
          <ContactForm
            initialData={editingContact}
            onSubmit={handleFormSubmit}
            onCancel={handleCancelForm}
          />
        )}

        <ContactList
          contacts={contacts}
          isLoading={isLoading}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </main>
    </>
  );
}

export default App;
