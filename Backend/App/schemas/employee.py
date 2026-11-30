from pydantic import BaseModel, EmailStr
from datetime import date


class EmployeeCreate(BaseModel):
    name: str
    email: EmailStr
    department: str
    designation: str