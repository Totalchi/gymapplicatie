import { SetLogger } from "@/components/SetLogger";

export default function WorkoutPage() {
  return (
    <main className="page-shell">
      <section className="section-heading">
        <p className="eyebrow">Workout</p>
        <h1>Trainingslog</h1>
        <p>Log gewicht, reps en laat de app RIR en e1RM schatten.</p>
      </section>
      <SetLogger />
    </main>
  );
}
