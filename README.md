# 💼 Jobby App

A fully responsive **job search platform** built with React, featuring authentication, protected routing, job filtering, and detailed job listings with company information.

## 📖 Overview

Jobby App lets users log in, browse job listings, filter jobs by employment type and salary range, search for specific roles, and view detailed information about each job — including required skills, company details, life at the company, and similar job recommendations. The app demonstrates core React concepts such as component lifecycle methods, client-side routing, authentication/authorization, controlled forms, and responsive design.

## ✨ Features

- **Authentication**
  - Login with username & password against a real API
  - JWT token stored in cookies for session persistence
  - Protected routes redirect unauthenticated users to Login
  - Error message displayed for invalid credentials

- **Home**
  - Landing page with a "Find Jobs" call-to-action
  - Navigation to the Jobs Route

- **Jobs**
  - Profile section showing user name and profile image
  - Search bar to filter jobs by title/role
  - Filter jobs by **employment type** (Full Time, Part Time, Freelance, Internship)
  - Filter jobs by **salary range**
  - Loader while fetching, retry option on failure
  - "No Jobs Found" view when search/filter returns empty results

- **Job Item Details**
  - Company logo, title, rating, location, and employment type
  - Package per annum and job description
  - Skills required (with icons/images) and life at the company section
  - List of similar jobs with click-through navigation

- **Not Found**
  - Custom 404 page for invalid routes

- **Responsive Design**
  - Optimized layouts for mobile, tablet, and desktop using media queries

## 🛠️ Tech Stack

- **React** (Functional/Class Components, Lifecycle Methods)
- **React Router (v5/v6)** for client-side routing
- **js-cookie** for JWT token storage
- **react-icons** for UI icons (`BsSearch`, star ratings, location, etc.)
- **react-loader-spinner** for loaders (`ThreeDots`)
- CSS Media Queries for responsiveness

## 🔌 API Endpoints Used

| Purpose | Endpoint |
|---|---|
| Login | `POST https://apis.ccbp.in/login` |
| Jobs List (with filters/search) | `GET https://apis.ccbp.in/jobs` |
| Job Details | `GET https://apis.ccbp.in/jobs/{id}` |
| Profile | `GET https://apis.ccbp.in/profile` |

## 🚀 Getting Started

### Prerequisites
- Node.js and npm installed

### Installation
```bash
git clone <your-repo-url>
cd jobby-app
npm install
```

### Run the app
```bash
npm start
```
The app will run on `http://localhost:3000`.

## 🔑 Demo Credentials

```
username: rahul
password: rahul@2021
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Login/
│   ├── Home/
│   ├── Jobs/
│   ├── JobItemDetails/
│   ├── Header/
│   ├── Loader/
│   ├── NotFound/
│   └── ProtectedRoute/
├── App.js
└── index.js
```

## 📱 Responsiveness

The app adapts seamlessly across mobile, tablet, and desktop breakpoints using CSS media queries, ensuring a consistent viewing experience on any device.

## 📄 License

This project was built as part of a learning curriculum and is intended for educational purposes.
