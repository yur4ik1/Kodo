"use client";

import { useEffect } from "react";
import { isLangSwitching } from "@/lib/langSwitch";
import { prefersReducedMotion } from "@/lib/motion";

/* Page motion runtime, ported from the design file. Everything is driven by
   data attributes on server-rendered markup:
   canvas[data-stars] starfield · [data-reveal="i"] blur-up on scroll ·
   [data-count] count-up · [data-parallax] scroll drift · [data-spot] pointer
   spotlight · [data-depth] hero tilt · [data-magnetic] buttons · [data-ab…]
   studio photo entrance. The hero entrance ([data-intro]) is pure CSS. */

const EASE = "cubic-bezier(.22,.61,.36,1)";

type Star = { x: number; y: number; r: number; a: number; s: number; p: number; tint: boolean; spark: boolean };

function starfield(canvas: HTMLCanvasElement, animate: boolean) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  let w = 0;
  let h = 0;
  let list: Star[] = [];
  let raf = 0;
  let visible = true;

  const build = () => {
    const r = canvas.getBoundingClientRect();
    w = r.width;
    h = r.height;
    if (!w || !h) return;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(200, Math.round((w * h) / 7500));
    list = [];
    for (let i = 0; i < n; i++) {
      list.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 0.9 + 0.3,
        a: Math.random() * 0.5 + 0.25,
        s: Math.random() * 1.4 + 0.4,
        p: Math.random() * 6.283,
        tint: Math.random() < 0.45,
        spark: Math.random() < 0.05,
      });
    }
  };

  const draw = (t: number) => {
    ctx.clearRect(0, 0, w, h);
    for (const s of list) {
      const al = s.a * (animate ? 0.55 + 0.45 * Math.sin(t * 0.001 * s.s + s.p) : 0.85);
      const c = s.tint ? "255,178,120" : "255,244,236";
      ctx.fillStyle = `rgba(${c},${al.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, 6.283);
      ctx.fill();
      if (s.spark) {
        const L = s.r * 6;
        ctx.fillRect(s.x - L, s.y - 0.35, L * 2, 0.7);
        ctx.fillRect(s.x - 0.35, s.y - L, 0.7, L * 2);
        ctx.fillStyle = `rgba(${c},${(al * 0.22).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * 4, 0, 6.283);
        ctx.fill();
      }
    }
  };

  const loop = (t: number) => {
    draw(t);
    raf = animate && visible ? requestAnimationFrame(loop) : 0;
  };

  build();
  draw(0);
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && animate && !raf) raf = requestAnimationFrame(loop);
  });
  io.observe(canvas);
  const ro = new ResizeObserver(() => {
    build();
    draw(performance.now());
  });
  ro.observe(canvas);
  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
  };
}

/* Studio portrait: cards settle into their tilt, badges pop in, then drift. */
function studioFigure(off: (() => void)[]) {
  const front = document.querySelector<HTMLElement>('[data-ab="front"]');
  const fig = front?.closest("figure");
  if (!front || !fig) return;
  const back = fig.querySelector<HTMLElement>('[data-ab="back"]');
  const img = fig.querySelector<HTMLElement>('[data-ab="img"]');
  const floats = [...fig.querySelectorAll<HTMLElement>("[data-ab-float]")];
  const anims: Animation[] = [];
  let entered = false;

  const enter = () => {
    entered = true;
    if (back) {
      anims.push(
        back.animate(
          [
            { transform: "rotate(0deg) scale(.94)", opacity: 0 },
            { transform: "rotate(5deg) scale(1)", opacity: 1 },
          ],
          { duration: 1100, delay: 180, easing: EASE, fill: "backwards" }
        )
      );
    }
    anims.push(
      front.animate([{ transform: "rotate(0deg) translateY(24px)" }, { transform: "rotate(-2deg) translateY(0)" }], {
        duration: 1000,
        delay: 80,
        easing: EASE,
        fill: "backwards",
      })
    );
    if (img) {
      anims.push(img.animate([{ transform: "scale(1.22)" }, { transform: "scale(1.14)" }], { duration: 1600, easing: EASE, fill: "backwards" }));
    }
    floats.forEach((el, i) => {
      anims.push(
        el.animate(
          [
            { opacity: 0, scale: ".86", translate: "0 10px" },
            { opacity: 1, scale: "1", translate: "0 0" },
          ],
          { duration: 700, delay: 520 + i * 140, easing: "cubic-bezier(.34,1.4,.64,1)", fill: "backwards" }
        )
      );
      anims.push(
        el.animate([{ translate: "0 0" }, { translate: `0 ${i === 2 ? -5 : -8}px` }], {
          duration: 5200 + i * 900,
          delay: 1400 + i * 300,
          iterations: Infinity,
          direction: "alternate",
          easing: "ease-in-out",
          composite: "add",
        })
      );
    });
  };

  const io = new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting && !entered) {
        io.disconnect();
        enter();
      }
    },
    { rootMargin: "0px 0px -8% 0px" }
  );
  if (fig.getBoundingClientRect().top > window.innerHeight * 0.92) io.observe(fig);
  else enter();
  off.push(() => {
    io.disconnect();
    anims.forEach((a) => a.cancel());
  });
}

export default function Motion() {
  useEffect(() => {
    const off: (() => void)[] = [];
    const reduce = prefersReducedMotion();
    /* After a language switch the page is already on screen: no replays */
    const calm = isLangSwitching();
    document.querySelectorAll<HTMLCanvasElement>("canvas[data-stars]").forEach((c) => off.push(starfield(c, !reduce)));

    if (!reduce) {
      const vh = window.innerHeight;

      /* Blur-up reveal for everything that starts below the fold */
      const reveals = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];
      const rio = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            rio.unobserve(e.target);
            const el = e.target as HTMLElement;
            el.style.opacity = "";
            el.animate(
              [
                { opacity: 0, transform: "translateY(16px)", filter: "blur(6px)" },
                { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
              ],
              { duration: 520, delay: (Number(el.dataset.reveal) || 0) * 80, easing: EASE, fill: "backwards" }
            );
          }),
        { rootMargin: "0px 0px -8% 0px" }
      );
      reveals.forEach((el) => {
        if (el.getBoundingClientRect().top > vh * 0.92) {
          el.style.opacity = "0";
          rio.observe(el);
        }
      });

      /* Count-up numbers; the ones inside the hero wait for its entrance */
      const counters = [...document.querySelectorAll<HTMLElement>("[data-count]")];
      const setN = (el: HTMLElement, v: number | string) => {
        if (el.firstChild) el.firstChild.nodeValue = String(v);
      };
      const timers: number[] = [];
      const cio = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            cio.unobserve(e.target);
            const el = e.target as HTMLElement;
            const to = Number(el.dataset.count);
            const d = to < 10 ? 900 : 1500;
            const start = () => {
              const t0 = performance.now();
              const step = (t: number) => {
                const p = Math.max(0, Math.min(1, (t - t0) / d));
                setN(el, Math.round(to * (1 - Math.pow(1 - p, 3))));
                if (p < 1) requestAnimationFrame(step);
              };
              requestAnimationFrame(step);
            };
            if (el.closest("[data-intro]")) timers.push(window.setTimeout(start, 650));
            else start();
          }),
        { threshold: 0.5 }
      );
      if (!calm) {
        counters.forEach((el) => {
          setN(el, 0);
          cio.observe(el);
        });
      }

      /* Screenshots drift against the scroll */
      const px = [...document.querySelectorAll<HTMLElement>("[data-parallax]")];
      let raf = 0;
      const tick = () => {
        raf = 0;
        const h = window.innerHeight;
        px.forEach((el) => {
          const r = el.parentElement!.getBoundingClientRect();
          if (r.bottom < 0 || r.top > h) return;
          el.style.transform = `translate3d(0,${(((r.top + r.height / 2 - h / 2) / h) * -28).toFixed(1)}px,0)`;
        });
      };
      const onScroll = () => {
        if (!raf) raf = requestAnimationFrame(tick);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      tick();

      off.push(() => {
        rio.disconnect();
        cio.disconnect();
        timers.forEach((t) => clearTimeout(t));
        cancelAnimationFrame(raf);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        reveals.forEach((el) => (el.style.opacity = ""));
        counters.forEach((el) => setN(el, el.dataset.count ?? ""));
        px.forEach((el) => (el.style.transform = ""));
      });

      if (!calm) studioFigure(off);

      if (window.matchMedia("(pointer: fine)").matches) {
        /* Cursor spotlight on cards */
        let spotEl: HTMLElement | null = null;
        const spot = (e: PointerEvent) => {
          const el = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-spot]") : null;
          if (spotEl && spotEl !== el) {
            spotEl.style.setProperty("--mx", "-999px");
            spotEl.style.setProperty("--my", "-999px");
          }
          spotEl = el;
          if (!el) return;
          const r = el.getBoundingClientRect();
          el.style.setProperty("--mx", `${e.clientX - r.left}px`);
          el.style.setProperty("--my", `${e.clientY - r.top}px`);
        };
        document.addEventListener("pointermove", spot, { passive: true });
        off.push(() => document.removeEventListener("pointermove", spot));

        /* Hero cards tilt with the pointer, each layer by its own depth */
        const hero = document.getElementById("top");
        if (hero) {
          const layers = [...hero.querySelectorAll<HTMLElement>("[data-depth]")];
          const move = (e: PointerEvent) => {
            const r = hero.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5;
            const y = (e.clientY - r.top) / r.height - 0.5;
            layers.forEach((l) => {
              const d = Number(l.dataset.depth);
              l.style.transform = `translate3d(${(x * d * 26).toFixed(1)}px,${(y * d * 16).toFixed(1)}px,0)`;
            });
          };
          const leave = () => layers.forEach((l) => (l.style.transform = ""));
          hero.addEventListener("pointermove", move);
          hero.addEventListener("pointerleave", leave);
          off.push(() => {
            hero.removeEventListener("pointermove", move);
            hero.removeEventListener("pointerleave", leave);
            leave();
          });
        }

        /* Magnetic buttons */
        document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
          const move = (e: MouseEvent) => {
            const r = el.getBoundingClientRect();
            el.style.transform = `translate(${((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1)}px,${((e.clientY - r.top - r.height / 2) * 0.28).toFixed(1)}px)`;
          };
          const leave = () => (el.style.transform = "");
          el.addEventListener("mousemove", move);
          el.addEventListener("mouseleave", leave);
          off.push(() => {
            el.removeEventListener("mousemove", move);
            el.removeEventListener("mouseleave", leave);
            leave();
          });
        });
      }
    }

    return () => off.forEach((f) => f());
  }, []);

  return null;
}
