from fastapi import FastAPI
from .database import engine

from .database import engine, Base
from .models.employee import Employee

app = FastAPI()


try:
    with engine.connect() as connection:
        print("SQL Server connected successfully!")
except Exception as e:
    print("SQL Server connection failed:", e)
@app.get("/")
def home():
    return {"message": "Hello, FastAPI!"}