"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOutAction } from "@/app/actions";

type NavLink = { href: string; label: string; icon: React.ReactNode };

const icons = {
  dashboard: (
    <path d="M4 13h6V4H4v9Zm0 7h6v-5H4v5Zm10 0h6v-9h-6v9Zm0-16v5h6V4h-6Z" />
  ),
  chart: <path d="M4 19h16M7 16V9m5 7V5m5 11v-4" strokeWidth="2" fill="none" />,
  people: (
    <path d="M16 11a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm-8 0a3 3 0 1 0-3-3 3 3 0 0 0 3 3Zm0 2c-2.7 0-6 1.3-6 4v2h8v-2c0-1 .4-1.9 1-2.6A9 9 0 0 0 8 13Zm8 0c-2.7 0-8 1.3-8 4v2h16v-2c0-2.7-5.3-4-8-4Z" />
  ),
  add: <path d="M11 11V5h2v6h6v2h-6v6h-2v-6H5v-2h6Z" />,
};

export function NavIcon({ name }: { name: keyof typeof icons }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" stroke="currentColor" fill="currentColor">
      {icons[name]}
    </svg>
  );
}

export function Sidebar({
  brand,
  links,
  userEmail,
  roleLabel,
}: {
  brand: string;
  links: NavLink[];
  userEmail: string;
  roleLabel: string;
}) {
  const pathname = usePathname();

  return (
    <aside className="glass sticky top-4 m-4 hidden h-[calc(100vh-2rem)] w-64 shrink-0 flex-col p-5 md:flex">
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 font-bold text-white">
          V
        </div>
        <div>
          <p className="font-semibold text-white">{brand}</p>
          <p className="text-xs text-slate-400">{roleLabel}</p>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        {links.map((l) => {
          const active = pathname === l.href || pathname.startsWith(l.href + "/");
          return (
            <Link
              key={l.href}
              href={l.href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                active
                  ? "bg-gradient-to-r from-violet-500/20 to-transparent text-white ring-1 ring-violet-400/30"
                  : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
              }`}
            >
              {l.icon}
              {l.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-4 border-t border-white/10 pt-4">
        <p className="mb-2 truncate text-xs text-slate-400">{userEmail}</p>
        <form action={signOutAction}>
          <button className="w-full rounded-xl border border-white/10 px-3 py-2 text-sm text-slate-300 transition hover:border-rose-400/40 hover:text-rose-300">
            Sign out
          </button>
        </form>
      </div>
    </aside>
  );
}
