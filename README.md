# AI Crop Recommendation System

An AI-powered agricultural recommendation system built with:
- **FastAPI / LangChain / Groq** (AI Service)
- **NestJS / Mongoose** (Backend API)
- **Next.js / Redux Toolkit / Ant Design / Tailwind CSS** (Frontend UI)

---

## 🏃 Quick Start Guide

To run the application, open three separate terminal windows in your project directory and execute the commands below:

### 1. Run the AI Service
```bash
cd ai-service
.venv\Scripts\activate
uvicorn app:app --host 127.0.0.1 --port 8000 --reload
```

### 2. Run the Backend API
```bash
cd backend
npm run start:dev
```

### 3. Run the Frontend App
```bash
cd frontend
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to access the application.
