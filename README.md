# 🏫 School Management API

A RESTful API built with **Node.js**, **Express.js**, and **MySQL** to manage school data with proximity-based sorting.

---

## 📁 Project Structure

```
school-management/
├── server.js                        # Entry point
├── schema.sql                       # Database schema + sample data
├── .env.example                     # Environment variable template
├── package.json
├── src/
│   ├── config/
│   │   └── database.js              # MySQL connection pool & DB init
│   ├── controllers/
│   │   └── schoolController.js      # addSchool & listSchools logic
│   ├── middleware/
│   │   └── validation.js            # Input validation rules
│   └── routes/
│       └── schoolRoutes.js          # Route definitions
└── postman/
    └── School_Management_API.postman_collection.json
```

---

## ⚙️ Prerequisites

- Node.js v16+
- MySQL 8.0+
- npm

---

## 🚀 Setup & Installation

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd school-management
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up the database

**Option A — Auto (recommended):** The app auto-creates the DB and table on startup.

**Option B — Manual:**
```bash
mysql -u root -p < schema.sql
```

### 4. Configure environment variables
```bash
cp .env.example .env
```

Edit `.env`:
```env
PORT=3000
NODE_ENV=development

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=school_management
DB_PORT=3306
```

### 5. Start the server
```bash
# Development (auto-restart)
npm run dev

# Production
npm start
```

Server runs at: `http://localhost:3000`

---

## 📡 API Reference

### ✅ POST `/addSchool`

Add a new school to the database.

**Request Body:**
```json
{
  "name": "Delhi Public School",
  "address": "Mathura Road, New Delhi, Delhi 110003",
  "latitude": 28.5355,
  "longitude": 77.2510
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "School added successfully",
  "data": {
    "id": 1,
    "name": "Delhi Public School",
    "address": "Mathura Road, New Delhi, Delhi 110003",
    "latitude": 28.5355,
    "longitude": 77.251
  }
}
```

**Validation Error (400):**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    { "field": "name", "message": "School name is required", "value": "" }
  ]
}
```

---

### ✅ GET `/listSchools`

Get all schools sorted by proximity to a given location.

**Query Parameters:**
| Parameter  | Type  | Required | Description          |
|-----------|-------|----------|----------------------|
| latitude  | Float | ✅ Yes   | User's latitude      |
| longitude | Float | ✅ Yes   | User's longitude     |

**Example Request:**
```
GET /listSchools?latitude=28.6139&longitude=77.2090
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Schools retrieved successfully",
  "data": [
    {
      "id": 3,
      "name": "Modern School",
      "address": "Barakhamba Road, New Delhi",
      "latitude": 28.6296,
      "longitude": 77.2218,
      "created_at": "2025-01-01T00:00:00.000Z",
      "distance_km": 1.87
    }
  ],
  "total": 1,
  "userLocation": {
    "latitude": 28.6139,
    "longitude": 77.209
  }
}
```

---

## 🧮 Distance Algorithm

Uses the **Haversine Formula** to calculate great-circle distance between coordinates:

```
a = sin²(Δlat/2) + cos(lat1) × cos(lat2) × sin²(Δlon/2)
c = 2 × atan2(√a, √(1−a))
d = R × c     (R = 6371 km)
```

---

## ✅ Validation Rules

| Field     | Rules                                          |
|-----------|------------------------------------------------|
| name      | Required, 2–255 chars, alphanumeric + symbols  |
| address   | Required, 5–500 chars                          |
| latitude  | Required, float between -90 and 90             |
| longitude | Required, float between -180 and 180           |

---

## 🌐 Hosting on Render (Free)

1. Push code to GitHub
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your repo
4. Set **Build Command:** `npm install`
5. Set **Start Command:** `npm start`
6. Add environment variables (DB_HOST, DB_USER, etc.)
7. Use **Render PostgreSQL** or connect your external MySQL (e.g., [PlanetScale](https://planetscale.com) or [Railway](https://railway.app))

---

## 🧪 Postman Testing

1. Open Postman
2. Click **Import** → select `postman/School_Management_API.postman_collection.json`
3. Set `BASE_URL` variable to your server URL
4. Run the requests!

---

## 🔒 Security Features

- **Helmet.js** — HTTP security headers
- **CORS** — Cross-origin resource sharing
- **express-validator** — Input sanitization & validation
- **Parameterized queries** — SQL injection prevention
