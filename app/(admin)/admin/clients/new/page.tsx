import Link from "next/link";
import { AddClientForm } from "@/components/AddClientForm";

export default function NewClientPage() {
  return (
    <div className="space-y-6">
      <header>
        <Link href="/admin" className="text-sm text-slate-400 hover:text-slate-200">
          ← Back to clients
        </Link>
        <h1 className="mt-2 text-2xl font-semibold text-white">Add a client</h1>
        <p className="text-sm text-slate-400">
          Creates a login and a profile. You can record their first panel next.
        </p>
      </header>
      <AddClientForm />
    </div>
  );
}
