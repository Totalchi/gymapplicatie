import { sampleExercises } from "@/lib/exercises";

export default function DashboardPage() {
  return (
    <main className="page-shell">
      <section className="section-heading">
        <p className="eyebrow">Dashboard</p>
        <h1>Welkom terug</h1>
        <p>Hier komt straks je echte Supabase data: actieve schema's, laatste trainingen en PR's.</p>
      </section>

      <section className="stat-grid">
        <article><span>Actief schema</span><strong>Push Pull Legs</strong></article>
        <article><span>Deze week</span><strong>3 workouts</strong></article>
        <article><span>Oefeningen</span><strong>{sampleExercises.length}</strong></article>
        <article><span>RIR target</span><strong>2</strong></article>
      </section>
    </main>
  );
}
