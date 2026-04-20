# MERN Item Manager - Lab Test Starter Project

A full-stack MERN (MongoDB, Express, React, Node.js) Item Manager app for SLIIT lab practice.

---

## Project Structure

```
mern-item-manager/
├── backend/
│   ├── controllers/
│   │   └── itemController.js
│   ├── models/
│   │   └── Item.js
│   ├── routes/
│   │   └── itemRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── api/
    │   │   └── items.js
    │   ├── pages/
    │   │   ├── ItemList.js
    │   │   ├── AddItem.js
    │   │   └── EditItem.js
    │   ├── App.js
    │   ├── App.css
    │   └── index.js
    ├── .env.example
    └── package.json
```

---

## Setup Instructions

### Step 1: Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and add your MongoDB Atlas connection string:
```
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/itemmanager
PORT=5000
```

Run the backend:
```bash
npm run dev
```

Backend runs at: `http://localhost:5000`

---

### Step 2: Frontend Setup

Open a new terminal:
```bash
cd frontend
npm install
cp .env.example .env
```

Run the frontend:
```bash
npm start
```

Frontend runs at: `http://localhost:3000`

---

## API Endpoints

| Method | Endpoint         | Description        |
|--------|------------------|--------------------|
| GET    | /api/items       | Get all items      |
| GET    | /api/items/:id   | Get single item    |
| POST   | /api/items       | Create new item    |
| PUT    | /api/items/:id   | Update item        |
| DELETE | /api/items/:id   | Delete item        |

---

## Lab Task: Add a New Field

Look for `// TODO (Lab Task):` comments in these files and complete them:

1. **`backend/models/Item.js`** — Add new field to the schema
2. **`frontend/src/pages/AddItem.js`** — Add input and state for the field
3. **`frontend/src/pages/EditItem.js`** — Add input and populate it on load
4. **`frontend/src/pages/ItemList.js`** — Display the field on item cards

Example field ideas: `category`, `brand`, `imageUrl`, `discount`, `location`

---

## Deployment

### Frontend → Netlify / Vercel
1. Push code to GitHub
2. Connect repo to Netlify/Vercel
3. Build command: `npm run build`
4. Publish directory: `build`
5. Set environment variable: `REACT_APP_API_URL=https://your-backend-url.com/api`

### Backend → Render / Railway
1. Push code to GitHub
2. Connect repo to Render/Railway
3. Start command: `npm start`
4. Set environment variable: `MONGO_URI=your-mongodb-atlas-url`
5. Copy deployed backend URL and update frontend `REACT_APP_API_URL`

---

## Common Issues

- **CORS error**: Backend has CORS enabled, make sure `REACT_APP_API_URL` is set correctly after deployment
- **MongoDB not connecting**: Check your IP whitelist in MongoDB Atlas (use 0.0.0.0/0 for deployment)
- **Port conflict**: Change `PORT` in backend `.env` if 5000 is taken
