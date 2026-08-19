from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from openai import AsyncOpenAI
from dotenv import load_dotenv
import os

load_dotenv()

app = FastAPI()
client = AsyncOpenAI(api_key=os.getenv("OPENAI_API_KEY"))

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class Message(BaseModel):
    text: str
    history: list[dict] = []

@app.post("/chat")
async def chat(msg: Message):
    messages = [
        {"role": "system", "content": "You are Sofia, a warm and elegant AI host. Keep responses concise, friendly, and conversational."},
        *msg.history[-10:],
        {"role": "user", "content": msg.text},
    ]
    response = await client.chat.completions.create(
        model="gpt-4o-mini",
        messages=messages,
        max_tokens=200,
    )
    reply = response.choices[0].message.content
    return {"reply": reply}

# Serve frontend
import pathlib
frontend_path = pathlib.Path(__file__).parent.parent / "frontend"
app.mount("/", StaticFiles(directory=str(frontend_path), html=True), name="frontend")
