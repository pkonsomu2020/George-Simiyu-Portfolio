require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: process.env.MYSQL_HOST,
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DATABASE
});

db.connect(err => {
  if (err) {
    console.error('MySQL connection error:', err);
    process.exit(1);
  }
  console.log('Connected to MySQL');
});

// API endpoint to handle contact form submissions
app.post('/api/contact', (req, res) => {
  const { fullName, email, phone, organization, service, message } = req.body;

  if (!fullName || !email || !message) {
    return res.status(400).json({ error: 'Full name, email, and message are required.' });
  }

  const sql = `
    INSERT INTO contact_messages (full_name, email, phone, organization, service, message)
    VALUES (?, ?, ?, ?, ?, ?)
  `;
  db.query(
    sql,
    [fullName, email, phone, organization, service, message],
    (err, result) => {
      if (err) {
        console.error('Error saving contact message:', err);
        return res.status(500).json({ error: 'Database error' });
      }
      res.status(201).json({ message: 'Message sent successfully!' });
    }
  );
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
}); 