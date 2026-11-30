from fastapi import FastAPI
from .database import engine

from .database import engine, Base
from .models.employee import Employee
from .routes.employee import router as employee

app = FastAPI()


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