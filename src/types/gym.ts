export type TrainingFocus =
  | "push"
  | "pull"
  | "legs"
  | "full_body"
  | "upper"
  | "lower"
  | "core"
  | "custom";

export type Exercise = {
  id: string;
  name: string;
  slug: string;
  category: TrainingFocus;
  primaryMuscle: string;
  secondaryMuscles: string[];
  equipment: string;
  imageUrl: string;
  instructions: string;
};

export type PlannedExercise = {
  id: string;
  exerciseId: string;
  targetSets: number;
  targetRepsMin: number;
  targetRepsMax: number;
  targetRir: number;
  orderIndex: number;
};

export type PerformedSet = {
  id: string;
  exerciseId: string;
  setNumber: number;
  reps: number;
  weightKg: number;
  rirUser?: number;
  rirEstimated?: number;
  e1rmEstimated?: number;
};
