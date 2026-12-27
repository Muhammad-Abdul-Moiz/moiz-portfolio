"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/* Reveal on scroll, timeline focus and the robot eyes, as in the single file version. */
export default function Reveal() {
  const pathname = usePathname();
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".rv").forEach((el) => io.observe(el));

    const items = Array.from(document.querySelectorAll("#timeline .tl li"));
    let io2: IntersectionObserver | undefined;
    if (items.length && "IntersectionObserver" in window) {
      io2 = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              items.forEach((item) => item.classList.toggle("is-current", item === entry.target));
            }
          });
        },
        { rootMargin: "-42% 0px -42% 0px", threshold: 0 }
      );
      items.forEach((item) => io2?.observe(item));
    }

    const onPointerMove = (event: PointerEvent) => {
      document.querySelectorAll(".eye").forEach((eye) => {
        const rect = eye.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const angle = Math.atan2(event.clientY - cy, event.clientX - cx);
        const pupil = eye.querySelector(".pupil");
        pupil?.setAttribute(
          "transform",
          "translate(" + (Math.cos(angle) * 4).toFixed(1) + " " + (Math.sin(angle) * 4).toFixed(1) + ")"
        );
      });
    };
    document.addEventListener("pointermove", onPointerMove);
    return () => {
      io.disconnect();
      io2?.disconnect();
      document.removeEventListener("pointermove", onPointerMove);
    };
  }, [pathname]);
  return null;
}
