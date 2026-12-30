# CSE343 Web Development — Lab 10

Dockerized full-stack Courses Manager ap **(that one from lab 9)** (Express & MongoDB & React) deployed on Railway and applied GitHub Actions CI.

## Structure
*Server*: Express & Mongoose backend with `Dockerfile`, `app.js` / `server.js` split, and Jest + Supertest `/api/health` test (The CI part).
*client*: React + Vite frontend with multi-stage `Dockerfile` (Bonus Railway service).
*compose.yaml*: Local multi-container stack (`mongo`, `backend`, `frontend`).
*.github/workflows/ci.yml*: CI workflow running (`npm ci`, `npm test`, and `docker build`.

## Local Docker Commands
do these commands to build a docker image (clone the repo first obviously) and then run a container

and also ro run the 2 containers of the workspace (frontend part and the backend part) use the docker compose command
```bash
cd server
docker build -t lab10-backend .
docker run -p 5000:5000 lab10-backend


cd ..
docker compose up --build
```


### Links to everything achieved in the task at the end
*Backend Railway URL:* https://lab10submission-production.up.railway.app
  - Health endpoint: https://lab10submission-production.up.railway.app/api/health
  - Courses API: https://lab10submission-production.up.railway.app/api/courses
*Frontend Railway URL:* https://diplomatic-reflection-production.up.railway.app
*Railway Project:* https://railway.com/project/4688ecbd-825b-48fd-9b11-e3c0a92c7463
*GitHub Repository:* https://github.com/Eyad-dev/Lab_10_submission