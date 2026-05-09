# Expertly Deployment Instructions

This project is ready for deployment. It is structured as a monorepo with a `frontend` and a `backend`.

## Recommended Deployment Strategy

- **Backend**: [Render](https://render.com/) (Best for persistent Node.js servers and Socket.io)
- **Frontend**: [Vercel](https://vercel.com/) (Best for React/Vite applications)

---

### 1. Backend Deployment (Render)

1.  Create a new **Web Service** on Render.
2.  Connect your GitHub repository.
3.  Set **Root Directory** to `backend`.
4.  Set **Build Command** to `npm install`.
5.  Set **Start Command** to `node server.js`.
6.  Add the following **Environment Variables**:
    - `MONGO_URI`: Your MongoDB Atlas connection string (Mandatory for persistence).
    - `PORT`: `5000` (Optional, Render sets this automatically).
    - `NODE_ENV`: `production`.

### 2. Frontend Deployment (Vercel)

1.  Create a new project on Vercel.
2.  Connect your GitHub repository.
3.  Set **Root Directory** to `frontend`.
4.  Vercel should automatically detect the **Vite** framework.
5.  Add the following **Environment Variables**:
    - `VITE_API_URL`: The URL of your Render backend (e.g., `https://expertly-backend.onrender.com/api`).
    - `VITE_SOCKET_URL`: The URL of your Render backend (e.g., `https://expertly-backend.onrender.com`).

---

## Local Development

1.  Install dependencies in both folders:
    ```bash
    cd backend && npm install
    cd ../frontend && npm install
    ```
2.  Start the backend:
    ```bash
    cd backend && npm run dev (or node server.js)
    ```
3.  Start the frontend:
    ```bash
    cd frontend && npm run dev
    ```

---

## Technical Fixes Applied

- **Database**: Integrated Mongoose models and fixed the connection logic in `server.js`.
- **Controllers**: Migrated from a static `store.js` to real database queries.
- **Dynamic URLs**: Frontend now uses environment variables for API and Socket connections.
- **Seeding**: Added automatic data seeding for the first run.
