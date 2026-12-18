import { useEffect, useState } from "react";
import { personal } from "../data/content";
import "./styles/Navbar.css";

/** Section links. The blog pages repeat this list in static HTML. */
const LINKS: [string, string][] = [
  ["work", "Work"],
  ["open-source", "Open source"],
  ["certifications", "Certifications"],
  ["career", "Experience"],
  ["contact", "Contact"],
];

const Navbar = () => {
  const [active, setActive] = useState("landingDiv");
  useEffect(() => {
    let frame = 0;
    const update = () => {
      const ids = ["landingDiv", ...LINKS.map(([id]) => id)];
      let current = ids[0];
      ids.forEach((id) => { if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < window.innerHeight * .4) current = id; });
      setActive(current);
    };
    const scroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update); };
    window.addEventListener("scroll", scroll, { passive: true });
    update();
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", scroll); };
  }, []);
  useEffect(() => {
    const reducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const navigate = (hash: string, animate: boolean, focus = false) => {
      const target = document.getElementById(hash.slice(1) || "landingDiv");
      if (!target) return;
      const header = document.querySelector<HTMLElement>(".header");
      const offset = hash && hash !== "#landingDiv" ? (header ? header.getBoundingClientRect().bottom + 16 : 90) : 0;
      const destination = () => Math.min(target.getBoundingClientRect().top + window.scrollY - offset, document.documentElement.scrollHeight - window.innerHeight);
      const smooth = animate && !reducedMotion;
      window.scrollTo({ top: destination(), behavior: smooth ? "smooth" : "instant" });
      // Sections above the target (the footprint) can grow while the page scrolls past them;
      // settle on the target's final position once the scroll ends.
      if (smooth) {
        let settled = false;
        const settle = () => {
          if (settled) return;
          settled = true;
          window.removeEventListener("scrollend", settle);
          if (Math.abs(window.scrollY - destination()) > 4) window.scrollTo({ top: destination(), behavior: "instant" });
        };
        window.addEventListener("scrollend", settle);
        window.setTimeout(settle, 1500);
      }
      if (focus) {
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
    };
    const previousRestoration = history.scrollRestoration;
    history.scrollRestoration = "manual";
    const onHistory = () => navigate(window.location.hash, false);
    const initialFrame = requestAnimationFrame(onHistory);
    const onLinkClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest<HTMLAnchorElement>('a[href]');
      if (!link || link.target || link.hasAttribute("download")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname) return;
      if (!url.hash && !link.hasAttribute("data-home")) return;
      const target = document.getElementById(url.hash.slice(1) || "landingDiv");
      if (!target) return;
      e.preventDefault();
      const destination = url.hash === "#landingDiv" ? url.pathname : url.pathname + url.hash;
      if (destination !== window.location.pathname + window.location.hash) history.pushState(null, "", destination);
      navigate(url.hash, true, true);
    };
    document.addEventListener("click", onLinkClick);
    window.addEventListener("load", onHistory, { once: true });
    window.addEventListener("popstate", onHistory);
    window.addEventListener("hashchange", onHistory);

    return () => {
      cancelAnimationFrame(initialFrame);
      history.scrollRestoration = previousRestoration;
      window.removeEventListener("load", onHistory);
      document.removeEventListener("click", onLinkClick);
      window.removeEventListener("popstate", onHistory);
      window.removeEventListener("hashchange", onHistory);
    };
  }, []);
  return (
    <>
      <nav className="header" aria-label="Main navigation">
        <a href="/" data-home className="navbar-title">{personal.fullName}</a>
        <ul>
          {LINKS.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={active === id ? "location" : undefined}>{label}</a>
            </li>
          ))}
          <li><a href="/blog">Blog</a></li>
        </ul>
        <a href={personal.resume} className="navbar-connect" target="_blank" rel="noopener">Resume</a>
      </nav>
      <div className="nav-progress" aria-hidden="true" />
    </>
  );
};

export default Navbar;
