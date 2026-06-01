export function estimateE1RM(weightKg: number, reps: number, rir = 0): number {
  if (weightKg <= 0 || reps <= 0 || rir < 0) {
    return 0;
  }

  return Number((weightKg * (1 + (reps + rir) / 30)).toFixed(2));
}

export function estimateRir(
  weightKg: number,
  reps: number,
  estimatedOneRepMax: number
): number {
  if (weightKg <= 0 || reps <= 0 || estimatedOneRepMax <= 0) {
    return 0;
  }

  const estimatedRepsToFailure = 30 * (estimatedOneRepMax / weightKg - 1);
  const rir = estimatedRepsToFailure - reps;

  return Math.max(0, Number((Math.round(rir * 2) / 2).toFixed(1)));
}

export function getLoadSuggestion(currentRir: number, targetRir: number): string {
  if (currentRir > targetRir + 1) return "Volgende keer iets zwaarder";
  if (currentRir < targetRir - 1) return "Volgende keer iets lichter of minder reps";
  return "Perfecte zone: hou dit gewicht vast";
}
