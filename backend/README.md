# George Simiyu Portfolio – Backend

Node.js/Express backend for the George Simiyu INSPIRED-TALKS website. Handles contact form submissions and persists them to a MySQL database.

---

## Stack

- Node.js + Express 4
- MySQL2
- CORS
- dotenv

---

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create or update `backend/.env`:

```env
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=your_password
MYSQL_DATABASE=georgesimiyu
PORT=5000
```

### 3. Create the database and table

```sql
CREATE DATABASE georgesimiyu;

USE georgesimiyu;

CREATE TABLE contact_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  organization VARCHAR(255),
  service VARCHAR(255),
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 4. Run the server

```bash
# Production
npm start

# Development (auto-reload via nodemon)
npm run dev
```

Server runs on `http://localhost:5000` by default.

---

## API Reference

### POST `/api/contact`

Saves a contact form submission to the database.

**Request body (JSON):**

| Field | Type | Required |
|---|---|---|
| fullName | string | yes |
| email | string | yes |
| message | string | yes |
| phone | string | no |
| organization | string | no |
| service | string | no |

**Example:**
```json
{
  "fullName": "Jane Doe",
  "email": "jane@example.com",
  "phone": "+254 700 000 000",
  "organization": "Acme Corp",
  "service": "Corporate Training",
  "message": "We'd like to book George for a leadership workshop."
}
```

**Success response (201):**
```json
{ "message": "Message sent successfully!" }
```

**Error responses:**
- `400` — Missing required fields
- `500` — Database error
