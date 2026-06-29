"use client";
import { cn } from "../../lib/Utils";
import React, { useState, createContext, useContext } from "react";
import { AnimatePresence, motion } from "motion/react";
import { IconMenu2, IconX } from "@tabler/icons-react";
import { Link } from "react-router-dom";

const SidebarContext = createContext(undefined);

export const useSidebar = () => {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider");
  }
  return context;
};

export const SidebarProvider = ({
  children,
  open: openProp,
  setOpen: setOpenProp,
  animate = true,
}) => {
  const [openState, setOpenState] = useState(false);

  const open = openProp !== undefined ? openProp : openState;
  const setOpen = setOpenProp !== undefined ? setOpenProp : setOpenState;

  return (
    <SidebarContext.Provider value={{ open, setOpen, animate: animate }}>
      {children}
    </SidebarContext.Provider>
  );
};

export const Sidebar = ({ children, open, setOpen, animate }) => {
  return (
    <SidebarProvider open={open} setOpen={setOpen} animate={animate}>
      {children}
    </SidebarProvider>
  );
};

export const SidebarBody = (props) => {
  return (
    <>
      <DesktopSidebar {...props} />
      <MobileSidebar {...props} />
    </>
  );
};
export const DesktopSidebar = ({ className, children, ...props }) => {
  const { open, setOpen, animate } = useSidebar();

  return (
    <motion.div
      className={cn(
        "hidden h-full shrink-0 border-r border-border bg-background px-4 py-6 md:flex md:flex-col shadow-sm",
        className
      )}
      animate={{
        width: animate ? (open ? "280px" : "72px") : "280px",
      }}
      transition={{ duration: 0.25 }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const MobileSidebar = ({ className, children, ...props }) => {
  const { open, setOpen } = useSidebar();

  return (
    <>
      <div
        className={cn(
          "flex h-16 w-full items-center justify-between border-b border-border bg-background px-4 md:hidden"
        )}
        {...props}
      >
        <div className="font-semibold text-heading">
          MediAid AI
        </div>

        <IconMenu2
          className="cursor-pointer text-heading"
          onClick={() => setOpen(!open)}
        />

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.25 }}
              className={cn(
                "fixed inset-0 z-50 flex h-full w-72 flex-col justify-between bg-background border-r border-border p-6 shadow-xl",
                className
              )}
            >
              <div
                className="absolute right-5 top-5 cursor-pointer"
                onClick={() => setOpen(false)}
              >
                <IconX className="text-heading" />
              </div>

              {children}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

import { NavLink } from "react-router-dom";

export const SidebarLink = ({ link, className }) => {
  const { open, animate } = useSidebar();

  return (
    <NavLink
      to={link.to}
      className={({ isActive }) =>
        cn(
          "group flex items-center gap-3 rounded-xl px-3 py-3 transition-all duration-200",
          isActive
            ? "bg-primary text-white shadow-md"
            : "text-body-text hover:bg-primary/10 hover:text-primary",
          className
        )
      }
    >
      {({ isActive }) => (
        <>
          <span
            className={cn(
              "transition-colors",
              isActive ? "text-white" : "text-body-text group-hover:text-primary"
            )}
          >
            {link.icon}
          </span>

          <motion.span
            animate={{
              display: animate
                ? open
                  ? "inline-block"
                  : "none"
                : "inline-block",
              opacity: animate
                ? open
                  ? 1
                  : 0
                : 1,
            }}
            className={cn(
              "text-sm font-medium whitespace-nowrap",
              isActive ? "text-white" : ""
            )}
          >
            {link.label}
          </motion.span>
        </>
      )}
    </NavLink>
  );
};
