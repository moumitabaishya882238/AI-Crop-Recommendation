from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from src.routes.croprecommendationRoutes import router as croprecommendationRoutes

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(croprecommendationRoutes)

@app.get("/")
async def home():
    return {
        "success": True,
        "message": "FastAPI is running successfully",
    }