import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function StudentForm({ addStudent, updateStudent, editingStudent }) {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    age: "",
    phone: "",
    gender: "",
    course: "",
    address: ""
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    if (editingStudent) {
      setStudent(editingStudent);
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};
    if (!student.name) newErrors.name = "Name is required";
    if (!student.email) {
      newErrors.email = "Email is required";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(student.email)) {
        newErrors.email = "Invalid email format";
      }
    }
    if (!student.age) newErrors.age = "Age is required";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (editingStudent) {
      updateStudent(student);
      setSuccessMessage("✏️ Student updated successfully!");
    } else {
      addStudent(student);
      setSuccessMessage("✅ Student added successfully!");
    }

    setStudent({
      name: "",
      email: "",
      age: "",
      phone: "",
      gender: "",
      course: "",
      address: ""
    });
    setErrors({});
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  return (
    <div className="container mt-4">
      <div className="card shadow-lg border-0">
        <div className="card-header bg-primary text-white fw-bold">
          {editingStudent ? "✏️ Edit Student" : "➕ Add Student"}
        </div>
        <div className="card-body">
          {successMessage && (
            <div className="alert alert-success fw-semibold">{successMessage}</div>
          )}

          <form id="studentForm" onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label fw-semibold">Name</label>
                <input
                  name="name"
                  className={`form-control ${errors.name ? "is-invalid" : ""}`}
                  placeholder="Enter full name"
                  value={student.name}
                  onChange={handleChange}
                />
                {errors.name && <div className="invalid-feedback">{errors.name}</div>}
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label fw-semibold">Email</label>
                <input
                  name="email"
                  className={`form-control ${errors.email ? "is-invalid" : ""}`}
                  placeholder="Enter email address"
                  value={student.email}
                  onChange={handleChange}
                />
                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
              </div>

              <div className="col-md-3 mb-3">
                <label className="form-label fw-semibold">Age</label>
                <input
                  name="age"
                  type="number"
                  className={`form-control ${errors.age ? "is-invalid" : ""}`}
                  placeholder="Enter age"
                  value={student.age}
                  onChange={handleChange}
                />
                {errors.age && <div className="invalid-feedback">{errors.age}</div>}
              </div>

              <div className="col-md-3 mb-3">
                <label className="form-label fw-semibold">Phone</label>
                <input
                  name="phone"
                  className="form-control"
                  placeholder="Enter phone number"
                  value={student.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-3 mb-3">
                <label className="form-label fw-semibold">Gender</label>
                <select
                  name="gender"
                  value={student.gender}
                  onChange={handleChange}
                  className="form-select"
                >
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="col-md-3 mb-3">
                <label className="form-label fw-semibold">Course</label>
                <input
                  name="course"
                  className="form-control"
                  placeholder="Enter course"
                  value={student.course}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label fw-semibold">Address</label>
                <input
                  name="address"
                  className="form-control"
                  placeholder="Enter address"
                  value={student.address}
                  onChange={handleChange}
                />
              </div>
            </div>

            <button type="submit" className="btn btn-success w-100 fw-bold">
              {editingStudent ? "Update Student ✅" : "Add Student ➕"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default StudentForm;