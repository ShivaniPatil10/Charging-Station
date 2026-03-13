# Charging Station App

## Overview

Charging Station App is a full-stack web application used to manage and view EV charging station records.
The application allows users to view available stations and enables admin users to add or update station details through a simple dashboard.

The project is divided into frontend and backend modules.

---

## Tech Stack

**Frontend**

* React.js
* JavaScript
* Tailwind CSS
* Axios

**Backend**

* Node.js
* Express.js
* SQL Database

---

## Project Structure

CHARGING-STATION-APP
│
├── charging-station-backend
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
└── charging-station-frontend
    └── src (React application files)

---

## Features

* View all charging stations in dashboard
* Add new charging station
* Update existing station details
* Station card displays:

  * Station Name
  * Address and Pin Code
  * Connector Type
  * Status (Operational / Maintenance)
  * Location Link
  * Station Image
* Conditional UI styling based on station status
* Simple UI animation and hover effects
* Dynamic UI element updating every second

---

## API Endpoints

| Method | Endpoint          | Description          |
| ------ | ----------------- | -------------------- |
| GET    | /api/stations     | Fetch all stations   |
| POST   | /api/stations     | Create a new station |
| PUT    | /api/stations/:id | Update station       |
| DELETE | /api/stations/:id | Delete station       |

---

## Installation & Running the Project

### 1. Backend Setup

Navigate to backend folder: 
    cd charging-station-backend

Install dependencies:
    npm install

Start the server:
    node server.js

Server runs on:
    http://localhost:5000

---

### 2. Frontend Setup

Navigate to frontend folder:
    cd charging-station-frontend

Install dependencies:
    npm install

Start the React app:
    npm start

Application runs on:
    http://localhost:3000

---

## Demo

A demo video demonstrating the application functionality is included in the submission.

---

## Author

Shivani Patil