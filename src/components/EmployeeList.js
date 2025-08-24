import React from "react";
import EmployeeCard from "./EmployeeCard";

export default function EmployeeList({ employees }) {
  if (!employees.length) {
    return <div className="empty">No matching employees. Try changing filters or search.</div>;
  }
  return (
    <div className="employee-list">
      {employees.map(emp => (
        <EmployeeCard key={emp.id} employee={emp} />
      ))}
    </div>
  );
}
