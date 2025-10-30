"use client";

import { useTheme } from "next-themes";
import { Monitor, Moon, Sun } from "lucide-react";
import { Button } from "./button";

export function ThemeToggler() {
  const { theme, setTheme } = useTheme();

  const myGenerator = () => {
    switch (theme) {
      case "light":
      case "system":
        setTheme("dark");
        break;
      case "dark":
        setTheme("light");
        break;
      default:
        setTheme("system");
        break;
    }
  };

  return (
    <Button
      variant="outline"
      size="icon"
      className="capitalize"
      onClick={myGenerator}
    >
      {theme == "light" && <Sun />}
      {theme == "dark" && <Moon />}
      {theme == "system" && <Monitor />}
    </Button>
  );
}
