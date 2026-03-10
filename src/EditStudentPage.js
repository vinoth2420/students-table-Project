import React, { useEffect, useState } from "react";
import StudentForm from "./components/StudentForm";
import { useNavigate, useParams } from "react-router-dom";

function EditStudentPage({ students, updateStudent }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [editingStudent, setEditingStudent] = useState(null);

  useEffect(() => {
    const student = students.find((s) => s.id === parseInt(id));
    if (student) setEditingStudent(student);
  }, [id, students]);

  const handleUpdate = (student) => {
    updateStudent(student);
    alert("✅ Student updated successfully!");
  };

  if (!editingStudent) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger shadow-sm d-flex align-items-center">
          <i className="bi bi-exclamation-triangle-fill me-2"></i>
          <span>Student not found!</span>
        </div>
        <button className="btn btn-outline-secondary mt-3" onClick={() => navigate("/")}>
          <i className="bi bi-arrow-left me-1"></i> Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-warning">
          <i className="bi bi-pencil-square me-2"></i> Edit Student
        </h2>
        <button className="btn btn-outline-secondary" onClick={() => navigate("/")}>
          <i className="bi bi-arrow-left me-1"></i> Back to Dashboard
        </button>
      </div>

      <div className="card shadow-lg border-0">
        <div className="card-body p-4">
          <p className="text-muted mb-4">
            Update the student details below and save your changes.
          </p>

          <StudentForm
            updateStudent={handleUpdate}
            editingStudent={editingStudent}
          />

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

export default EditStudentPage;