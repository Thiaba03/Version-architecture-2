import { useEffect } from "react";

export function useScrollReveal(containerRef, selector, revealClass) {
  useEffect(() => {
    if (typeof IntersectionObserver !== "function" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add(revealClass);
        observer.unobserve(entry.target);
      }
    }, { threshold: .12 });
    containerRef.current?.querySelectorAll(selector).forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, [containerRef, selector, revealClass]);
}
