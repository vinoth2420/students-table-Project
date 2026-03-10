import React, { useState, useEffect } from "react";
import { exportToExcel } from "./utils/exportExcel";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import "./index.css";

function StudentDashboard({ students, deleteStudent }) {
  const [search, setSearch] = useState("");
  const [filteredStudents, setFilteredStudents] = useState(students);
  const navigate = useNavigate();

  useEffect(() => {
    setFilteredStudents(
      students.filter(
        (s) =>
          s.name.toLowerCase().includes(search.toLowerCase()) ||
          s.email.toLowerCase().includes(search.toLowerCase()) ||
          s.age.toString().includes(search) ||
          (s.phone || "").includes(search) ||
          (s.gender || "").toLowerCase().includes(search.toLowerCase()) ||
          (s.course || "").toLowerCase().includes(search.toLowerCase()) ||
          (s.address || "").toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search, students]);

  return (
    <div className="container mt-5">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm mb-4">
        <div className="container-fluid">
          <span className="navbar-brand fw-bold text-primary">
            🎓 Student Management Portal
          </span>

          <div className="d-flex ms-auto">
            <button
              className="btn btn-primary me-2"
              onClick={() => navigate("/add")}
            >
              ➕ Add Student
            </button>
            <button
              className="btn btn-success"
              onClick={() => exportToExcel(filteredStudents)}
            >
              📥 Download Excel
            </button>
          </div>
        </div>
      </nav>

      {/* Student List */}
      <div className="card shadow-sm">
        <div className="card-header bg-primary text-white fw-bold d-flex justify-content-between align-items-center">
          <span>
            <i className="bi bi-mortarboard-fill me-2"></i> Student List (
            {filteredStudents.length})
          </span>
          <input
            type="search"
            className="form-control w-25"
            placeholder="🔍 Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ minWidth: "250px" }}
          />
        </div>

        <div className="table-responsive">
          <table className="table table-striped table-hover mb-0">
            <thead className="table-dark text-center align-middle">
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Age</th>
                <th>Phone</th>
                <th>Gender</th>
                <th>Course</th>
                <th>Address</th>
                <th style={{ minWidth: "140px" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center py-4">
                    No students found.
                  </td>
                </tr>
              ) : (
                filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td className="align-middle">{student.name}</td>
                    <td className="align-middle">{student.email}</td>
                    <td className="align-middle">{student.age}</td>
                    <td className="align-middle">{student.phone || "-"}</td>
                    <td className="align-middle">{student.gender || "-"}</td>
                    <td className="align-middle">{student.course || "-"}</td>
                    <td className="align-middle address">{student.address || "-"}</td>
                    <td className="text-center align-middle">
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => navigate(`/edit/${student.id}`)}
                      >
                        ✏️ Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => {
                          if (
                            window.confirm(
                              "Are you sure you want to delete this student?"
                            )
                          ) {
                            deleteStudent(student.id);
                          }
                        }}
                      >
                        🗑 Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;