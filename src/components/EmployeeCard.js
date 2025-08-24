import React from "react";

export default function EmployeeCard({ employee }) {
  const { name, role, solution, subSolution, skills = [], subSkills = [] } = employee;

  return (
    <div className="employee-card">
      <h3 className="employee-name">{name}</h3>
      <p className="employee-meta"><b>Role:</b> {role}</p>
      <p className="employee-meta"><b>Solution:</b> {solution}{subSolution ? ` • ${subSolution}` : ""}</p>

      {skills.length > 0 && (
        <>
          <p className="employee-meta"><b>Skills</b></p>
          <div className="pills">
            {skills.map((s, i) => <span key={i} className="pill">{s}</span>)}
          </div>
        </>
      )}

      {subSkills.length > 0 && (
        <>
          <p className="employee-meta" style={{ marginTop: 8 }}><b>Sub-skills</b></p>
          <div className="pills">
            {subSkills.map((s, i) => <span key={i} className="pill">{s}</span>)}
          </div>
        </>
      )}
    </div>
  );
}
