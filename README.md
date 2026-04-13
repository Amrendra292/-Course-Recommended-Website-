# SkillBridge — Course Recommendation Website

A full-stack course recommendation platform built with **Spring Boot**, **Node.js**, **React**, and **MySQL**.

## Tech Stack

| Layer      | Technology                              |
|------------|-----------------------------------------|
| Frontend   | React 18, Vite, React Router, CSS Modules |
| API Gateway| Node.js, Express, Axios, Rate Limiting  |
| Backend    | Spring Boot 3, Spring Data JPA, Hibernate  |
| Database   | MySQL 8                                 |

## Architecture

```
Browser (React :5173)
    ↓ /api/*
Node.js Gateway (:3001)   ← Rate limiting, CORS, request aggregation
    ↓ /api/*
Spring Boot (:8080)        ← REST API, business logic, JPA
    ↓
MySQL (:3306)              ← coursedb database
```

## Project Structure

```
course-recommender/
├── backend/                        ← Spring Boot (Java 17)
│   ├── pom.xml
│   ├── schema.sql
│   └── src/main/java/com/courserecommender/
│       ├── CourseRecommenderApplication.java
│       ├── model/Course.java
│       ├── dto/CourseDTO.java
│       ├── dto/ApiResponse.java
│       ├── repository/CourseRepository.java
│       ├── service/CourseService.java
│       ├── controller/CourseController.java
│       └── config/
│           ├── CorsConfig.java
│           └── DataSeeder.java
│
├── gateway/                         ← Node.js Express API Gateway
│   ├── package.json
│   ├── .env
│   └── server.js
│
└── frontend/                        ← React + Vite
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        ├── services/courseAPI.js
        ├── context/CourseContext.jsx
        ├── components/
        │   ├── Navbar.jsx / .module.css
        │   ├── CourseCard.jsx / .module.css
        │   └── FilterBar.jsx / .module.css
        └── pages/
            ├── Home.jsx / .module.css
            ├── Explore.jsx / .module.css
            ├── CourseDetail.jsx / .module.css
            └── AdminPage.jsx / .module.css
```

## Setup & Running

### Prerequisites
- Java 17+
- Maven 3.8+
- Node.js 18+
- MySQL 8

### 1. Database Setup

```bash
mysql -u root -p < backend/schema.sql
```

Update `backend/src/main/resources/application.properties`:
```properties
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
```

### 2. Start Spring Boot Backend

```bash
cd backend
mvn spring-boot:run
```

Runs on `http://localhost:8080`. The `DataSeeder` auto-populates 24 courses on first run.

### 3. Start Node.js Gateway

```bash
cd gateway
npm install
npm run dev
```

Runs on `http://localhost:3001`.

### 4. Start React Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

## API Endpoints

### Spring Boot (port 8080)

| Method | URL                          | Description                         |
|--------|------------------------------|-------------------------------------|
| GET    | /api/courses                 | Get all / filtered courses          |
| GET    | /api/courses?domain=Web      | Filter by domain                    |
| GET    | /api/courses?difficulty=Beginner | Filter by difficulty            |
| GET    | /api/courses?topics=React,Node.js | Filter by topics               |
| GET    | /api/courses/top             | Top 10 rated courses                |
| GET    | /api/courses/search?q=spring | Full-text search                    |
| GET    | /api/courses/metadata        | Domains, difficulties, topics list  |
| GET    | /api/courses/{id}            | Get single course                   |
| POST   | /api/courses                 | Create course                       |
| PUT    | /api/courses/{id}            | Update course                       |
| DELETE | /api/courses/{id}            | Delete course                       |

### Node.js Gateway (port 3001)

Proxies all `/api/*` routes to Spring Boot with added rate limiting and CORS handling.

## Features

- **Smart Filtering** — Filter by domain (Web/Data/AI/DevOps/Mobile), difficulty (Beginner/Intermediate/Advanced), and multiple topics simultaneously
- **Full-Text Search** — Search across title, provider, and description
- **Responsive Design** — Works on desktop, tablet, and mobile
- **Course Detail View** — Dedicated page with full course info and stats
- **Admin Panel** — Create, update, and delete courses via UI
- **Auto-seeded Data** — 24 real-world courses auto-loaded on first run
- **Rate Limiting** — Gateway limits to 200 req/15min per IP

## CV Bullet Points

```
Course Recommendation Website | Spring Boot, Node.js, React, MySQL | GitHub  Aug–Sep 2024
• Built full-stack application with Spring Boot REST API + MySQL JPA, Node.js Express
  API gateway, and React frontend; implemented domain/difficulty/topic recommendation logic.
• Designed normalized MySQL schema with one-to-many topic mapping; wrote custom JPQL
  queries for multi-parameter filtering and full-text course search.
• Developed React SPA with Context API state management, React Router navigation, 
  CSS Modules, and responsive grid layout using filter-driven re-renders.
• Integrated Node.js middleware layer for request proxying, rate limiting (express-rate-limit),
  and CORS handling between the React frontend and Spring Boot microservice.
```
