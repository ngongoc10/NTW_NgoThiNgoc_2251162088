import React, { useState, useEffect } from "react";

export default function StudentForm({ onSubmit, selectedStudent, clearSelection }) {
  const initState = { maSV: "", name: "", email: "", gioitinh: "", birth: "" };
  const [formData, setFormData] = useState(initState);

  useEffect(() => {
    setFormData(selectedStudent || initState);
  }, [selectedStudent]);

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    const { maSV, name, email, gioitinh, birth } = formData;
    if (!maSV || !name || !email || !gioitinh || !birth) return alert("Vui lòng nhập đầy đủ thông tin!");
    if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
      return alert("Email không hợp lệ! Ví dụ: ten@gmail.com");
    }

    onSubmit(formData);
    setFormData(initState);
    clearSelection();
  };

  return (
    <div className="card p-3">
      <h4 className="text-center">{selectedStudent ? "Cập nhật sinh viên" : "Thêm sinh viên"}</h4>
      {["maSV", "name", "email", "birth"].map((field, i) => (
        <input
          key={i}
          type={field === "birth" ? "date" : field === "email" ? "email" : "text"}
          name={field}
          placeholder={
            field === "maSV" ? "Mã sinh viên" :
            field === "name" ? "Họ và tên" :
            field === "email" ? "Email" : ""
          }
          value={formData[field]}
          onChange={handleChange}
          className="form-control mb-2"
        />
      ))}
      <div className="mb-2">
        {["Nam", "Nữ"].map(g => (
          <label key={g} className="me-2">
            <input
              type="radio"
              name="gioitinh"
              value={g}
              checked={formData.gioitinh === g}
              onChange={handleChange}
            /> {g}
          </label>
        ))}
      </div>
      <button className="btn btn-primary" onClick={handleSubmit}>
        {selectedStudent ? "Cập nhật" : "Thêm"}
      </button>
    </div>
  );
}
