"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Wrap each word of an element in a masked span so it can rise into view. */
function splitWords(el: HTMLElement) {
  if (el.dataset.split) return el.querySelectorAll<HTMLElement>(".fx-w > span");
  const walk = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const frag = document.createDocumentFragment();
      (node.textContent ?? "").split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
          return;
        }
        const outer = document.createElement("span");
        outer.className = "fx-w";
        const inner = document.createElement("span");
        inner.textContent = part;
        outer.appendChild(inner);
        frag.appendChild(outer);
      });
      node.parentNode?.replaceChild(frag, node);
    } else if (node.nodeType === Node.ELEMENT_NODE && !(node as HTMLElement).classList.contains("fx-w")) {
      Array.from(node.childNodes).forEach(walk);
    }
  };
  Array.from(el.childNodes).forEach(walk);
  el.dataset.split = "1";
  return el.querySelectorAll<HTMLElement>(".fx-w > span");
}

/**
 * Site-wide motion: Lenis smooth scrolling plus scroll-driven effects declared
 * in markup with data-fx attributes. Everything is skipped for visitors who
 * ask for reduced motion.
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.classList.add("fx-ready");
    if (reduce) {
      document.documentElement.classList.add("fx-reduced");
      return;
    }

    const lenis = new Lenis({ lerp: 0.11, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // Headline words rise out of a mask.
      gsap.utils.toArray<HTMLElement>("[data-fx='lines']").forEach((el) => {
        const words = splitWords(el);
        gsap.from(words, {
          yPercent: 115,
          duration: 1.1,
          ease: "power4.out",
          stagger: 0.045,
          delay: el.dataset.delay ? Number(el.dataset.delay) : 0,
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });

      // Statement text fills in word by word as it scrolls past.
      gsap.utils.toArray<HTMLElement>("[data-fx='fill']").forEach((el) => {
        const words = splitWords(el);
        gsap.fromTo(
          words,
          { opacity: 0.16 },
          { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true } },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-fx='rise']").forEach((el) => {
        gsap.from(el, {
          y: 70,
          opacity: 0,
          duration: 1.2,
          ease: "power3.out",
          delay: el.dataset.delay ? Number(el.dataset.delay) : 0,
          scrollTrigger: { trigger: el, start: "top 90%" },
        });
      });

      // Images open from a narrow slot.
      gsap.utils.toArray<HTMLElement>("[data-fx='reveal']").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(18% 12% 18% 12%)" },
          { clipPath: "inset(-12% -12% -12% -12%)", ease: "power2.out", scrollTrigger: { trigger: el, start: "top 92%", end: "top 35%", scrub: 0.6 } },
        );
        const img = el.querySelector("img, video");
        if (img) gsap.fromTo(img, { scale: 1.3 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });

      gsap.utils.toArray<HTMLElement>("[data-fx='parallax']").forEach((el) => {
        const speed = Number(el.dataset.speed ?? 12);
        gsap.fromTo(el, { yPercent: -speed }, { yPercent: speed, ease: "none", scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true } });
      });

      // Hero: the full-screen film shrinks into a framed window as you scroll.
      gsap.utils.toArray<HTMLElement>("[data-fx='hero']").forEach((hero) => {
        const media = hero.querySelector<HTMLElement>("[data-fx-media]");
        const copy = hero.querySelector<HTMLElement>("[data-fx-copy]");
        const tl = gsap.timeline({ scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
        if (media) tl.fromTo(media, { clipPath: "inset(0% 0% 0% 0%)" }, { clipPath: "inset(10% 6% 10% 6%)", ease: "none" }, 0);
        if (copy) tl.to(copy, { yPercent: -40, opacity: 0, ease: "none" }, 0);
      });

      // Horizontal galleries pinned on wide screens.
      ScrollTrigger.matchMedia({
        "(min-width: 900px)": () => {
          gsap.utils.toArray<HTMLElement>("[data-fx='hscroll']").forEach((wrap) => {
            const track = wrap.querySelector<HTMLElement>("[data-fx-track]");
            if (!track) return;
            const dist = () => track.scrollWidth - window.innerWidth + 64;
            gsap.to(track, {
              x: () => -dist(),
              ease: "none",
              scrollTrigger: { trigger: wrap, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true },
            });
          });
        },
      });

      // Stacked cards: each card sticks, and sinks back as the next slides over it.
      ScrollTrigger.matchMedia({
        "(min-width: 900px)": () => {
          gsap.utils.toArray<HTMLElement>("[data-fx='stack']").forEach((stack) => {
            const cards = Array.from(stack.querySelectorAll<HTMLElement>("[data-fx-card]"));
            cards.slice(0, -1).forEach((card, i) => {
              gsap.to(card, {
                scale: 0.92,
                filter: "brightness(0.45)",
                ease: "none",
                scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 15%", scrub: true },
              });
            });
          });
        },
      });

      // Vertical progress lines that draw as a sequence is read.
      gsap.utils.toArray<HTMLElement>("[data-fx='draw']").forEach((el) => {
        gsap.fromTo(el, { scaleY: 0 }, { scaleY: 1, ease: "none", transformOrigin: "top", scrollTrigger: { trigger: el.parentElement ?? el, start: "top 70%", end: "bottom 60%", scrub: true } });
      });
    });

    // Cards lean toward the cursor, with their contents shifting in depth.
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const tilts = fine ? Array.from(document.querySelectorAll<HTMLElement>("[data-tilt]")) : [];
    const onMove = (e: PointerEvent) => {
      const el = e.currentTarget as HTMLElement;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--rx", `${(-y * 7).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${(x * 9).toFixed(2)}deg`);
      el.style.setProperty("--px", x.toFixed(3));
      el.style.setProperty("--py", y.toFixed(3));
    };
    const onLeave = (e: PointerEvent) => {
      const el = e.currentTarget as HTMLElement;
      ["--rx", "--ry", "--px", "--py"].forEach((k) => el.style.removeProperty(k));
    };
    tilts.forEach((el) => {
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
    });

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => {
      window.clearTimeout(refresh);
      tilts.forEach((el) => {
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
      });
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [pathname]);

  return null;
}
