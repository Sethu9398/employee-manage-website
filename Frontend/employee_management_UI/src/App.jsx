
import { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./App.css";

const API_URL = "http://127.0.0.1:8000/api/employees";

const initialForm = {
  name: "",
  email: "",
  department: "",
  designation: "",
};

function App() {
  const [employees, setEmployees] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");


  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setEmployees(response.data);
      setError("");
    } catch (err) {
      setError("Unable to fetch employees. Please check your backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);


  const openCreateModal = () => {
    setSelectedEmployee(null);
    setFormData(initialForm);
    setError("");
    setShowModal(true);
  };

  const openEditModal = (employee) => {
    setSelectedEmployee(employee);

    setFormData({
      name: employee.name || "",
      email: employee.email || "",
      department: employee.department || "",
      designation: employee.designation || "",
    });

    setError("");
    setShowModal(true);
  };


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      if (selectedEmployee) {
       
        await axios.put(
          `${API_URL}/${selectedEmployee.id}`,
          formData
        );
      } else {
       
        await axios.post(API_URL, formData);
      }

      setShowModal(false);
      setFormData(initialForm);
      setSelectedEmployee(null);

      await fetchEmployees();
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Something went wrong. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (employeeId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/${employeeId}`);
      await fetchEmployees();
    } catch (err) {
      alert(
        err.response?.data?.detail ||
          "Unable to delete employee."
      );
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedEmployee(null);
    setFormData(initialForm);
    setError("");
  };

  return (
    <div className="employee-page">
      <div className="container py-5">
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
          <div>
            <h2 className="fw-bold mb-1">Employee Management</h2>
            <p className="text-muted mb-0">
              Manage your employees
            </p>
          </div>

          <button
            className="btn btn-primary"
            onClick={openCreateModal}
          >
            <i className="bi bi-person-plus me-2"></i>
            Create Employee
          </button>
        </div>

        <div className="card border-0 shadow-sm">
          <div className="card-body">

            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-semibold mb-0">
                Employee List
              </h5>

              <span className="badge bg-primary">
                {employees.length} Employees
              </span>
            </div>

            
            {error && !showModal && (
              <div className="alert alert-danger">
                {error}
              </div>
            )}

            
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary"></div>
                <p className="mt-2 text-muted">
                  Loading employees...
                </p>
              </div>
            ) : employees.length === 0 ? (
              <div className="text-center py-5">
                <i className="bi bi-people display-4 text-secondary"></i>
                <h5 className="mt-3">No employees found</h5>
                <p className="text-muted">
                  Create your first employee to get started.
                </p>

                <button
                  className="btn btn-primary"
                  onClick={openCreateModal}
                >
                  <i className="bi bi-person-plus me-2"></i>
                  Add Employee
                </button>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>S.no</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Department</th>
                      <th>Designation</th>
                      <th className="text-center">Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {employees.map((employee, index) => (
                      <tr key={employee.id}>
                        <td>{index + 1}</td>

                        <td>
                          <div className="fw-semibold">
                            {employee.name}
                          </div>
                        </td>

                        <td>{employee.email}</td>

                        <td>
                          <span className="badge bg-light text-dark border">
                            {employee.department}
                          </span>
                        </td>

                        <td>{employee.designation}</td>

                        <td className="text-center">
                          <button
                            className="btn btn-sm btn-outline-primary me-2"
                            title="Edit employee"
                            onClick={() =>
                              openEditModal(employee)
                            }
                          >
                            <i className="bi bi-pencil-square"></i>
                          </button>

                          <button
                            className="btn btn-sm btn-outline-danger"
                            title="Delete employee"
                            onClick={() =>
                              handleDelete(employee.id)
                            }
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

          </div>
        </div>
      </div>

      
      {showModal && (
        <>
          <div
            className="modal fade show"
            style={{ display: "block" }}
            tabIndex="-1"
          >
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content border-0 shadow">

               
                <div className="modal-header">
                  <h5 className="modal-title fw-bold">
                    <i className={`bi ${
                      selectedEmployee
                        ? "bi-pencil-square"
                        : "bi-person-plus"
                    } me-2`}></i>

                    {selectedEmployee
                      ? "Update Employee"
                      : "Create Employee"}
                  </h5>

                  <button
                    type="button"
                    className="btn-close"
                    onClick={closeModal}
                  ></button>
                </div>

               
                <form onSubmit={handleSubmit}>
                  <div className="modal-body">

                    {error && (
                      <div className="alert alert-danger">
                        {error}
                      </div>
                    )}

                    <div className="mb-3">
                      <label className="form-label">
                        Name
                      </label>

                      <input
                        type="text"
                        name="name"
                        className="form-control"
                        placeholder="Enter employee name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">
                        Email
                      </label>

                      <input
                        type="email"
                        name="email"
                        className="form-control"
                        placeholder="Enter email address"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">
                        Department
                      </label>

                      <input
                        type="text"
                        name="department"
                        className="form-control"
                        placeholder="Enter department"
                        value={formData.department}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">
                        Designation
                      </label>

                      <input
                        type="text"
                        name="designation"
                        className="form-control"
                        placeholder="Enter designation"
                        value={formData.designation}
                        onChange={handleChange}
                        required
                      />
                    </div>

                  </div>

                  <div className="modal-footer">
                    <button
                      type="button"
                      className="btn btn-light border"
                      onClick={closeModal}
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={saving}
                    >
                      {saving ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Saving...
                        </>
                      ) : (
                        <>
                          <i className={`bi ${
                            selectedEmployee
                              ? "bi-check-circle"
                              : "bi-plus-circle"
                          } me-2`}></i>

                          {selectedEmployee
                            ? "Update Employee"
                            : "Create Employee"}
                        </>
                      )}
                    </button>
                  </div>
                </form>

              </div>
            </div>
          </div>

          
          <div
            className="modal-backdrop fade show"
            onClick={closeModal}
          ></div>
        </>
      )}
    </div>
  );
}

export default App;

