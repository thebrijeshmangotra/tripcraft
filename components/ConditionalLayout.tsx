"use client";

import { usePathname } from "next/navigation";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar_new";
import { AppSidebar } from "@/components/app-sidebar";
import { ThemeToggler } from "@/components/ui";
import { Suspense } from "react";

export default function ConditionalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAuthPage = pathname?.startsWith("/auth");

  const renderTopBar = () => (
    <div className="flex items-center justify-between">
      <SidebarTrigger />
      <ThemeToggler />
    </div>
  );

  return (
    <SidebarProvider>
      {!isAuthPage && <AppSidebar />}
      <main className="flex-1 space-y-2 px-2 py-3 h-screen">
        {!isAuthPage && renderTopBar()}
        <Suspense
          fallback={
            <div className="flex items-center justify-center min-h-96">
              Loading...
            </div>
          }
        >
          {children}
        </Suspense>
      </main>
    </SidebarProvider>
  );
}
