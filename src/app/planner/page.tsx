import { ExerciseCard } from "@/components/ExerciseCard";
import { WeekPlanner } from "@/components/WeekPlanner";
import { sampleExercises } from "@/lib/exercises";

export default function PlannerPage() {
  return (
    <main className="page-shell">
      <section className="section-heading">
        <p className="eyebrow">Planner</p>
        <h1>Maak je weekschema</h1>
        <p>Kies straks oefeningen per dag en bewaar alles per user in Supabase.</p>
      </section>

      <WeekPlanner />

      <section className="section-block">
        <div className="section-heading compact">
          <p className="eyebrow">Exercise library</p>
          <h2>Kies oefeningen</h2>
        </div>
        <div className="exercise-grid">
          {sampleExercises.map((exercise) => (
            <ExerciseCard key={exercise.id} exercise={exercise} />
          ))}
        </div>
      </section>
    </main>
  );
}
