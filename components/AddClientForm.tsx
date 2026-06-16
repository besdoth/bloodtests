"use client";

import { useActionState } from "react";
import { createClientAction, type ActionState } from "@/app/(admin)/admin/actions";

const field =
  "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-slate-100 outline-none transition focus:border-violet-400/70 focus:bg-white/10";

export function AddClientForm() {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(
    createClientAction,
    undefined,
  );

  return (
    <form action={formAction} className="glass max-w-xl space-y-4 p-6">
      <div>
        <label className="mb-1.5 block text-sm text-slate-400">Full name</label>
        <input name="fullName" required className={field} placeholder="Jane Doe" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm text-slate-400">Date of birth</label>
          <input name="dob" type="date" required className={field} />
        </div>
        <div>
          <label className="mb-1.5 block text-sm text-slate-400">Sex</label>
          <select name="sex" required defaultValue="FEMALE" className={field}>
            <option value="FEMALE">Female</option>
            <option value="MALE">Male</option>
            <option value="OTHER">Other</option>
          </select>
        </div>
      </div>
      <div>
        <label className="mb-1.5 block text-sm text-slate-400">Login email</label>
        <input name="email" type="email" required className={field} placeholder="jane@example.com" />
      </div>
      <div>
        <label className="mb-1.5 block text-sm text-slate-400">
          Temporary password
        </label>
        <input
          name="password"
          type="text"
          required
          minLength={6}
          defaultValue="welcome123"
          className={field}
        />
        <p className="mt-1 text-xs text-slate-500">
          Share this with the client so they can log in (min 6 characters).
        </p>
      </div>

      {state?.error && (
        <p className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-300">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2.5 font-medium text-white transition hover:opacity-90 disabled:opacity-50"
      >
        {pending ? "Creating…" : "Create client"}
      </button>
    </form>
  );
}
