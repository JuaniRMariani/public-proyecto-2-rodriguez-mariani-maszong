"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/nav/header";
import Footer from "@/components/nav/footer";
import React from "react";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");

  return (
    <>
      {!isAdminRoute && <Header />}
      <div className="relative flex min-h-screen flex-col">
        <div className="flex-1">{children}</div>
      </div>
      {!isAdminRoute && <Footer />}
    </>
  );
}
