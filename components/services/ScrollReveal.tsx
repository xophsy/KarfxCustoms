"use client";

import { ReactNode, RefObject, useEffect, useRef, useState } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

/**
 * True once the element is `margin` inside the screen (then it stays true). Pair it with the .scroll-reveal class in
 * globals.css and data-shown={shown || undefined}: a fade-up in plain CSS, so pages don't load framer-motion
 * (36 KB compressed) just for this. Users who prefer reduced motion see the element at once (WCAG 2.3.3).
 */
export function useScrollReveal<T extends Element>(margin: string): [RefObject<T>, boolean] {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (!("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: margin },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [margin]);

  return [ref, shown];
}

/** Reusable scroll-triggered fade-up reveal: 22 px up and in over 0.6 s once the block is 60 px inside the screen. */
export default function ScrollReveal({ children, delay = 0, className }: Props) {
  const [ref, shown] = useScrollReveal<HTMLDivElement>("-60px");

  return (
    <div
      ref={ref}
      data-shown={shown || undefined}
      className={className ? `scroll-reveal ${className}` : "scroll-reveal"}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  );
}
