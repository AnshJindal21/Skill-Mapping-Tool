import React, { useMemo, useState } from "react";
import employees from "./data/employees.json";
import FilterBar from "./components/FilterBar";
import EmployeeList from "./components/EmployeeList";

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [solutionFilter, setSolutionFilter] = useState([]);
  const [skillFilter, setSkillFilter] = useState([]);

  // Combine all unique solutions and subSolutions
  const solutions = useMemo(() => {
    const main = employees.map(e => e.solution).filter(Boolean);
    const sub = employees.map(e => e.subSolution).filter(Boolean);
    return Array.from(new Set([...main, ...sub])).sort();
  }, []);

  // Combine all unique skills and subSkills
  const skills = useMemo(() => {
    const main = employees.flatMap(e => e.skills || []);
    const sub = employees.flatMap(e => e.subSkills || []);
    return Array.from(new Set([...main, ...sub])).sort();
  }, []);

  // Filtering logic
  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const solutionFilterLC = solutionFilter.map(f => f.toLowerCase());
    const skillFilterLC = skillFilter.map(f => f.toLowerCase());

    return employees.filter(e => {
      const name = e.name?.toLowerCase() || "";

      // Combine solution and subSolution for filtering
      const empSolutions = [
        e.solution?.toLowerCase(),
        e.subSolution?.toLowerCase()
      ].filter(Boolean);

      // Combine skills and subSkills for filtering
      const empSkills = [
        ...(e.skills || []).map(s => s.toLowerCase()),
        ...(e.subSkills || []).map(s => s.toLowerCase())
      ];

      const matchesText = q ? name.includes(q) : true;

      const matchesSolution = solutionFilterLC.length
        ? empSolutions.some(sol => solutionFilterLC.includes(sol))
        : true;

      const matchesSkill = skillFilterLC.length
        ? empSkills.some(skill => skillFilterLC.includes(skill))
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