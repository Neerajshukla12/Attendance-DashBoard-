# Attendance Dashboard

A modern Leave Management HR Dashboard.

## Project Structure

```
attendance-dashboard/
├── frontend/          # React + Vite + TypeScript + Tailwind CSS
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── data/
│   │   └── types/
│   ├── index.html
│   └── package.json
│
└── backend/           # Node.js + Express + SQLite
    ├── src/
    │   ├── routes/
    │   ├── db/
    │   ├── middleware/
    │   └── index.ts
    └── package.json
```

## Getting Started

### Frontend
```bash
cd frontend
npm install
npm run dev       # http://localhost:5173
```

### Backend
```bash
cd backend
npm install
npm run dev       # http://localhost:5000
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/auth/login` | Login by email |
| GET | `/api/employees` | List all employees |
| GET | `/api/employees/:id` | Get employee |
| GET | `/api/employees/:id/leaves` | Employee leave history |
| GET | `/api/leaves` | List all leave requests |
| GET | `/api/leaves/summary` | Dashboard summary stats |
| POST | `/api/leaves` | Apply for leave |
| PATCH | `/api/leaves/:id/status` | Approve / Reject leave |
| DELETE | `/api/leaves/:id` | Delete leave request |
