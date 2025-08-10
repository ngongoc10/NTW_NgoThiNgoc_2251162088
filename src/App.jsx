import React, { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import "bootstrap/dist/css/bootstrap.min.css";
import data from "./data.json";
import './App.css';

export default function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);

  useEffect(() => {
    setStudents(data);
  }, []);

  const handleAddOrUpdate = (student) => {
    if (selectedStudent) {
      setStudents(students.map((sv) => (sv.maSV === student.maSV ? student : sv)));
    } else {
      setStudents([...students, student]);
    }
  };

  const handleEdit = (student) => {
    setSelectedStudent(student);
  };

  const handleDelete = (maSV) => {
    if (window.confirm("Bạn có chắc chắn muốn xoá?")) {
      setStudents(students.filter((sv) => sv.maSV !== maSV));
    }
  };

  const clearSelection = () => {
    setSelectedStudent(null);
  };

  return (
  <div className="container mt-4 d-flex justify-content-center">
    <div className="row g-4 align-items-start" style={{ maxWidth: "1100px" }}>
      <div className="col-md-4">
        <StudentForm
          onSubmit={handleAddOrUpdate}
          selectedStudent={selectedStudent}
          clearSelection={clearSelection}
        />
      </div>
      <div className="col-md-8">
        <h4 className="mb-3">Danh sách sinh viên</h4>
        <StudentTable students={students} onEdit={handleEdit} onDelete={handleDelete} />
      </div>
    </div>
  </div>
);
}