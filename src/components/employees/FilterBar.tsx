interface FilterBarProps {
  departments: string[];
  department: string;
  gender: string;
  onDepartmentChange: (value: string) => void;
  onGenderChange: (value: string) => void;
}

export default function FilterBar({
  departments,
  department,
  gender,
  onDepartmentChange,
  onGenderChange,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <select
        value={department}
        onChange={(e) => onDepartmentChange(e.target.value)}
        className="rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-700 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
      >
        <option value="all">All departments</option>
        {departments.map((dept) => (
          <option key={dept} value={dept}>
            {dept}
          </option>
        ))}
      </select>

      <select
        value={gender}
        onChange={(e) => onGenderChange(e.target.value)}
        className="rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-700 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
      >
        <option value="all">All genders</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>
    </div>
  );
}
