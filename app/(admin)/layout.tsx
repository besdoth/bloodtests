import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { Sidebar, NavIcon } from "@/components/Sidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) redirect("/login");
  if (session.user.role !== "ADMIN") redirect("/dashboard");

  return (
    <div className="flex min-h-screen">
      <Sidebar
        brand="Vitalis"
        roleLabel="Admin console"
        userEmail={session.user.email ?? ""}
        links={[
          { href: "/admin", label: "Clients", icon: <NavIcon name="people" /> },
          { href: "/admin/clients/new", label: "Add client", icon: <NavIcon name="add" /> },
        ]}
      />
      <main className="min-w-0 flex-1 p-4 md:py-8 md:pr-8">{children}</main>
    </div>
  );
}
