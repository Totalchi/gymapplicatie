"use client";

import { useMemo, useState } from "react";
import { estimateE1RM, estimateRir, getLoadSuggestion } from "@/lib/rir";

export function SetLogger() {
  const [weight, setWeight] = useState(80);
  const [reps, setReps] = useState(8);
  const [targetRir, setTargetRir] = useState(2);
  const [knownOneRepMax, setKnownOneRepMax] = useState(110);

  const result = useMemo(() => {
    const estimatedRir = estimateRir(weight, reps, knownOneRepMax);
    return {
      estimatedRir,
      e1rm: estimateE1RM(weight, reps, estimatedRir),
      suggestion: getLoadSuggestion(estimatedRir, targetRir)
    };
  }, [weight, reps, targetRir, knownOneRepMax]);

  return (
    <section className="logger-card">
      <div>
        <p className="eyebrow">Set logger</p>
        <h2>Log kg, reps en RIR</h2>
        <p>Voorbeeldmodule. Later koppelen we dit aan Supabase `performed_sets`.</p>
      </div>

      <div className="logger-form">
        <label>
          Gewicht kg
          <input type="number" value={weight} onChange={(event) => setWeight(Number(event.target.value))} />
        </label>
        <label>
          Reps
          <input type="number" value={reps} onChange={(event) => setReps(Number(event.target.value))} />
        </label>
        <label>
          Target RIR
          <input type="number" value={targetRir} onChange={(event) => setTargetRir(Number(event.target.value))} />
        </label>
        <label>
          Geschatte 1RM
          <input type="number" value={knownOneRepMax} onChange={(event) => setKnownOneRepMax(Number(event.target.value))} />
        </label>
      </div>

      <div className="result-grid">
        <div>
          <span>Estimated RIR</span>
          <strong>{result.estimatedRir}</strong>
        </div>
        <div>
          <span>Estimated 1RM</span>
          <strong>{result.e1rm} kg</strong>
        </div>
        <div>
          <span>Advies</span>
          <strong>{result.suggestion}</strong>
        </div>
      </div>
    </section>
  );
}
