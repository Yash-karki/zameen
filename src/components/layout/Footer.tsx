import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container";

const footerLinks = [
  {
    title: "Explore",
    links: [
      {
        label: "Properties",
        href: "/properties",
      },
      {
        label: "Projects",
        href: "/projects",
      },
      {
        label: "Services",
        href: "/services",
      },
    ],
  },
  {
    title: "Company",
    links: [
      {
        label: "About ZAMEEN",
        href: "/about",
      },
      {
        label: "Contact",
        href: "/contact",
      },
      {
        label: "Property Search",
        href: "/#property-search",
      },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="blueprint-grid overflow-hidden border-t border-white/15 bg-[#101010]">
      <Container>
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <p className="architectural-label">Real Estate &amp; Property</p>

            <h2 className="mt-5 max-w-md font-serif text-4xl">
              From Lines to Landmarks.
            </h2>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/50">
              Discover exceptional properties and spaces that bring your vision
              to life.
            </p>

            <Link
              href="/#contact"
              className="mt-6 inline-flex items-center gap-3 border-b border-white/40 pb-2 text-sm"
            >
              Get in touch
              <ArrowUpRight size={16} strokeWidth={1.3} />
            </Link>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="architectural-label">{group.title}</h3>

              <div className="mt-6 flex flex-col items-start gap-4">
                {group.links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="relative border-y border-white/15 py-5">
          <div className="absolute left-0 top-0 h-3 w-3 border-l border-t border-white" />

          <div className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-white" />

          <p
            className="select-none text-center text-[clamp(45px,14vw,210px)] font-medium leading-none tracking-[0.04em]"
            style={{
              fontFamily: "var(--font-cinzel), Georgia, serif",
            }}
          >
            ZAMEEN
          </p>
        </div>

        <div className="flex flex-col justify-between gap-4 py-7 text-[10px] uppercase tracking-wider text-white/40 sm:flex-row">
          <span>©ZAMEEN. All rights reserved.</span>
        </div>
      </Container>
    </footer>
  );
}
