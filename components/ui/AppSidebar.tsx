"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarTrigger,
} from "./index";
import { Button } from "../button";
import { LogOutIcon } from "../../IconComponents";
import { Avatar, AvatarFallback, AvatarImage } from "../avatar";
import { Map, UserIcon } from "lucide-react";
import { SidebarItem } from "@/types";
import { sideBarConstants } from "@/lib/constant";
import { usePathname, useRouter } from "next/navigation";

export function AppSidebar() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <Sidebar variant="floating">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <div className="flex items-center justify-between border-b border-border py-2">
              <div className="flex gap-2 items-center">
                <div className="w-8 h-8 bg-primary text-primary-foreground rounded-lg flex items-center justify-center">
                  <Map />
                </div>
                <div className="flex flex-col items-start justify-center gap-0">
                  <h1 className="text-lg font-semibold">Good Trip</h1>
                  <p className="text-xs text-muted-foreground">
                    AI Travel Planner
                  </p>
                </div>
              </div>
              <SidebarTrigger />
            </div>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup className="space-y-1">
          {sideBarConstants.map((item: SidebarItem) => (
            <SidebarMenuItem key={item.id}>
              <Button
                onClick={() => router.push(item.path)}
                variant={pathname === item.path ? "default" : "ghost"}
                className="w-full flex justify-start items-center gap-2"
              >
                {item.icon}
                <span>{item.title}</span>
              </Button>
            </SidebarMenuItem>
          ))}
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-0">
        {/* User Section */}

        <Button className="flex-1">
          <UserIcon className="w-4 h-4" />
          <span>Sign In</span>
        </Button>

        <div className="flex flex-col border-t border-border gap-2 itmes-center p-2">
          <div className="flex-1 w-full flex flex-col gap-2">
            <div className="flex items-center space-x-3 p-3 justify-start">
              <Avatar>
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium truncate">Brijesh</p>
                <p className="text-xs text-muted-foreground">Demo account</p>
              </div>
              <Button
                variant="outline"
                className="px-3 border border-red-700 bg-red-100 dark:bg-red-600/20 hover:bg-red-500 text-red-700 hover:text-white"
              >
                <LogOutIcon className="w-4 h-4" />
              </Button>
            </div>
          </div>
          <Button className="flex-1">
            <UserIcon className="w-4 h-4" />
            <span>Sign In</span>
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
