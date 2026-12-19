"use client";

import { useCallback, useState } from "react";
import Link from "next/link";

import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import MenuOverlay from "./MenuOverlay";

import Container from "@/components/ui/Container";
import { navigation } from "@/data/navigation";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  return (
    <>
      <header className="blueprint-grid sticky top-0 z-50 border-b border-white/10 bg-[#141414]">
        <Container className="flex h-[var(--navbar-height)] items-center justify-between">
          <Logo />

          <div className="flex items-center gap-8 lg:gap-14">
            <nav
              aria-label="Main navigation"
              className="hidden items-center gap-8 md:flex"
            >
              {navigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="link-underline text-sm font-medium text-white/90 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <MobileMenu
              open={menuOpen}
              onClick={() => setMenuOpen(true)}
            />
          </div>
        </Container>
      </header>

      <MenuOverlay
        open={menuOpen}
        onClose={closeMenu}
      />
    </>
  );
}