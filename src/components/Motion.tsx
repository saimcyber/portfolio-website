import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Animation enhances the rendered HTML; content has no loading or visibility gate. */
const Motion = () => {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    let resizeFrame = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    const root = document.querySelector(".main-body");
    if (root) observer.observe(root);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(".nav-progress", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: true } });
      gsap.from("[data-intro]", { y: Math.min(24, window.innerHeight * .025), opacity: 0.2, duration: 0.9, stagger: 0.08, ease: "power3.out", clearProps: "all" });
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          y: 28, opacity: 0.2, duration: 0.8, ease: "power3.out", clearProps: "all",
          scrollTrigger: { trigger: element, start: "top 92%", once: true },
        });
      });
      const refresh = () => ScrollTrigger.refresh();
      document.fonts.ready.then(refresh);
      window.addEventListener("load", refresh, { once: true });
      return () => window.removeEventListener("load", refresh);
    });
    return () => { cancelAnimationFrame(resizeFrame); observer.disconnect(); media.revert(); };
  }, []);
  return null;
};
export default Motion;
