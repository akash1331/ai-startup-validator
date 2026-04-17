from pydantic import BaseModel, Field


class IdeaRequest(BaseModel):
    idea: str = Field(..., min_length=1, max_length=5000)


class IdeaAnalysis(BaseModel):
    score: int
    market_potential: str
    target_customers: str
    competitors: str
    revenue_model: str
    risks: str
    go_to_market: str


class PitchResponse(BaseModel):
    pitch: str


class MarketResponse(BaseModel):
    market: str