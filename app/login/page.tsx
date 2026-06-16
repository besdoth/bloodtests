import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { LoginForm } from "@/components/LoginForm";

export default async function LoginPage() {
  const session = await auth();
  if (session?.user) redirect("/");

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="glass glow w-full max-w-md p-8">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-400 text-xl font-bold text-white">
            V
          </div>
          <h1 className="text-2xl font-semibold text-white">Vitalis</h1>
          <p className="mt-1 text-sm text-slate-400">
            Sign in to view your blood insights
          </p>
        </div>

        <LoginForm />

        <div className="mt-6 rounded-xl border border-white/5 bg-white/[0.03] p-3 text-xs leading-relaxed text-slate-400">
          <p className="mb-1 font-medium text-slate-300">Demo logins</p>
          <p>Client — anna@demo.test / anna1234</p>
          <p>Admin — admin@demo.test / admin1234</p>
        </div>
      </div>
    </main>
  );
}
