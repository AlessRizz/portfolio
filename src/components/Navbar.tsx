"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";

const DESKTOP_MEDIA_QUERY = "(min-width: 768px)";

function subscribeDesktopMedia(callback: () => void) {
  const mq = window.matchMedia(DESKTOP_MEDIA_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getIsDesktopSnapshot() {
  return window.matchMedia(DESKTOP_MEDIA_QUERY).matches;
}

function getIsDesktopServerSnapshot() {
  return false;
}

function hideMenuPopover(menu: HTMLUListElement | null) {
  if (!menu || typeof menu.hidePopover !== "function") return;
  try {
    if (menu.matches(":popover-open")) {
      menu.hidePopover();
    }
  } catch {
    // ignore if not in popover state
  }
}

const navLinks = [
  { href: "/", sectionId: "hero", label: "Home" },
  { href: "#about", sectionId: "about", label: "Chi Sono" },
  { href: "#skills", sectionId: "skills", label: "Competenze" },
  { href: "#projects", sectionId: "projects", label: "Progetti" },
  { href: "#contact", sectionId: "contact", label: "Contatti" },
];

function getColorSchemeMeta(): HTMLMetaElement | null {
  return document.querySelector('meta[name="color-scheme"]');
}

function getSystemScheme(): "light" | "dark" {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getRenderedScheme(): "light" | "dark" {
  const content = getColorSchemeMeta()?.content;
  if (content === "light" || content === "dark") {
    return content;
  }
  return getSystemScheme();
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const isDesktop = useSyncExternalStore(
    subscribeDesktopMedia,
    getIsDesktopSnapshot,
    getIsDesktopServerSnapshot
  );
  const menuRef = useRef<HTMLUListElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const effectiveIsOpen = !isDesktop && isOpen;

  // Re-apply stored color scheme after React dev Strict Mode remounts <head>
  useLayoutEffect(() => {
    try {
      const stored = localStorage.getItem("color-scheme") || localStorage.getItem("theme");
      const meta = getColorSchemeMeta();
      if (meta && (stored === "light" || stored === "dark")) {
        meta.content = stored;
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  // Synchronize the native popover attribute outside SSR/JSX so desktop never inherits UA popover hiding
  useLayoutEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;

    if (isDesktop) {
      hideMenuPopover(menu);
      menu.removeAttribute("popover");
    } else {
      menu.setAttribute("popover", "auto");
    }
  }, [isDesktop]);

  const toggleTheme = () => {
    const meta = getColorSchemeMeta();
    if (!meta) return;

    const system = getSystemScheme();
    const rendered = getRenderedScheme();
    const target: "light" | "dark" = rendered === "dark" ? "light" : "dark";

    if (target !== system) {
      meta.content = target;
      try {
        localStorage.setItem("color-scheme", target);
        localStorage.removeItem("theme");
      } catch {
        // ignore storage errors
      }
    } else {
      meta.content = "light dark";
      try {
        localStorage.removeItem("color-scheme");
        localStorage.removeItem("theme");
      } catch {
        // ignore storage errors
      }
    }
  };

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== "color-scheme" && event.key !== "theme") return;
      const meta = getColorSchemeMeta();
      if (!meta) return;

      const value = event.newValue;
      meta.content = value === "light" || value === "dark" ? value : "light dark";
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_MEDIA_QUERY);

    const handleChange = (event: MediaQueryListEvent) => {
      if (!event.matches) return;
      hideMenuPopover(menuRef.current);
      setIsOpen(false);
    };

    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.sectionId);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const lastSectionId = elements[elements.length - 1].id;
    let rafId: number | null = null;

    const updateActiveSection = () => {
      rafId = null;
      const isAtBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;

      if (isAtBottom) {
        setActiveSection(lastSectionId);
        return;
      }

      const triggerY = Math.max(120, window.innerHeight * 0.35);
      let current = elements[0].id;

      for (const el of elements) {
        if (el.getBoundingClientRect().top <= triggerY) {
          current = el.id;
        } else {
          break;
        }
      }

      setActiveSection(current);
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    const observer = new IntersectionObserver(scheduleUpdate, {
      threshold: 0,
    });

    elements.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    updateActiveSection();

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  useEffect(() => {
    if (!effectiveIsOpen || Object.hasOwn(HTMLElement.prototype, "popover")) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        hamburgerRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (menuRef.current?.contains(target) || hamburgerRef.current?.contains(target)) {
        return;
      }
      setIsOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [effectiveIsOpen]);

  const closeMenu = () => {
    hideMenuPopover(menuRef.current);
    setIsOpen(false);
  };

  const handleHomeClick = () => {
    closeMenu();
    window.scrollTo({ top: 0 });
  };

  const handleHamburgerClick = () => {
    // Native popoverTarget handles toggle when supported; fallback only for older browsers
    if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
      setIsOpen((prev) => !prev);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-card-border">
      <nav
        className="mx-auto max-w-6xl flex items-center justify-between px-6 py-4"
        aria-label="Navigazione principale"
      >
        <Link
          href="/"
          scroll={false}
          onClick={handleHomeClick}
          aria-label="Alessandro Rizzioli - Torna all'inizio"
          className="text-xl font-bold tracking-tight text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded"
        >
          AR<span className="text-accent">.</span>
        </Link>

        <div className="flex items-center gap-3 md:gap-8">
          <ul
            ref={menuRef}
            id="mobile-menu"
            data-open={effectiveIsOpen || undefined}
            onToggle={(event) => {
              const nativeEvent = event.nativeEvent as ToggleEvent;
              setIsOpen(nativeEvent.newState === "open");
            }}
            className="hidden max-md:[&:popover-open]:flex max-md:data-[open=true]:flex md:flex m-0 max-md:fixed max-md:not-supports-[top:anchor(bottom)]:top-18 max-md:supports-[top:anchor(bottom)]:top-[calc(anchor(--menu-button_bottom)+0.5rem)] max-md:inset-e-4 max-md:inset-s-auto max-md:w-[min(80dvw,18rem)] max-md:max-h-[calc(100dvh-5.5rem)] max-md:overflow-auto max-md:flex-col max-md:items-stretch max-md:gap-1 max-md:rounded-2xl max-md:border max-md:border-card-border max-md:bg-background/95 max-md:text-foreground max-md:backdrop-blur-md max-md:p-3 max-md:shadow-2xl md:static md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0 md:shadow-none md:overflow-visible"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.sectionId;
              const baseClass =
                "block rounded px-3 py-2 md:px-1 md:py-1 text-base md:text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
              const stateClass = isActive
                ? "text-foreground underline decoration-accent decoration-2 underline-offset-8"
                : "text-muted hover:text-foreground";

              return (
                <li key={link.href}>
                  {link.href === "/" ? (
                    <Link
                      href="/"
                      scroll={false}
                      aria-current={isActive ? "page" : undefined}
                      onClick={handleHomeClick}
                      className={`${baseClass} ${stateClass}`}
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      aria-current={isActive ? "location" : undefined}
                      onClick={closeMenu}
                      className={`${baseClass} ${stateClass}`}
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            onClick={toggleTheme}
            className="flex items-center justify-center w-9 h-9 rounded-lg border border-card-border bg-card-bg text-muted hover:text-foreground hover:border-accent transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
          >
            <span className="inline-flex dark:hidden items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
                aria-hidden="true"
              >
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
              <span className="sr-only">Attiva tema scuro</span>
            </span>
            <span className="hidden dark:inline-flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2" />
                <path d="M12 20v2" />
                <path d="m4.93 4.93 1.41 1.41" />
                <path d="m17.66 17.66 1.41 1.41" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="m6.34 17.66-1.41 1.41" />
                <path d="m19.07 4.93-1.41 1.41" />
              </svg>
              <span className="sr-only">Attiva tema chiaro</span>
            </span>
          </button>

          {/* Mobile hamburger */}
          <button
            ref={hamburgerRef}
            type="button"
            popoverTarget="mobile-menu"
            popoverTargetAction="toggle"
            onClick={handleHamburgerClick}
            className="md:hidden max-md:[anchor-name:--menu-button] flex flex-col justify-center items-center gap-1.5 min-w-10 min-h-10 p-2 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            aria-label={effectiveIsOpen ? "Chiudi menu di navigazione" : "Apri menu di navigazione"}
            aria-expanded={effectiveIsOpen}
            aria-controls="mobile-menu"
          >
            <span
              aria-hidden="true"
              className={`block h-0.5 w-6 bg-foreground transition-transform motion-reduce:transition-none ${effectiveIsOpen ? "rotate-45 translate-y-2" : ""}`}
            />
            <span
              aria-hidden="true"
              className={`block h-0.5 w-6 bg-foreground transition-opacity motion-reduce:transition-none ${effectiveIsOpen ? "opacity-0" : ""}`}
            />
            <span
              aria-hidden="true"
              className={`block h-0.5 w-6 bg-foreground transition-transform motion-reduce:transition-none ${effectiveIsOpen ? "-rotate-45 -translate-y-2" : ""}`}
            />
          </button>
        </div>
      </nav>
    </header>
  );
}
