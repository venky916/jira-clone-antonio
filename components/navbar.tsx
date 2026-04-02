"use client";
import { UserButton } from "@/features/auth/components/user-button";
import React from "react";
import { MobileSidebar } from "./mobile-sidebar";
import { title } from "process";
import { usePathname } from "next/navigation";

const pathnameMap = {
  tasks: {
    title: "Tasks",
    description: "View all of your tasks here",
  },
  project: {
    title: "My Project",
    description: "View tasks of your projects here",
  },
};

const defaultMap = {
  title: "Home",
  description: "Monitor all of your projects and tasks here",
};

export default function Navbar() {
  const pathname = usePathname();

  const pathnameParts = pathname.split("/");
  const pathnameKey = pathnameParts[3] as keyof typeof pathnameMap;

  const { title, description } = pathnameMap[pathnameKey] || defaultMap;
  return (
    <nav className="pt-4 px-6 flex items-center justify-between">
      <div className="hidden lg:flex flex-col ">
        <h1 className="text-2xl font-semibold">{title}</h1>
        <p className="text-muted-foreground">{description}</p>
      </div>
      <MobileSidebar />
      <UserButton />
    </nav>
  );
}
