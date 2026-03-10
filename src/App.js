import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import StudentDashboard from "./StudentDashboard";
import AddStudentPage from "./AddStudentPage";
import EditStudentPage from "./EditStudentPage";
import studentsData from "./data/students.json";

function App() {
  const [students, setStudents] = useState([]);

  // Load students from localStorage or fallback to JSON
  useEffect(() => {
    const storedStudents = localStorage.getItem("students");
    if (storedStudents) {
      setStudents(JSON.parse(storedStudents));
    } else {
      setStudents(studentsData);
      localStorage.setItem("students", JSON.stringify(studentsData));
    }
  }, []);

  // Helper to save students to localStorage
  const saveStudents = (data) => {
    setStudents(data);
    localStorage.setItem("students", JSON.stringify(data));
  };

  // Add student
  const addStudent = (student) => {
    const newStudent = { id: Date.now(), ...student };
    saveStudents([...students, newStudent]);
  };

  // Update student
  const updateStudent = (updatedStudent) => {
    const updated = students.map((s) =>
      s.id === updatedStudent.id ? updatedStudent : s
    );
    saveStudents(updated);
  };

  // Delete student
  const deleteStudent = (id) => {
    if (window.confirm("Delete student?")) {
      const filtered = students.filter((s) => s.id !== id);
      saveStudents(filtered);
    }
  };

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <StudentDashboard
              students={students}
              deleteStudent={deleteStudent}
            />
          }
        />
        <Route path="/add" element={<AddStudentPage addStudent={addStudent} />} />
        <Route
          path="/edit/:id"
          element={<EditStudentPage students={students} updateStudent={updateStudent} />}
        />
      </Routes>
    </Router>
  );
}

export default App;