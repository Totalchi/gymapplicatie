const week = [
  { day: "Maandag", focus: "Push", exercises: ["Bench Press", "Overhead Press", "Triceps Pushdown"] },
  { day: "Dinsdag", focus: "Pull", exercises: ["Lat Pulldown", "Dumbbell Row", "Face Pull"] },
  { day: "Woensdag", focus: "Rust", exercises: ["Mobiliteit", "Wandeling"] },
  { day: "Donderdag", focus: "Legs", exercises: ["Back Squat", "Romanian Deadlift", "Leg Curl"] },
  { day: "Vrijdag", focus: "Full Body", exercises: ["Incline Press", "Row", "Split Squat"] }
];

export function WeekPlanner() {
  return (
    <section className="planner-grid">
      {week.map((item) => (
        <article className="day-card" key={item.day}>
          <div className="day-card-header">
            <span>{item.day}</span>
            <strong>{item.focus}</strong>
          </div>
          <ul>
            {item.exercises.map((exercise) => (
              <li key={exercise}>{exercise}</li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  );
}
