"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { Link, usePathname } from "@/i18n/navigation";

import { LocaleSwitch } from "./LocaleSwitch";

const NAV = [
  { href: "/work", key: "work" },
  { href: "/system", key: "system" },
  { href: "/about", key: "about" },
] as const;

export function Header({ name }: { name: string }) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ease-[var(--ease-out-expo)] ${
        scrolled
          ? "border-b border-line-soft bg-ink/80 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between px-6 md:px-12">
        <Link
          href="/"
          className="font-display text-base font-medium text-bone transition-opacity hover:opacity-70"
        >
          {name}
        </Link>

        <nav className="flex items-center gap-6 md:gap-8">
          {NAV.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[13px] transition-colors duration-300 ${
                  active ? "text-bone" : "text-mute hover:text-ash"
                }`}
              >
                {t(item.key)}
              </Link>
            );
          })}
          <span className="h-3 w-px bg-line" aria-hidden />
          <LocaleSwitch />
        </nav>
      </div>
    </header>
  );
}
