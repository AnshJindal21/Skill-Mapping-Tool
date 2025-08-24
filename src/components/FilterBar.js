import React from "react";

export default function FilterBar({
  searchTerm, setSearchTerm,
  solutionFilter, setSolutionFilter,
  skillFilter, setSkillFilter,
  solutions, skills
}) {
  return (
    <div className="filters">
      <input
        type="text"
        placeholder="Search by skill or sub-skill…"
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
        aria-label="Search by skill or sub-skill"
      />

      <select
        value={solutionFilter}
        onChange={e => setSolutionFilter(e.target.value)}
        aria-label="Filter by solution"
      >
        <option value="">All Solutions</option>
        {solutions.map(opt => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>

      <select
        value={skillFilter}
        onChange={e => setSkillFilter(e.target.value)}
        aria-label="Filter by skill"
      >
        <option value="">All Skills</option>
        {skills.map(opt => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    </div>
  );
}
