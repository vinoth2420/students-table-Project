import React from "react";
import StudentForm from "./components/StudentForm";
import { useNavigate } from "react-router-dom";

function AddStudentPage({ addStudent }) {
  const navigate = useNavigate();

  const handleAddStudent = (student) => {
    addStudent(student);
    navigate("/"); // go back to dashboard
  };

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-primary">
          <i className="bi bi-person-plus-fill me-2"></i> Add New Student
        </h2>
        <button
          className="btn btn-outline-secondary"
          onClick={() => navigate("/")}
        >
          <i className="bi bi-arrow-left me-1"></i> Back to Dashboard
        </button>
      </div>

      <div className="card shadow-lg border-0">
        <div className="card-body p-4">
          <p className="text-muted mb-4">
            Fill in the details below to register a new student in the system.
          </p>

          <StudentForm addStudent={handleAddStudent} />

          <div className="mt-4 d-flex justify-content-end">
            <button
              type="button"
              className="btn btn-secondary me-2"
              onClick={() => navigate("/")}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddStudentPage;