import type { Metadata } from "next";
import { ReactNode } from "react";
import Header from "@/components/admin/admin-header"; 

export const metadata: Metadata = {
  title: "Admin Dashboard - ClimbGear",
  description: "Administrative dashboard for ClimbGear store management",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="p-4">{children}</main>
    </div>
  );
}
