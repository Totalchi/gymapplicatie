import type { Exercise } from "@/types/gym";

export const sampleExercises: Exercise[] = [
  {
    id: "bench-press",
    name: "Bench Press",
    slug: "bench-press",
    category: "push",
    primaryMuscle: "Chest",
    secondaryMuscles: ["Triceps", "Front delts"],
    equipment: "Barbell",
    imageUrl: "https://images.unsplash.com/photo-1534368420009-621bfab424a8?auto=format&fit=crop&w=900&q=80",
    instructions: "Houd je schouderbladen vast, voeten stevig in de grond en druk de bar gecontroleerd omhoog."
  },
  {
    id: "lat-pulldown",
    name: "Lat Pulldown",
    slug: "lat-pulldown",
    category: "pull",
    primaryMuscle: "Lats",
    secondaryMuscles: ["Biceps", "Upper back"],
    equipment: "Cable machine",
    imageUrl: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=80",
    instructions: "Trek je ellebogen naar beneden, borst hoog, en vermijd momentum."
  },
  {
    id: "squat",
    name: "Back Squat",
    slug: "back-squat",
    category: "legs",
    primaryMuscle: "Quads",
    secondaryMuscles: ["Glutes", "Hamstrings", "Core"],
    equipment: "Barbell",
    imageUrl: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=900&q=80",
    instructions: "Brace je core, knieën volgen je tenen en hou de bar stabiel boven je middenvoet."
  },
  {
    id: "romanian-deadlift",
    name: "Romanian Deadlift",
    slug: "romanian-deadlift",
    category: "legs",
    primaryMuscle: "Hamstrings",
    secondaryMuscles: ["Glutes", "Lower back"],
    equipment: "Barbell",
    imageUrl: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80",
    instructions: "Duw je heupen naar achteren, hou de rug neutraal en voel stretch in de hamstrings."
  },
  {
    id: "dumbbell-row",
    name: "Dumbbell Row",
    slug: "dumbbell-row",
    category: "pull",
    primaryMuscle: "Upper back",
    secondaryMuscles: ["Lats", "Biceps"],
    equipment: "Dumbbell",
    imageUrl: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=80",
    instructions: "Trek met je elleboog, niet met je hand, en hou je romp stabiel."
  },
  {
    id: "overhead-press",
    name: "Overhead Press",
    slug: "overhead-press",
    category: "push",
    primaryMuscle: "Shoulders",
    secondaryMuscles: ["Triceps", "Upper chest"],
    equipment: "Barbell",
    imageUrl: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=80",
    instructions: "Span je core aan, druk recht omhoog en eindig met biceps naast je oren."
  }
];
