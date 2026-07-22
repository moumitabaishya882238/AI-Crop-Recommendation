from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional

from src.prompts.chains.croprecommendationchain import croprecommendationchain

router = APIRouter(
    prefix="/ai",
    tags=["AI Service"],
)


class CropRequest(BaseModel):
    district: str
    forecast: str
    humidity: float
    irrigation: str
    month: str
    nitrogen: float
    organicCarbon: Optional[float] = 0.0
    phosphorus: float
    potassium: float
    rainfall: float
    season: str
    soilMoisture: float
    soilPH: float
    soilType: str
    state: str
    sunlightHours: Optional[float] = 0.0
    temperature: float
    village: Optional[str] = ""
    waterSource: str


@router.post("/crop")
async def crop(prompt: CropRequest):

    question = f"""
    Analyze the following farm details for crop variety recommendation:

    State: {prompt.state}
    District: {prompt.district}
    Village: {prompt.village or 'N/A'}

    Season: {prompt.season}
    Month: {prompt.month}
    Weather Forecast: {prompt.forecast}

    Temperature: {prompt.temperature} °C
    Humidity: {prompt.humidity} %
    Rainfall: {prompt.rainfall} mm
    Sunlight Hours: {prompt.sunlightHours if prompt.sunlightHours is not None else 'N/A'}

    Soil Type: {prompt.soilType}
    Soil pH: {prompt.soilPH}
    Soil Moisture: {prompt.soilMoisture} %

    Nitrogen (N): {prompt.nitrogen}
    Phosphorus (P): {prompt.phosphorus}
    Potassium (K): {prompt.potassium}
    Organic Carbon: {prompt.organicCarbon if prompt.organicCarbon is not None else 'N/A'} %

    Irrigation Available: {prompt.irrigation}
    Water Source: {prompt.waterSource}
    """

    response = croprecommendationchain.invoke(
        {
            "question": question,
        }
    )

    content = response.content
    if isinstance(content, str):
        cleaned = content.strip()
        if cleaned.startswith("```json"):
            cleaned = cleaned[7:]
        elif cleaned.startswith("```"):
            cleaned = cleaned[3:]
        if cleaned.endswith("```"):
            cleaned = cleaned[:-3]
        content = cleaned.strip()

    return {
        "success": True,
        "recommendation": content,
    }