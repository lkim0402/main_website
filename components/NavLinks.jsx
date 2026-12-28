"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Shared by the desktop side menu and the mobile menu, so both stay in sync.
const navItems = [
  { label: "home", path: "/" },
  { label: "resume", path: "/resume" },
  { label: "blog", path: "/blog" },
  // header
  { type: "header", label: "projects/devlogs" },
  { label: "project gallery", path: "/projects" },
  { label: "case studies", path: "/case-studies" },
  // prob will add emergentmaze, trading bot, trustdrift

  // header
  { type: "header", label: "other" },
  { label: "guestbook", path: "/guestbook" },
  // {
  //   label: "mind💭",
  //   path: "https://leejun-obsidian-vault.vercel.app/",
  //   external: true,
  // },
];

export function NavLinks({ onNavigate, linkClassName = "py-0.5 text-base" }) {
  const pathname = usePathname();
  const isActive = (path) =>
    path === "/" ? pathname === "/" : pathname.startsWith(path);

  return navItems.map((item) =>
    item.type === "header" ? (
      <div key={item.label} className="mt-5 mb-1">
        <span className="microsoftFont text-base text-indigo-300/40 select-none">
          {item.label}
        </span>
        <div className="mt-1 border-b border-indigo-300/20" />
      </div>
    ) : (
      <Link
        key={item.path}
        href={item.path}
        onClick={onNavigate}
        className={`microsoftFont transition-all duration-200 hover:translate-x-1 hover:text-blue-200 ${linkClassName} ${
          isActive(item.path) ? "text-indigo-300" : "text-[#fffdf7]"
        }`}
        rel={item.external ? "noopener noreferrer" : undefined}
        target={item.external ? "_blank" : undefined}
      >
        {isActive(item.path) ? `> ${item.label}` : item.label}
      </Link>
    ),
  );
}
