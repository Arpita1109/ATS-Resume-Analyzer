# Resume ATS Analyzer & Job Matcher SaaS

A production-ready SaaS application that uses AI to analyze resumes against job descriptions, providing ATS scores, skill gaps, and improvement suggestions.

## Tech Stack

- **Frontend:** React (Vite), TailwindCSS, Framer Motion, Recharts
- **Backend:** Node.js, Express, MongoDB, Mongoose
- **AI:** OpenAI API (GPT-4o)
- **Authentication:** JWT, Role-Based Access Control (RBAC)
- **File Parsing:** `pdf-parse`, `mammoth`

## Features

- **User Dashboard:** Upload resumes, paste JD, get analysis.
- **ATS Scoring:** Weighted scoring based on keywords, skills, and cosine similarity.
- **AI Suggestions:** Detailed feedback and summary rewriting.
- **Admin Dashboard:** View usage analytics and user stats.
- **Secure:** JWT Auth, rate limiting, helmet, file validation.

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas)
- OpenAI API Key

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repo-url>
   cd ats-score
   ```

2. **Install Backend Dependencies:**
   ```bash
   cd server
   npm install
   ```

3. **Install Frontend Dependencies:**
   ```bash
   cd ../client
   npm install
   ```

4. **Environment Variables:**
   - Create `.env` in `server/` (see `server/.env.example`).
   - Add your MongoDB URI and OpenAI API Key.

### Running the App

1. **Start Backend:**
   ```bash
   cd server
   npm run dev
   ```

2. **Start Frontend:**
   ```bash
   cd client
   npm run dev
   ```

3. **Access App:**
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:5000`

## Deployment

- **Frontend:** Deploy to Vercel/Netlify.
- **Backend:** Deploy to Render/Railway/Heroku.
- **Database:** MongoDB Atlas.

## Default Admin User
To create an admin user, register a new user via the API or GUI, then update the `role` to `admin` in MongoDB directly (for security reasons, sign-up defaults to `user`).
