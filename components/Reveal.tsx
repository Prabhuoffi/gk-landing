"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

// `delay` is the item's position in a group; each step waits a little longer so cards ripple in.
export default function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window)) return;
    node.classList.add("reveal-ready");
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
    observer.observe(node);
    return () => {
      observer.disconnect();
      node.classList.remove("reveal-ready");
    };
  }, []);

  return <div ref={ref} className={`reveal${visible ? " is-visible" : ""} ${className}`.trim()} style={delay ? { "--reveal-delay": `${delay * 80}ms` } as CSSProperties : undefined}>{children}</div>;
}
