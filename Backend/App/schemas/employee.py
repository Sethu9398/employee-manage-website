from typing import Optional

from pydantic import BaseModel, EmailStr
from datetime import date


class EmployeeCreate(BaseModel):
    name: str
    email: EmailStr
    department: str
    designation: str


class EmployeeUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[EmailStr] = None
    department: Optional[str] = None
    designation: Optional[str] = None