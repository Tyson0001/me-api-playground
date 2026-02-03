# Me API Playground

This project was built as part of the **Track A: Backend Assessment**.
It is a simple backend-driven playground that stores my profile and projects
in a database and exposes them through REST APIs with a minimal frontend.

---

## 🔗 Live Links

- Backend API: https://me-api-playground-baqf.onrender.com
- Frontend: https://dapper-croissant-2b9f63.netlify.app
- GitHub Repo: https://github.com/Tyson0001/me-api-playground

---

## 🛠 Tech Stack

**Backend**
- Node.js
- Express.js
- Prisma ORM
- SQLite

**Frontend**
- HTML
- CSS
- Vanilla JavaScript

**Testing**
- curl (Linux terminal)

---

## 🏗 Architecture 
Frontend (HTML + JS)
↓
REST APIs (Express)
↓
Prisma ORM
↓
SQLite Database 



The frontend is read-only and consumes the hosted backend APIs.
All write operations were tested using curl.

---

## 🗄 Database Schema

### Profile
- name
- email
- education
- github
- linkedin
- portfolio (LeetCode)

### Project
- title
- description
- skills (comma-separated)
- github
- live

---

## 🚀 API Endpoints

### Health
GET /api/health

### Profile
POST /api/profile    ,
GET /api/profile

### Projects
POST /api/projects   ,
GET /api/projects    ,
GET /api/projects?skill=backend 


### Skills Aggregation
GET /api/skills/top


### Search
GET /api/search?q=backend


---

## 🧪 Sample curl Commands

### Create Profile
```bash
curl -X POST https://me-api-playground-baqf.onrender.com/api/profile \
-H "Content-Type: application/json" \
-d '{
  "name": "Dheeraj Gavendra",
  "email": "b23125@students.iitmand.ac.in",
  "education": "IIT Mandi, CSE",
  "github": "https://github.com/Tyson0001",
  "linkedin": "https://github.com/Tyson0001",
  "portfolio": "https://leetcode.com/u/takamora/"
}'
```
### Create Project 
```bash
curl -X POST https://me-api-playground-baqf.onrender.com/api/projects \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Me API Playground",
    "description": "Backend APIs for profile and projects",
    "skills": "backend,nodejs,express,prisma",
    "github": "https://github.com/Tyson0001/me-api-playground",
    "live": "https://dapper-croissant-2b9f63.netlify.app"
  }'
```
---
## ⚙️ Local Setup  
```bash
git clone https://github.com/Tyson0001/me-api-playground
cd me-api-playground
npm install
npx prisma migrate dev
npm start
```
---

👤 Resume  
https://drive.google.com/file/d/1O_vqj24QxqDfokdYzE_Cvh0MCT-O1Rkv/view?usp=drivesdk





