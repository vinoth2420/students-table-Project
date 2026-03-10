import React from "react";
import { Link } from "react-router-dom";

function StudentTable({ students, deleteStudent }) {
  return (
    <div className="card shadow-sm mt-4">
      <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
        <h5 className="mb-0">🎓 Student List</h5>
        <span className="badge bg-light text-dark">Total: {students.length}</span>
      </div>

      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table table-bordered table-striped table-hover mb-0">
            <thead className="table-dark text-center">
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
              {students.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center py-4">
                    No Students Found
                  </td>
                </tr>
              ) : (
                students.map((student) => (
                  <tr key={student.id} className="align-middle">
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.age}</td>
                    <td>{student.phone || "-"}</td>
                    <td>{student.gender || "-"}</td>
                    <td>{student.course || "-"}</td>
                    <td style={{ maxWidth: "200px", whiteSpace: "normal" }}>
                      {student.address || "-"}
                    </td>
                    <td className="text-center">
                      <Link
                        className="btn btn-warning btn-sm me-2"
                        to={`/edit/${student.id}`}
                      >
                        ✏️ Edit
                      </Link>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => {
                          if (window.confirm("Are you sure you want to delete this student?")) {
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

export default StudentTable;