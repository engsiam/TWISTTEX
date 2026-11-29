import { getLenis } from "./smoothScroll";

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function scrollToSection(id: string): void {
  const el = document.getElementById(id);
  if (!el) {
    // Fallback for views that render without the home page sections
    // (e.g. the not-found route): return the visitor to the home page and
    // let the browser scroll to the section via the hash.
    if (typeof window !== "undefined") {
      window.location.href = `/#${id}`;
    }
    return;
  }

  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(el, { duration: 1.4 });
    return;
  }

  el.scrollIntoView({ behavior: "smooth" });
}
