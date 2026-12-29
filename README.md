# CSE343 Web Development — Lab 10

Dockerized full-stack Courses Manager app (Express + MongoDB + React/Vite) deployed on Railway with GitHub Actions CI.

## Structure
- `server/` — Express & Mongoose backend with `Dockerfile`, `app.js` / `server.js` split, and Jest + Supertest `/api/health` test.
- `client/` — React + Vite frontend with multi-stage `Dockerfile` (Bonus Railway service).
- `compose.yaml` — Local multi-container stack (`mongo`, `backend`, `frontend`).
- `.github/workflows/ci.yml` — CI workflow running `npm ci`, `npm test`, and `docker build`.

## Local Docker Commands
```bash
# Task 1: backend container only
cd server
docker build -t lab10-backend .
docker run -p 5000:5000 lab10-backend

# Tasks 2 & 3: full stack with MongoDB and env vars
cd ..
docker compose up --build
```
