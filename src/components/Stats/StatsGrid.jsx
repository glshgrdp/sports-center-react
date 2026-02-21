import StatItem from "./StatItem.jsx";

const stats = [
  { value: "325", label: "Course" },
  { value: "405", label: "Work Out" },
  { value: "305", label: "Working Hour" },
  { value: "705", label: "Happy Client" },
];

export default function StatsGrid() {
  return (
    <div className="stats container">
      {stats.map((item, index) => (
        <StatItem key={index} value={item.value} label={item.label} />
      ))}
    </div>
  );
}