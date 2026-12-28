"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import AuthControl from "./auth-control";

const navigation = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Gallery", "/gallery"],
  ["Contact", "/contact"],
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 text-white backdrop-blur">
      <div className="container-shell flex h-[88px] items-center justify-between">
        <Link href="/" className="brand-lockup flex items-center gap-3" aria-label="LUMEO SERVICES (U) LIMITED home">
          <Image className="brand-logo" src="/lumeo-services-logo.png" alt="LUMEO SERVICES (U) LIMITED logo" width={768} height={768} priority />
          <span className="brand-name">LUMEO SERVICES <small>(U) LIMITED</small></span>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {navigation.map(([label, href]) => <Link key={label} className="nav-link" href={href}>{label}</Link>)}
          <AuthControl />
          <Link href="/quote" className="button-cta py-3 px-5">Get a Free Quote</Link>
        </nav>
        <button className="menu-button lg:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle menu">
          <span /><span /><span />
        </button>
      </div>
      {menuOpen && (
        <nav className="mobile-menu lg:hidden" aria-label="Mobile navigation">
          {navigation.map(([label, href]) => <Link key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</Link>)}
          <AuthControl />
          <Link className="button-cta" href="/quote" onClick={() => setMenuOpen(false)}>Get a Free Quote</Link>
        </nav>
      )}
    </header>
  );
}
