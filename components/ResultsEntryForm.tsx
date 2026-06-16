"use client";

import { useActionState } from "react";
import { addTestDateAction, type ActionState } from "@/app/(admin)/admin/actions";
import { BIOMARKERS, CATEGORY_ORDER } from "@/lib/biomarkers";

const field =
  "w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-slate-100 outline-none transition focus:border-violet-400/70 focus:bg-white/10";

function today() {
  return new Date().toISOString().slice(0, 10);
}

export function ResultsEntryForm({ clientId }: { clientId: string }) {
  const action = addTestDateAction.bind(null, clientId);
  const [state, formAction, pending] = useActionState<ActionState, FormData>(
    action,
    undefined,
  );

  return (
    <form action={formAction} className="space-y-6">
      <div className="glass space-y-4 p-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-sm text-slate-400">Collection date</label>
            <input name="collectedAt" type="date" required defaultValue={today()} className={field} />
          </div>
          <div>
            <label className="mb-1.5 block text-sm text-slate-400">Cadence</label>
            <select name="period" defaultValue="QUARTERLY" className={field}>
              <option value="QUARTERLY">Quarterly</option>
              <option value="SEMIANNUAL">6-monthly</option>
              <option value="ANNUAL">Yearly</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-sm text-slate-400">
              Biological age (yrs)
            </label>
            <input
              name="biologicalAge"
              type="number"
              step="0.1"
              placeholder="from lab report"
              className={field}
            />
          </div>
        </div>
        <div>
          <label className="mb-1.5 block text-sm text-slate-400">Notes (optional)</label>
          <input name="notes" className={field} placeholder="Fasting sample, etc." />
        </div>
      </div>

      {CATEGORY_ORDER.map((category) => {
        const items = BIOMARKERS.filter((b) => b.category === category);
        if (items.length === 0) return null;
        return (
          <div key={category} className="glass p-6">
            <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-slate-400">
              {category}
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((b) => (
                <div key={b.key}>
                  <label className="mb-1.5 block text-sm text-slate-300">
                    {b.displayName}{" "}
                    <span className="text-slate-500">({b.unit})</span>
                  </label>
                  <input
                    name={`bm_${b.key}`}
                    type="number"
                    step="any"
                    className={field}
                    placeholder={
                      b.refLow != null && b.refHigh != null
                        ? `${b.refLow}–${b.refHigh}`
                        : ""
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {state?.error && (
        <p className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-300">
          {state.error}
        </p>
      )}

      <div className="sticky bottom-4 flex justify-end">
        <button
          type="submit"
          disabled={pending}
          className="glow rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3 font-medium text-white transition hover:opacity-90 disabled:opacity-50"
        >
          {pending ? "Saving…" : "Save panel"}
        </button>
      </div>
    </form>
  );
}
