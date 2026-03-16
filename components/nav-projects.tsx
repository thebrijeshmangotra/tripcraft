"use client";

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
} from "@/components/ui/sidebar_new";
import { History } from "lucide-react";
import HistorySidebar from "./history-sidebar";

export function NavChatHistory() {
  return (
    <SidebarGroup className="group-data-[collapsible=icon]:hidden">
      <SidebarGroupLabel className="text-forground opacity-60 text-xs flex gap-2">
        <History />
        <span>History</span>
      </SidebarGroupLabel>
      <SidebarGroupContent>
        <HistorySidebar />
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
