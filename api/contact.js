const mysql = require('mysql2/promise');

// Reuse connection pool across warm invocations
let pool;

function getPool() {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.MYSQL_HOST,
      user: process.env.MYSQL_USER,
      password: process.env.MYSQL_PASSWORD,
      database: process.env.MYSQL_DATABASE,
      port: process.env.MYSQL_PORT ? parseInt(process.env.MYSQL_PORT) : 3306,
      ssl: process.env.MYSQL_SSL === 'true' ? { rejectUnauthorized: false } : undefined,
      waitForConnections: true,
      connectionLimit: 5,
    });
  }
  return pool;
}

export default async function handler(req, res) {
  // Handle CORS preflight
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { fullName, email, phone, organization, service, message } = req.body;

  if (!fullName || !email || !message) {
    return res.status(400).json({ error: 'Full name, email, and message are required.' });
  }

  try {
    const db = getPool();
    await db.execute(
      `INSERT INTO contact_messages (full_name, email, phone, organization, service, message)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [fullName, email, phone || null, organization || null, service || null, message]
    );
    return res.status(201).json({ message: 'Message sent successfully!' });
  } catch (err) {
    console.error('DB error:', err);
    return res.status(500).json({ error: 'Database error. Please try again later.' });
  }
}
