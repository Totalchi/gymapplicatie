import Image from "next/image";
import type { Exercise } from "@/types/gym";

export function ExerciseCard({ exercise }: { exercise: Exercise }) {
  return (
    <article className="exercise-card">
      <div className="exercise-image-wrap">
        <Image
          src={exercise.imageUrl}
          alt={exercise.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="exercise-image"
        />
        <span className={`focus-pill ${exercise.category}`}>{exercise.category.replace("_", " ")}</span>
      </div>
      <div className="exercise-content">
        <div>
          <h3>{exercise.name}</h3>
          <p>{exercise.primaryMuscle} · {exercise.equipment}</p>
        </div>
        <p className="instructions">{exercise.instructions}</p>
        <div className="muscle-tags">
          {exercise.secondaryMuscles.map((muscle) => (
            <span key={muscle}>{muscle}</span>
          ))}
        </div>
      </div>
    </article>
  );
}
