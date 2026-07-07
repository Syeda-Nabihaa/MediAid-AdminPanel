"use client";

import React, { useState } from "react";
import { Sidebar, SidebarBody, SidebarLink } from "./ui/SidebarUi";
import {
  IconArrowLeft,
  IconBox,
  IconPackages,
  IconSettings,
  IconTruckDelivery,
  IconUserBolt,
} from "@tabler/icons-react";
import { motion } from "motion/react";
import { cn } from "../lib/Utils";
import { Link, Outlet } from "react-router-dom";

export function AdminSidebar() {
  const [open, setOpen] = useState(false);

  const links = [
    {
      label: "DashBoard",
      to: "/dashboard",
      icon: <IconBox className="h-5 w-5 shrink-0" />,
    },
    {
      label: "Products",
      to: "/products",
      icon: <IconPackages className="h-5 w-5 shrink-0" />,
    },
    {
      label: "Orders",
      to: "/orders",
      icon: <IconTruckDelivery  className="h-5 w-5 shrink-0" />,
    },
    {
      label: "Logout",
      to: "/logout",
      icon: <IconArrowLeft className="h-5 w-5 shrink-0" />,
    },
  ];

  return (
    <div
      className={cn(
        "flex h-screen w-full overflow-hidden bg-background"
      )}
    >
      <Sidebar open={open} setOpen={setOpen}>
        <SidebarBody className="justify-between">

          {/* Top */}
          <div className="flex flex-col overflow-y-auto">
            {open ? <Logo /> : <LogoIcon />}

            <div className="mt-10 flex flex-col gap-2">
              {links.map((link, index) => (
                <SidebarLink key={index} link={link} />
              ))}
            </div>
          </div>

          {/* Bottom User */}
          <div className="border-t border-border pt-5">
            <SidebarLink
              link={{
                label: "Admin",
                to: "/profile",
                icon: (
                  <img
                    src="https://assets.aceternity.com/manu.png"
                    alt="Admin"
                    className="h-10 w-10 rounded-full border border-border object-cover"
                  />
                ),
              }}
            />
          </div>

        </SidebarBody>
      </Sidebar>

      <main className="flex-1 overflow-y-auto bg-gray-50 p-8">
        <Outlet />
      </main>
    </div>
  );
}

export const Logo = () => {
  return (
    <Link
      to="/"
      className="flex items-center gap-3"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-md">
        <span className="text-lg font-bold">M</span>
      </div>

      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-xl font-bold text-heading"
      >
        MediAid AI
      </motion.span>
    </Link>
  );
};

export const LogoIcon = () => {
  return (
    <Link
      to="/"
      className="flex justify-center"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-md">
        <span className="text-lg font-bold">M</span>
      </div>
    </Link>
  );
};