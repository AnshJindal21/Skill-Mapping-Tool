import React from "react";
import Select from "react-select";

export default function FilterBar({
  searchTerm, setSearchTerm,
  solutionFilter, setSolutionFilter,
  skillFilter, setSkillFilter,
  solutions, skills
}) {
  const solutionOptions = solutions.map(opt => ({ value: opt, label: opt }));
  const skillOptions = skills.map(opt => ({ value: opt, label: opt }));

  return (
    <div className="filters" style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
      <input
        type="text"
        placeholder="Search by name,skill, sub-skill, solution, or sub-solution…"
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
        aria-label="Search"
        style={{ flex: 1 }}
      />

      <Select
        isMulti
        isSearchable
        options={solutionOptions}
        value={solutionOptions.filter(opt => solutionFilter.includes(opt.value))}
        onChange={selected => setSolutionFilter(selected.map(opt => opt.value))}
        placeholder="Select solutions/sub-solutions..."
        styles={{ container: base => ({ ...base, minWidth: "200px" }) }}
      />

      <Select
        isMulti
        isSearchable
        options={skillOptions}
        value={skillOptions.filter(opt => skillFilter.includes(opt.value))}
        onChange={selected => setSkillFilter(selected.map(opt => opt.value))}
        placeholder="Select skills/sub-skills..."
        styles={{ container: base => ({ ...base, minWidth: "200px" }) }}
      />
    </div>
  );
}