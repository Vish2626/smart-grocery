# 🛒 Smart Grocery Shopping List (MERN Stack)

A simple full-stack web app to manage a grocery list.
Built with **MongoDB, Express.js, React (Vite) and Node.js**.

## Features
- Add an item (Name, Quantity, Price, Category)
- View all items as cards
- Edit and delete any item
- Total shopping amount (price x quantity of every item)
- Search items by name (search as you type)
- Validation with friendly error messages
- Loading state and "No items found" state

## Tech Stack
| Part | Technology |
|------|-----------|
| Frontend | React (Vite), axios, plain CSS |
| Backend | Node.js, Express.js, cors, dotenv |
| Database | MongoDB with Mongoose |

## Folder Structure
```
grocery-app/
├── server/
│   ├── models/Grocery.js
│   ├── routes/groceryRoutes.js
│   ├── server.js
│   ├── .env
│   └── package.json
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── GroceryForm.jsx
│   │   │   ├── GroceryList.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   └── TotalBox.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

## Requirements
1. **Node.js** v18 or higher (check with `node -v`)
2. **MongoDB** running on your laptop (MongoDB Community Server), OR a free MongoDB Atlas connection string
3. **VS Code**

## How to Run (VS Code Terminal)

Open the `grocery-app` folder in VS Code, then open the terminal (`Ctrl + ~`).
You need **two terminals** (click the `+` icon to open a second one).

### Terminal 1: Backend
```bash
cd server
npm install
npm run dev
```
You should see:
```
MongoDB connected
Server running on port 5000
```

### Terminal 2: Frontend
```bash
cd client
npm install
npm run dev
```
Open the link shown in the terminal (usually http://localhost:5173).

## Environment Variables (`server/.env`)
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/grocerydb
```
If you use MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string.

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/groceries` | Get all grocery items |
| POST | `/api/groceries` | Add a new item |
| PUT | `/api/groceries/:id` | Update an item by ID |
| DELETE | `/api/groceries/:id` | Delete an item by ID |

Example POST body:
```json
{ "name": "Apple", "quantity": 5, "price": 20, "category": "Fruits" }
```

## Validation Rules
- Name must not be empty
- Quantity must be a positive number
- Price must be a positive number
- Category must be one of: Fruits, Vegetables, Dairy, Snacks, Beverages, Grains, Other

Validation is done in React (instant feedback), in Express (API check) and in Mongoose (database rules).

## Common Errors and Solutions

| Problem | Solution |
|---------|----------|
| `MongoDB connection error: connect ECONNREFUSED 127.0.0.1:27017` | MongoDB is not running. Start the MongoDB service (Windows: run `net start MongoDB` in an Administrator terminal, or open Services and start "MongoDB Server"). Or use a MongoDB Atlas URL in `.env`. |
| `Could not load items. Is the server running?` in the browser | Start the backend (`cd server` then `npm run dev`). Check that the port in `client/src/App.jsx` (`API_URL`) matches `PORT` in `.env`. |
| `'nodemon' is not recognized` | Run `npm install` inside the `server` folder, or use `npm start` instead of `npm run dev`. |
| `npm : File cannot be loaded because running scripts is disabled` (Windows PowerShell) | Run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` in PowerShell, or switch the VS Code terminal to **Command Prompt**. |
| `Port 5000 is already in use` | Change `PORT` in `server/.env` (e.g. 5001) and update `API_URL` in `client/src/App.jsx` to the same port. |
| CORS error in browser console | Make sure the backend is running and `app.use(cors())` is present in `server/server.js`. |
| `Cannot find module ...` | You forgot `npm install` in that folder. Run it in both `server` and `client`. |
| Blank page in browser | Open browser DevTools (F12) > Console to see the error. Make sure you ran `npm run dev` inside the `client` folder. |
| Atlas: `bad auth` or `ENOTFOUND` | Check username/password in the connection string, and add your IP in Atlas > Network Access (allow `0.0.0.0/0` for testing). |

## How It Works (Viva Explanation)

**Three layers:** React (frontend) -> Express/Node (backend) -> MongoDB (database).

1. **React (port 5173)** shows the UI (form, cards, search bar, total box). It uses **axios** to send HTTP requests to the backend. `useState` stores data, and `useEffect` loads items when the page opens.
2. **Express + Node.js (port 5000)** receives the requests. Each route (GET, POST, PUT, DELETE) validates the data and uses Mongoose to read or write the database. **CORS** allows React (different port) to call the API, and `express.json()` reads JSON from the request.
3. **MongoDB + Mongoose** store the data. The `Grocery` schema defines the fields and rules. Mongoose methods: `find()`, `create()`, `findByIdAndUpdate()`, `findByIdAndDelete()`.
4. **dotenv** keeps the database URL and port in a `.env` file instead of in the code.

**Example flow (add item):** User fills form -> React validates -> axios `POST /api/groceries` -> Express validates -> Mongoose saves in MongoDB -> server returns the item -> React reloads the list and updates the screen.

**Search and total:** Both are calculated in React. Search filters the items array by name while typing (no extra API call). Total uses `reduce()` to add price x quantity for all items.

## Author
College Project: Smart Grocery Shopping List (MERN Stack)
