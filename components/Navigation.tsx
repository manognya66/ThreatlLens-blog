"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sun, Moon, ScanEye } from "lucide-react";
import { useRef, useState } from "react";
const items = [
  "Home",
  "About",
  "Projects",
  "Blog",
  "Experience",
  "Resume",
  "Contact",
];
export function Brand() {
  return (
    <Link href="/" className="brand">
      <span className="brand-icon">
        <ScanEye size={24} />
      </span>
      Threat Lens
    </Link>
  );
}
export default function Navigation() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  function theme() {
    const v =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = v;
    try {
      localStorage.setItem("tl-theme", v);
    } catch {}
  }
  return (
    <header
      className="topbar"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="wrap navrow">
        <div onClick={() => setOpen(false)}>
          <Brand />
        </div>
        <nav
          id="main-menu"
          aria-label="Primary"
          className={"navlinks " + (open ? "expanded" : "")}
        >
          {items.map((name) => {
            const href = name === "Home" ? "/" : "/" + name.toLowerCase();
            return (
              <Link
                key={name}
                href={href}
                aria-current={path === href ? "page" : undefined}
                className={
                  path === href || (href !== "/" && path.startsWith(href + "/"))
                    ? "selected"
                    : ""
                }
                onClick={() => setOpen(false)}
              >
                {name === "Blog" ? "Learning Journal" : name}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <button className="icon-btn theme" onClick={theme}>
            <Moon className="moon" size={19} />
            <Sun className="sun" size={19} />
            <span className="sr-only moon">Use dark theme</span>
            <span className="sr-only sun">Use light theme</span>
          </button>
          <button
            ref={toggle}
            className="icon-btn mobile-toggle"
            aria-label="Toggle navigation"
            aria-expanded={open}
            aria-controls="main-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
