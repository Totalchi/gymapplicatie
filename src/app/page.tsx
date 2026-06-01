import Link from "next/link";
import { ExerciseCard } from "@/components/ExerciseCard";
import { WeekPlanner } from "@/components/WeekPlanner";
import { sampleExercises } from "@/lib/exercises";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Smart workout planning</p>
          <h1>Bouw je weekschema, log je sets en train met RIR.</h1>
          <p>
            Een app voor push/pull/legs, full body of custom schema's. Users bewaren hun oefeningen,
            sets, reps, kg en progressie via Supabase.
          </p>
          <div className="hero-actions">
            <Link className="primary-button" href="/planner">Start planner</Link>
            <Link className="secondary-button" href="/workout">Test set logger</Link>
          </div>
        </div>
        <div className="hero-panel">
          <span>Vandaag</span>
          <strong>Push Day</strong>
          <p>Bench Press · Overhead Press · Triceps</p>
          <div className="metric-row">
            <div><b>12</b><small>sets</small></div>
            <div><b>2</b><small>target RIR</small></div>
            <div><b>+5kg</b><small>progress</small></div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">Oefeningen</p>
          <h2>Duidelijke cards met beeld, spiergroep en focus</h2>
        </div>
        <div className="exercise-grid">
          {sampleExercises.slice(0, 3).map((exercise) => (
            <ExerciseCard key={exercise.id} exercise={exercise} />
          ))}
        </div>
      </section>

      <section className="section-block muted">
        <div className="section-heading">
          <p className="eyebrow">Weekplanner</p>
          <h2>Snel push, pull, legs of full body indelen</h2>
        </div>
        <WeekPlanner />
      </section>
    </main>
  );
}
