import { personal } from "../data/content";
import "./styles/Contact.css";

const Contact = () => (
  <section className="contact" id="contact" aria-labelledby="contact-heading">
    <h2 id="contact-heading" data-reveal>Hiring for DevOps, cloud or security?</h2>
    <p className="contact-lede" data-reveal>
      Email is the fastest way to reach me.
    </p>
    <p className="contact-actions" data-reveal>
      <a className="button" href={`mailto:${personal.email}`}>Email me</a>
      <a className="text-link" href={personal.linkedin} target="_blank" rel="noopener">LinkedIn</a>
      <a className="text-link" href={personal.github} target="_blank" rel="noopener">GitHub</a>
      <a className="text-link" href={personal.resume} target="_blank" rel="noopener">Resume (PDF)</a>
    </p>
    <ul className="contact-details" data-reveal>
      <li><span>Email</span><a href={`mailto:${personal.email}`}>{personal.email}</a></li>
      <li><span>Phone</span><a href={`tel:${personal.phoneHref}`}>{personal.phone}</a></li>
      <li><span>Based in</span>{personal.location}</li>
    </ul>
    <footer className="site-foot">
      <p>© {new Date().getFullYear()} {personal.fullName}. Designed and built by me. Type <kbd>~</kbd> for a shell.</p>
      <p><a href="/blog">Blog</a> · <a href="/blog/feed.xml">RSS</a></p>
    </footer>
  </section>
);

export default Contact;
