"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Tax Insights", href: "#tax-insights" },
  { label: "Contact Us", href: "#contact" },
];

const contactButtonClass =
  "min-h-11 items-center justify-center gap-2.5 whitespace-nowrap rounded-md border border-current px-4 text-sm font-semibold transition-colors duration-200 hover:border-brand-cyan hover:bg-brand-cyan hover:text-brand-navy focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none";

export default function Navbar() {
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [isPastHero, setIsPastHero] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hasLogoError, setHasLogoError] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("home");

    if (!hero) return;

    const heroObserver = new IntersectionObserver(([entry]) => {
      setIsPastHero(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0);
    });

    heroObserver.observe(hero);

    return () => heroObserver.disconnect();
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeMenuOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setIsMenuOpen(false);
    };

    desktop.addEventListener("change", closeMenuOnDesktop);

    return () => desktop.removeEventListener("change", closeMenuOnDesktop);
  }, []);

  return (
    <header
      className="site-header fixed inset-x-0 top-0 z-50 bg-transparent text-white transition-colors duration-300 data-[solid=true]:bg-white data-[solid=true]:text-brand-navy motion-reduce:transition-none"
      data-solid={isPastHero}
      data-menu-open={isMenuOpen}
      onBlur={(event) => {
        if (isMenuOpen && !event.currentTarget.contains(event.relatedTarget)) {
          setIsMenuOpen(false);
        }
      }}
      onKeyDown={(event) => {
        if (isMenuOpen && event.key === "Escape") {
          setIsMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      }}
    >
      <div
        className="mx-auto grid h-[var(--header-height)] w-full max-w-[100rem] grid-cols-[1fr_auto] items-center px-[clamp(1.25rem,4.75vw,5rem)] lg:grid-cols-[1fr_auto_1fr]"
        data-header-entrance
      >
        <a
          aria-label="ABS Tax Innovations home"
          className="justify-self-start rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2"
          href="#home"
          onClick={() => setIsMenuOpen(false)}
        >
          {hasLogoError ? (
            <span aria-hidden="true" className="block font-extrabold leading-tight">
              <span className="block text-2xl">ABS</span>
              <span className="block text-[0.625rem] font-bold tracking-wide">
                TAX INNOVATIONS
              </span>
            </span>
          ) : (
            <Image
              alt=""
              className="site-brand-logo h-auto w-[4.75rem] lg:w-[5.25rem]"
              height={95}
              loading="eager"
              onError={() => setHasLogoError(true)}
              sizes="(min-width: 1024px) 84px, 76px"
              src="/images/logo.png"
              width={104}
            />
          )}
        </a>

        <button
          aria-controls="site-navigation"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
          className="inline-flex size-11 cursor-pointer items-center justify-center justify-self-end rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 lg:hidden"
          onClick={() => setIsMenuOpen((wasOpen) => !wasOpen)}
          ref={menuButtonRef}
          type="button"
        >
          {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <nav
          aria-label="Main navigation"
          className={`absolute inset-x-0 top-full max-h-[calc(100svh-var(--header-height))] flex-col gap-4 overflow-y-auto bg-white px-[clamp(1.25rem,4.75vw,5rem)] py-5 text-brand-navy lg:static lg:flex lg:max-h-none lg:flex-row lg:items-center lg:overflow-visible lg:bg-transparent lg:p-0 lg:text-inherit ${isMenuOpen ? "flex" : "hidden"}`}
          id="site-navigation"
        >
          <ul className="flex flex-col gap-1 lg:flex-row lg:items-center lg:gap-7 xl:gap-10">
            {navigation.map(({ label, href }) => (
              <li key={href}>
                <a
                  aria-current={href === "#home" ? "page" : undefined}
                  className="relative inline-flex min-h-11 items-center rounded-sm text-sm font-semibold whitespace-nowrap after:absolute after:inset-x-0 after:bottom-1.5 after:h-px after:origin-left after:scale-x-0 after:bg-brand-cyan after:transition-transform hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 aria-[current=page]:after:scale-x-100 motion-reduce:after:transition-none lg:min-h-10"
                  href={href}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <a
            className={`${contactButtonClass} inline-flex self-start lg:hidden`}
            href="#contact"
            onClick={() => setIsMenuOpen(false)}
          >
            Get in Touch <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </nav>

        <a
          className={`${contactButtonClass} hidden justify-self-end lg:inline-flex`}
          href="#contact"
        >
          Get in Touch <ArrowUpRight aria-hidden="true" size={16} />
        </a>
      </div>
    </header>
  );
}
