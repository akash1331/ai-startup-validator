from fastapi import APIRouter, HTTPException
import logging
from .models import IdeaRequest, IdeaAnalysis, PitchResponse, MarketResponse
from .ai_service import analyze_startup_idea, generate_pitch, estimate_market

logger = logging.getLogger(__name__)

router = APIRouter()


# --------------------------------
# EXISTING VALIDATOR
# --------------------------------

@router.post("/analyze", response_model=IdeaAnalysis)
async def analyze(data: IdeaRequest):
    try:
        result = await analyze_startup_idea(data.idea)
        return result
    except Exception as e:
        logger.exception("AI service error during /analyze")
        raise HTTPException(status_code=502, detail="AI service is currently unavailable")


# --------------------------------
# PITCH GENERATOR
# --------------------------------

@router.post("/pitch", response_model=PitchResponse)
async def pitch(data: IdeaRequest):
    try:
        result = await generate_pitch(data.idea)
        return {"pitch": result}
    except Exception as e:
        logger.exception("AI service error during /pitch")
        raise HTTPException(status_code=502, detail="AI service is currently unavailable")


# --------------------------------
# MARKET SIZE
# --------------------------------

@router.post("/market", response_model=MarketResponse)
async def market(data: IdeaRequest):
    try:
        result = await estimate_market(data.idea)
        return {"market": result}
    except Exception as e:
        logger.exception("AI service error during /market")
        raise HTTPException(status_code=502, detail="AI service is currently unavailable")