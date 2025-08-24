import React, { useMemo, useState } from "react";
import employees from "./data/employees.json";
import FilterBar from "./components/FilterBar";
import EmployeeList from "./components/EmployeeList";

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");       // text search (skills/sub-skills)
  const [solutionFilter, setSolutionFilter] = useState(""); // dropdown (Solution)
  const [skillFilter, setSkillFilter] = useState("");       // dropdown (Skill)

  // Unique options for dropdowns
  const solutions = useMemo(() => {
    return Array.from(new Set(employees.map(e => e.solution))).sort();
  }, []);

  const skills = useMemo(() => {
    const all = employees.flatMap(e => e.skills || []);
    return Array.from(new Set(all)).sort();
  }, []);

  // Filtering logic (AND across active filters)
  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();

    return employees.filter(e => {
      const skillList = (e.skills || []).map(s => s.toLowerCase());
      const subSkillList = (e.subSkills || []).map(s => s.toLowerCase());

      const matchesText = q
        ? skillList.some(s => s.includes(q)) || subSkillList.some(s => s.includes(q))
        : true;

      const matchesSolution = solutionFilter ? e.solution === solutionFilter : true;
      const matchesSkill = skillFilter ? (e.skills || []).includes(skillFilter) : true;

      return matchesText && matchesSolution && matchesSkill;
    });
  }, [searchTerm, solutionFilter, skillFilter]);

  return (
    <div className="app-container">
      <h1 className="app-title">Employee Skill Directory</h1>

      <FilterBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        solutionFilter={solutionFilter}
        setSolutionFilter={setSolutionFilter}
        skillFilter={skillFilter}
        setSkillFilter={setSkillFilter}
        solutions={solutions}
        skills={skills}
      />

      <EmployeeList employees={filtered} />
    </div>
  );
}
