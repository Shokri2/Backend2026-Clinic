# Clinic Management System

A full-stack clinic web app where patients book appointments online, doctors manage their schedule, and admins run the whole clinic from one dashboard.

**Live demo:** https://shokri-clinic.onrender.com  
_Hosted on Render's free tier, so the backend sleeps when idle: the first load can take up to a minute._

![Clinic Jo home page](docs/clinic-home.avif)

![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express_5-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)
![MUI](https://img.shields.io/badge/Material_UI-007FFF?logo=mui&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?logo=jsonwebtokens&logoColor=white)

---

## Features

**Patients (user)**
- Register and log in
- Browse doctors and services
- Book appointments and track them from their dashboard
- A doctor can't be booked twice at the same time

**Doctors**
- Dedicated doctor dashboard
- View and complete the appointments assigned to them
- See their own shifts and update the shift status

**Admins**
- Admin dashboard with a sidebar layout
- Manage users and change their roles
- Manage doctors, services and categories
- New doctors get a random temporary password, shown once
- Manage doctor shifts
- Manage all appointments and update their status

**Security**
- JWT authentication
- Passwords hashed with bcrypt
- Route protection middleware: `protect`, `adminOnly`, `doctorOnly`, `selfOrAdmin`
- Patients can only read their own data; the owner of a booking comes from the token, never from the request
- The account and its role are checked in the database on every request
- Rate limits on login and register, Helmet headers, CORS restricted to `CLIENT_URL`
- Protected routes on the frontend per role

## Tech stack

| Layer | Tools |
|---|---|
| Frontend | React 19, Vite, Material UI, React Router 7, Axios, Swiper, React Hot Toast |
| Backend | Node.js, Express 5, Mongoose, JWT, bcrypt, Helmet, express-rate-limit |
| Database | MongoDB |
| Testing | node:test, Supertest, mongodb-memory-server, GitHub Actions |

## Project structure

```
Backend2026-Clinic/
├── client/                 # React frontend (Vite)
│   ├── tests/              # Frontend tests
│   └── src/
│       ├── Components/     # Admin, Auth, Doctors, Service, User, Shared ...
│       ├── Hooks/          # Loading and saving data
│       ├── utils/          # Filters, form checks, dates
│       ├── styles.js       # Shared colors and styles
│       ├── Pages/          # Landing page, Home
│       ├── Context/        # User context
│       └── api.js          # Axios instance
└── Server/                 # Express backend
    ├── index.js            # Starts the server
    ├── tests/              # API tests
    └── src/
        ├── app.js          # Express app
        ├── config/         # MongoDB connection
        ├── controller/
        ├── middleware/     # protect, adminOnly, doctorOnly, selfOrAdmin, errors
        ├── model/          # User, Doctor, Appointment, Booking, Service, Shift ...
        ├── router/
        └── scripts/        # createAdmin, createDoctorAccounts
```

## API overview

All routes are prefixed with `/api`.

| Resource | Endpoints |
|---|---|
| Appointments | `POST /appointments`, `GET /appointments`, `GET /appointments/:id`, `GET /appointments/user/:userId`, `PUT /appointments/:id`, `DELETE /appointments/:id` |
| Bookings | `POST /bookings`, `GET /bookings`, `GET /bookings/my-bookings/:userId`, `PUT /bookings/:id`, `DELETE /bookings/:id` |
| Doctors | `GET /doctors`, `GET /doctors/:id`, `GET /doctors/appointments`, `POST /doctors`, `PUT /doctors/:id`, `DELETE /doctors/:id` |
| Services | `POST /services`, `GET /services`, `GET /services/:id`, `PUT /services/:id`, `DELETE /services/:id` |
| Users | `GET /all-users`, `GET /user/:id`, `PUT /update-user/:id`, `PUT /update-user-role/:id`, `DELETE /delete-user/:id` |
| Categories, menu, shifts | Create, list, update and delete for each |

## Getting started

### Requirements
- Node.js 20+
- A MongoDB database (local or MongoDB Atlas)

### 1. Backend

```bash
cd Server
npm install
cp .env.example .env    # then fill in the values
npm run dev     # or: npm start
```

To create the admin account (or reset its password), set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env`, then:

```bash
npm run create:admin
```

To give every doctor a new random password:

```bash
npm run create:doctors -- --reset
```

Run the tests (they use an in-memory MongoDB):

```bash
npm test
```

### 2. Frontend

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

The app runs on `http://localhost:5173`.

## Author

**Shokri Samara**, Full Stack Developer
[GitHub](https://github.com/Shokri2) · [LinkedIn](https://www.linkedin.com/in/shokri-samara)

