# Buy & Sell Classified App

A simple classified web application built with MERN stack for buying and selling used products.

## Features

- User Registration and Authentication
- Product Listing with Categories
- Search and Filter Products
- User Dashboard
- Add/Edit/Delete Products
- Responsive Design

## Tech Stack

- **Frontend:** React.js, React Router
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Authentication:** JWT

## Getting Started

### Prerequisites
- Node.js installed
- MongoDB installed and running

### Installation

1. Install backend dependencies:
```bash
cd backend
npm install
```

2. Install frontend dependencies:
```bash
cd frontend
npm install
```

3. Create a `.env` file in the backend directory:
```
MONGODB_URI=mongodb://localhost:27017/buysell
JWT_SECRET=your_jwt_secret_key
PORT=5000
```

4. Start the application:
```bash
# Start both frontend and backend
./start.bat

# Or start individually
./start-backend.bat
./start-frontend.bat
```

## Project Structure

```
buySellApp/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── server.js
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── contexts/
│       └── App.js
└── README.md
```

## Usage

1. Register a new account or login
2. Browse products by category
3. Search for specific products
4. Add your own products for sale
5. Manage your listings in the dashboard