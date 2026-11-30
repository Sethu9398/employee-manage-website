from fastapi import FastAPI
from .database import engine
from fastapi.middleware.cors import CORSMiddleware

from .database import engine, Base
from .models.employee import Employee
from .routes.employee import router as employee

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


try:
    with engine.connect() as connection:
        print("SQL Server connected successfully!")
except Exception as e:
    print("SQL Server connection failed:", e)


Base.metadata.create_all(bind=engine)


app.include_router(employee)
@app.get("/")
def home():
    return {"message": "Hello, FastAPI!"}