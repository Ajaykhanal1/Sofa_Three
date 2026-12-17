import type { ReactNode } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { Toaster } from "@/components/ui/sonner";
import "./admin.css";

export const metadata = { title: "Admin | Sofa Three" };

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div data-admin-shell className="contents">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:ital,wght@0,600;0,700;1,700;1,800&display=swap"
      />
      <AdminShell>{children}</AdminShell>
      <Toaster position="bottom-center" />
    </div>
  );
}
