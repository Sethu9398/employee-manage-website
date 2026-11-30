from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from App.database import get_db
from App.models.employee import Employee
from App.schemas.employee import EmployeeCreate

router = APIRouter(prefix="/api", tags=["employee"])


@router.post("/employees")
def add_employee(employee_data: EmployeeCreate, db: Session = Depends(get_db)):

    existing_employee = (
        db.query(Employee).filter(Employee.email == employee_data.email).first()
    )

    if existing_employee:
        raise HTTPException(status_code=400, detail="Email already exists")

    new_employee = Employee(
        name=employee_data.name,
        email=employee_data.email,
        department=employee_data.department,
        designation=employee_data.designation,
        joining_date=datetime.now()
    )

    try:
        db.add(new_employee)
        db.commit()
        db.refresh(new_employee)

        return {
            "message": "Employee added successfully",
            "employee_id": new_employee.id,
        }

    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/employees")
def get_all_employee(db: Session = Depends(get_db)):
    employees = db.query(Employee).all()
    return employees