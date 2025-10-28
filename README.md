# Vibe Commerce - E-Com Cart Assignment

This is a full-stack MERN application built for the Vibe Commerce screening. It features a complete, multi-page e-commerce flow, including a live product catalog, a persistent cart, and a mock checkout process.

This project fulfills all core requirements and includes several bonus features, such as external API integration and full database persistence.

## Tech Stack

* **Frontend:** React, React Router, Axios, CSS Modules
* **Backend:** Node.js, Express, Mongoose
* **Database:** MongoDB Atlas

---

## Bonus Features Implemented

* **Fake Store API Integration:** Product data is fetched live from the [Fake Store API](https://fakestoreapi.com/) instead of static mock data.
* **Database Persistence:** The user's cart is fully persistent. It's saved in a MongoDB database, so it survives server restarts and browser refreshes.
* **Professional UI/UX:** The application is built with a responsive, multi-page layout using React Router and styled with modern, scoped CSS Modules.

---

## How to Run This Project

You must have **two separate terminals** open to run this project.

### 1. Backend Setup

```bash
# Navigate to the backend folder
cd backend

# Install dependencies
npm install

# Create a .env file in the /backend folder
# and add your MongoDB connection string:
# MONGODB_URI=your_mongodb_connection_string

# Start the server (runs on http://localhost:5001)
npm start
```
### 2. Frontend Setup
```bash

# (In a new terminal) Navigate to the frontend folder
cd frontend

# Install dependencies
npm install

# Start the React app (runs on http://localhost:3000)
npm start
```
