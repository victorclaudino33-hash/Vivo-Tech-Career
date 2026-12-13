from datetime import datetime, timezone

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(
    title="Vivo Tech Career — Data & Automation API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "https://vivo-estudos.vercel.app",
    "https://frontend-nine-blond-58.vercel.app",
    "http://localhost:5173"
],
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)

class OperationalRecord(BaseModel):
    ticket_id: str = Field(min_length=1, max_length=40)
    status: str = Field(min_length=2, max_length=30)
    duration_hours: float = Field(ge=0, le=10000)

@app.get("/health")
def health():
    return {
        "status": "ok",
        "service": "python-analytics",
        "timestamp": datetime.now(timezone.utc).isoformat()
    }

@app.post("/api/v1/analytics/summary")
def summarize(records: list[OperationalRecord]):
    total = len(records)
    completed = sum(
        1 for item in records
        if item.status.lower() in {"concluido", "concluído", "completed"}
    )
    avg_duration = (
        round(sum(item.duration_hours for item in records) / total, 2)
        if total else 0
    )

    return {
        "total_records": total,
        "completed_records": completed,
        "completion_rate": round(completed / total * 100, 2) if total else 0,
        "average_duration_hours": avg_duration
    }
