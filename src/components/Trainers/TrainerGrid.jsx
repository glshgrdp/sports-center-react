import TrainerCard from "./TrainerCard";

const trainers = [
  { img: "/trainer1.jpg", name: "Jane Doe", title: "Yoga Trainer" },
  { img: "/trainer2.jpg", name: "John Smith", title: "Personal Trainer" },
  { img: "/trainer3.jpg", name: "Emily Brown", title: "Cardio Trainer" },
];

export default function TrainerGrid() {
  return (
    <div className="trainer-grid">
      {trainers.map((t) => (
        <TrainerCard key={t.name} img={t.img} name={t.name} title={t.title} />
      ))}
    </div>
  );
}