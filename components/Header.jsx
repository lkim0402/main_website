"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { X, Menu } from "lucide-react";
import { NavLinks } from "./NavLinks";

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="md:hidden">
      {/* Top bar */}
      <div className="mb-5 flex h-14 items-center justify-between border-b border-indigo-300/20 bg-blue-50/5 pr-2 pl-4">
        <Link href="/" className="microsoftFont text-xl text-[#c7d4f9]">
          leejunkim
        </Link>
        <button
          onClick={() => setOpen(true)}
          className="cursor-pointer p-2.5"
          aria-label="open menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Backdrop */}
      <div
        onClick={close}
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Menu, same links as SideProfile */}
      <nav
        id="mobile-menu"
        aria-label="main menu"
        className={`fixed inset-y-0 right-0 z-50 flex w-64 flex-col overflow-y-auto border-l border-indigo-300/20 bg-[#2d2e42] shadow-lg transition-all duration-300 ease-in-out ${
          open ? "visible translate-x-0" : "invisible translate-x-full"
        }`}
      >
        <div className="flex h-14 shrink-0 items-center justify-end pr-2">
          <button
            onClick={close}
            className="cursor-pointer p-2.5"
            aria-label="close menu"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex shrink-0 justify-center">
          <Image src="/sky.gif" alt="" width={200} height={500} />
        </div>

        <div className="mx-6 my-5 flex flex-col">
          <NavLinks onNavigate={close} linkClassName="py-2 text-lg" />
        </div>
      </nav>
    </header>
  );
}
