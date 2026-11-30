from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from App.database import get_db
from App.models.employee import Employee
from App.schemas.employee import EmployeeCreate, EmployeeUpdate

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


@router.get("/employees/{employee_id}")
def get_employee_by_id(employee_id: int, db: Session = Depends(get_db)):
    employee = db.query(Employee).filter(Employee.id == employee_id).first()

    if employee is None:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    return employee


@router.put("/employees/{user_id}")
def update_employee(user_id: int, employee_data: EmployeeUpdate, db: Session = Depends(get_db)):

    employee = db.query(Employee).filter(Employee.id == user_id).first()

    if employee is None:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    update_data = employee_data.model_dump(exclude_unset=True)

    if "email" in update_data:
        existing_employee = db.query(Employee).filter(
            Employee.email == update_data["email"],
            Employee.id != user_id
        ).first()

        if existing_employee:
            raise HTTPException(
                status_code=400,
                detail="Email already exists"
            )

    for key, value in update_data.items():
        setattr(employee, key, value)

    try:
        db.commit()
        db.refresh(employee)

        return {
            "message": "Employee updated successfully",
            "employee_id": employee.id
        }

    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )


@router.delete("/employees/{user_id}")
def delete_employee(user_id: int, db: Session = Depends(get_db)):

    employee = db.query(Employee).filter(Employee.id == user_id).first()

    if employee is None:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    try:
        db.delete(employee)
        db.commit()

        return {
            "message": "Employee deleted successfully",
            "employee_id": user_id
        }

    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )