import React, { useMemo, useState } from "react";
import employees from "./data/employees.json";
import FilterBar from "./components/FilterBar";
import EmployeeList from "./components/EmployeeList";

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [solutionFilter, setSolutionFilter] = useState([]); // array for multiple
  const [skillFilter, setSkillFilter] = useState([]);       // array for multiple

  const solutions = useMemo(() => {
    return Array.from(new Set(employees.map(e => e.solution))).sort();
  }, []);

  const skills = useMemo(() => {
    const all = employees.flatMap(e => e.skills || []);
    return Array.from(new Set(all)).sort();
  }, []);

const filtered = useMemo(() => {
  const q = searchTerm.trim().toLowerCase();

  return employees.filter(e => {
    const skillList = (e.skills || []).map(s => s.toLowerCase());
    const subSkillList = (e.subSkills || []).map(s => s.toLowerCase());
    const allSkills = [...skillList, ...subSkillList];

    const name = e.name?.toLowerCase() || "";

    // Search by subskill or name
    const matchesText = q
      ? subSkillList.some(s => s.includes(q)) || name.includes(q)
      : true;

    const matchesSolution = solutionFilter.length
      ? solutionFilter.some(filt => (e.solution?.toLowerCase() === filt.toLowerCase() || (e.subSolutions || []).map(s => s.toLowerCase()).includes(filt.toLowerCase())))
      : true;

    const matchesSkill = skillFilter.length
      ? skillFilter.some(filt => allSkills.includes(filt.toLowerCase()))
      : true;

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