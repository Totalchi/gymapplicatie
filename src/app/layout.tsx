import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gymapplicatie",
  description: "Plan je workouts, log je sets en volg progressie met RIR."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="nl">
      <body>
        <header className="site-header">
          <Link className="brand" href="/">Gymapplicatie</Link>
          <nav>
            <Link href="/dashboard">Dashboard</Link>
            <Link href="/planner">Planner</Link>
            <Link href="/workout">Workout</Link>
            <Link className="nav-button" href="/login">Login</Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
