"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";

import { menuNavigation } from "@/data/navigation";
import useBodyScrollLock from "@/hooks/useBodyScrollLock";
import Container from "@/components/ui/Container";
import Logo from "./Logo";

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
}

export default function MenuOverlay({
  open,
  onClose,
}: MenuOverlayProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) return;

    const previousFocus =
      document.activeElement as HTMLElement | null;

    closeRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "Tab") {
        const elements =
          dialogRef.current?.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled])'
          );

        if (!elements?.length) return;

        const first = elements[0];
        const last = elements[elements.length - 1];

        if (
          event.shiftKey &&
          document.activeElement === first
        ) {
          event.preventDefault();
          last.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown
      );

      previousFocus?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={dialogRef}
      id="navigation-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Website navigation"
      className="blueprint-grid menu-appear fixed inset-0 z-[100] overflow-y-auto bg-[#141414]"
    >
      <Container>
        <div className="flex h-[var(--navbar-height)] items-center justify-between border-b border-white/10">
          <Logo onClick={onClose} />

          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close menu"
            className="flex size-12 items-center justify-center border border-white/20"
          >
            <X size={26} strokeWidth={1.3} />
          </button>
        </div>

        <div className="grid gap-16 py-16 lg:grid-cols-[1.4fr_1fr]">
          <nav aria-label="Expanded navigation">
            {menuNavigation.map((item, index) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={onClose}
                className="group flex items-center justify-between border-b border-white/15 py-5"
              >
                <div className="flex items-center gap-5">
                  <span className="font-mono text-xs text-white/40">
                    0{index + 1}
                  </span>

                  <span className="font-serif text-4xl transition-transform group-hover:translate-x-2 md:text-6xl">
                    {item.label}
                  </span>
                </div>

                <ArrowUpRight
                  strokeWidth={1}
                  className="size-7 text-white/50 transition-colors group-hover:text-white"
                />
              </Link>
            ))}
          </nav>

          <div className="hidden self-end lg:block">
            <p className="architectural-label">
              Real estate. Redefined.
            </p>

            <p className="mt-6 font-serif text-5xl">
              From Lines
              <br />
              to Landmarks.
            </p>

            <p className="mt-6 max-w-sm text-sm leading-7 text-white/50">
              Discover spaces that reflect your vision
              and opportunities that shape your future.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}