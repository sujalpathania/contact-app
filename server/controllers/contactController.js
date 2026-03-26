const Contact = require('../models/Contact');

const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json(contacts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const createContact = async (req, res) => {
  try {
    const { name, email, phone, notes } = req.body;
    
    if (!name || !email || !phone || !notes) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (email) {
      const emailExists = await Contact.findOne({ email });
      if (emailExists) {
        return res.status(400).json({ message: 'A contact with this email already exists' });
      }
    }

    if (phone) {
      const phoneExists = await Contact.findOne({ phone });
      if (phoneExists) {
        return res.status(400).json({ message: 'A contact with this phone number already exists' });
      }
    }

    const contact = await Contact.create({
      name,
      email,
      phone,
      notes
    });

    res.status(201).json(contact);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const updateContact = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({ message: 'Contact not found' });
    }

    const { name, email, phone, notes } = req.body;
    if (!name || !email || !phone || !notes) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (req.body.email) {
      const emailExists = await Contact.findOne({ email: req.body.email, _id: { $ne: req.params.id } });
      if (emailExists) {
        return res.status(400).json({ message: 'Another contact with this email already exists' });
      }
    }

    if (req.body.phone) {
      const phoneExists = await Contact.findOne({ phone: req.body.phone, _id: { $ne: req.params.id } });
      if (phoneExists) {
        return res.status(400).json({ message: 'Another contact with this phone number already exists' });
      }
    }

    const updatedContact = await Contact.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.status(200).json(updatedContact);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({ message: 'Contact not found' });
    }

    await Contact.findByIdAndDelete(req.params.id);

    res.status(200).json({ id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {getContacts,createContact,updateContact,deleteContact};
