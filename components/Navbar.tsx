"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import signature from "@/images/signature-dark.png";

const links = [
  ["/", "Home"], ["/gallery", "Gallery"], ["/map", "Map"],
  ["/biography", "Biography"], ["/contact", "Contact"],
  ["https://www.instagram.com/_krunaldesai_/", "Instagram ↗"],
];

export default function Navbar() {
  const path = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <header className="mast glass" onKeyDown={e => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }} onBlur={e => {
      if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
    }}>
      <Link href="/" onClick={() => setOpen(false)}>
        <Image src={signature} alt="Krunal Desai home" priority />
      </Link>
      <button ref={toggle} aria-expanded={open} aria-controls="routes"
        onClick={() => setOpen(!open)}>{open ? "Close ×" : "Menu ☰"}</button>
      <nav id="routes" aria-label="Primary" data-open={open}>
        {links.map(([href,label]) => (
          <Link key={href} href={href} onClick={() => setOpen(false)}
            aria-current={path === href || (href !== "/" && path.startsWith(href + "/")) ? "page" : undefined}>
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
