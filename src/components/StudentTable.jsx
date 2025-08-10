import React from "react";

export default function StudentTable({ students, onEdit, onDelete }) {
  const formatDate = (dateStr) => {
    const [y, m, d] = dateStr.split("-");
    return `${d}-${m}-${y}`;
  };

  return (
    <table className="table table-bordered bt-3" style={{ minWidth: '850px' }}>
      <thead>
        <tr>
          <th>STT</th>
          <th>Mã SV</th>
          <th>Họ tên</th>
          <th>Email</th>
          <th>Giới tính</th>
          <th>Ngày sinh</th>
          <th>Chức năng</th>
        </tr>
      </thead>
      <tbody>
        {students.map((sv, index) => (
          <tr key={sv.maSV}>
            <td>{index + 1}</td>
            <td>{sv.maSV}</td>
            <td>{sv.name}</td>
            <td>{sv.email}</td>
            <td>{sv.gioitinh}</td>
            <td>{formatDate(sv.birth)}</td>
            <td>
              <div className="d-flex gap-2 text-nowrap">
                <button
                  className="btn btn-warning btn-sm"
                  onClick={() => onEdit(sv)}
                >
                  Sửa
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => onDelete(sv.maSV)}
                >
                  Xoá
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
