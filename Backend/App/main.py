from fastapi import FastAPI
from .database import engine

app = FastAPI()

try:
    with engine.connect() as connection:
        print("SQL Server connected successfully!")
except Exception as e:
    print("SQL Server connection failed:", e)
@app.get("/")
def home():
    return {"message": "Hello, FastAPI!"}