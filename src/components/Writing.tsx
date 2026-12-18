import { latestPost } from "../data/content";

const Writing = () => (
  <section className="writing" id="writing" aria-labelledby="writing-heading">
    <h2 id="writing-heading" data-reveal>Writing</h2>
    <a className="post-teaser" href={latestPost.href} data-reveal>
      <img src={latestPost.image} width={1200} height={630} loading="lazy" decoding="async"
        alt="" />
      <div>
        <h3>{latestPost.title}</h3>
        <p>{latestPost.summary}</p>
        <p className="post-teaser-meta">
          <time dateTime={latestPost.iso}>{latestPost.date}</time> · {latestPost.readTime}
        </p>
        <span className="text-link">Read the post</span>
      </div>
    </a>
    <a className="text-link writing-all" href="/blog">All posts</a>
  </section>
);

export default Writing;
