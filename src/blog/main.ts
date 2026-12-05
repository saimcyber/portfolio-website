// Entry for the static blog pages (blog/index.html and each post).
// It only pulls in the site's fonts and styles and drives the reading-progress
// bar, so the pages stay fully readable without JavaScript.
import "../index.css";
import "../components/styles/style.css";
import "../components/styles/Navbar.css";
import "./blog.css";

const bar = document.querySelector<HTMLElement>(".nav-progress");
const article = document.querySelector<HTMLElement>(".post");

if (bar && article) {
  let frame = 0;
  const update = () => {
    const start = article.offsetTop;
    const end = start + article.offsetHeight - window.innerHeight;
    const progress = end > start ? (window.scrollY - start) / (end - start) : 1;
    bar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
  };
  const onScroll = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(update);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
}
