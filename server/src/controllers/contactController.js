const Contact = require('../models/Contact');
const { sendContactNotificationToAdmin } = require('../services/emailService');

const createContact = async (req, res, next) => {
  try {
    const contact = await Contact.create(req.body);
    sendContactNotificationToAdmin(contact).catch((err) => console.error('Email error:', err.message));
    res.status(201).json({ success: true, message: 'Message sent! We will be in touch soon.' });
  } catch (error) { next(error); }
};

const getContacts = async (req, res, next) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json({ success: true, contacts });
  } catch (error) { next(error); }
};

const markContactRead = async (req, res, next) => {
  try {
    const contact = await Contact.findByIdAndUpdate(req.params.id, { read: true }, { new: true });
    if (!contact) return res.status(404).json({ success: false, message: 'Contact not found' });
    res.json({ success: true, contact });
  } catch (error) { next(error); }
};

const deleteContact = async (req, res, next) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) return res.status(404).json({ success: false, message: 'Contact not found' });
    res.json({ success: true, message: 'Contact deleted' });
  } catch (error) { next(error); }
};

module.exports = { createContact, getContacts, markContactRead, deleteContact };
