"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import light from "@/images/signature-light.png";
import signature from "@/images/signature-dark.png";

const links = [
  ["/map", "Map"], ["/gallery", "Gallery"],
  ["/biography", "Biography"], ["/contact", "Contact"],
  ["https://www.instagram.com/_krunaldesai_/", "Instagram"],
];

export default function Navbar() {
  const path = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <header className={path === "/" ? "mast opening-nav" : "mast glass"} onKeyDown={e => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }} onBlur={e => {
      if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
    }}>
      <Link href="/" onClick={() => setOpen(false)}>
        <Image src={path === "/" ? light : signature} alt="Krunal Desai home" priority />
      </Link>
      <button ref={toggle} aria-expanded={open} aria-controls="routes"
        onClick={() => setOpen(!open)}>{open ? "Close ×" : "Menu ☰"}</button>
      <nav id="routes" aria-label="Primary" data-open={open}>
        {links.map(([href,label]) => (
          <Link key={href} href={href} onClick={() => setOpen(false)}
            aria-current={path === href || (href !== "/" && path.startsWith(href + "/")) ? "page" : undefined}>
            {label === "Instagram" ? <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" role="img" aria-label="Instagram"><rect x="2" y="2" width="20" height="20" rx="6"/><circle cx="12" cy="12" r="4.5"/><circle cx="18" cy="6" r="1" fill="currentColor" stroke="none"/></svg> : label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
