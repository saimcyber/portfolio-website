import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';

const html = await readFile('dist/index.html', 'utf8');
assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, 'Exactly one H1');
assert.equal((html.match(/rel="canonical"/g) || []).length, 1, 'Exactly one canonical');
assert.match(html, /<title>Saim Zaib/);
assert.match(html, /name="description"/);
assert.match(html, /name="google-site-verification"/);
assert(!/noindex/i.test(html), 'Page must be indexable');
assert.match(html, /SecureKubeOps Pipeline/, 'Project content is in initial HTML');
for (const heading of ['Palisade', 'More work', 'Open source', 'Certifications', 'Experience'])
  assert.match(html, new RegExp(`<h2[^>]*>${heading}</h2>`), `${heading} section is prerendered`);
assert.match(html, /OCI DevOps Professional/, 'Certifications are in the initial HTML');
assert.match(html, /floci-io\/floci\/pull\/7850/, 'Open-source work is in the initial HTML');
assert(!/modulepreload[^>]+three/.test(html), 'The 3D bundle is never preloaded');
const headings = [...html.matchAll(/<h([1-6])(?:\s|>)/g)].map(match => Number(match[1]));
for (let i = 1; i < headings.length; i++) assert(headings[i] <= headings[i-1] + 1, 'No skipped heading levels');
const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]));
for (const [, href] of html.matchAll(/\shref="(#[^"]+)"/g)) assert(ids.has(href.slice(1)), `Missing anchor ${href}`);
for (const [img] of html.matchAll(/<img\b[^>]*>/g)) {
  assert.match(img, /\balt="[^"]*"/, 'Image needs explicit alt, empty for decorative placeholders');
  assert.match(img, /\bwidth="\d+"/);
  assert.match(img, /\bheight="\d+"/);
}
for (const [, path] of html.matchAll(/(?:href|src)="(\/[^"#?]+)"/g)) await access(`dist${path}`);
const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
assert.equal(schema['@graph'].find(node => node['@type'] === 'ProfilePage').mainEntity['@id'], 'https://saimzaib.tech/#person');
const sitemap = await readFile('dist/sitemap.xml', 'utf8');
const blogPages = ['blog/index.html', 'blog/calls-on-data-off-ajk-mobile-data-shutdown/index.html'];
const pageUrls = ['https://saimzaib.tech/', 'https://saimzaib.tech/blog', 'https://saimzaib.tech/blog/calls-on-data-off-ajk-mobile-data-shutdown'];
assert.equal((sitemap.match(/<url>/g) || []).length, pageUrls.length, 'Sitemap lists every indexable page');
for (const url of pageUrls) assert(sitemap.includes(`<loc>${url}</loc>`), `Sitemap includes ${url}`);
for (const page of blogPages) {
  const doc = await readFile(`dist/${page}`, 'utf8');
  assert.equal((doc.match(/<h1(?:\s|>)/g) || []).length, 1, `${page}: exactly one H1`);
  assert.equal((doc.match(/rel="canonical"/g) || []).length, 1, `${page}: exactly one canonical`);
  assert.match(doc, /<title>[^<]+Saim Zaib[^<]*<\/title>/, `${page}: title`);
  assert.match(doc, /name="description"/, `${page}: description`);
  assert.match(doc, /property="og:image"/, `${page}: og:image`);
  assert(!/noindex/i.test(doc), `${page}: indexable`);
  const heads = [...doc.matchAll(/<h([1-6])(?:\s|>)/g)].map(match => Number(match[1]));
  for (let i = 1; i < heads.length; i++) assert(heads[i] <= heads[i-1] + 1, `${page}: no skipped heading levels`);
  const pageIds = new Set([...doc.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]));
  for (const [, href] of doc.matchAll(/\shref="(#[^"]+)"/g)) assert(pageIds.has(href.slice(1)), `${page}: missing anchor ${href}`);
  for (const [img] of doc.matchAll(/<img\b[^>]*>/g)) {
    assert.match(img, /\balt="[^"]*"/, `${page}: image alt`);
    assert.match(img, /\bwidth="\d+"/);
    assert.match(img, /\bheight="\d+"/);
  }
  for (const [, path] of doc.matchAll(/(?:href|src)="(\/[^"#?]+)"/g)) {
    if (path === '/' || path === '/blog' || path.startsWith('/blog/')) continue;
    await access(`dist${path}`);
  }
  const ld = JSON.parse(doc.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert(ld['@graph'].some(node => ['Blog', 'BlogPosting'].includes(node['@type'])), `${page}: Blog schema`);
}
await access('dist/blog/feed.xml');
assert.match(await readFile('dist/robots.txt', 'utf8'), /Sitemap: https:\/\/saimzaib.tech\/sitemap.xml/);
console.log('SEO checks passed: prerender, metadata, schema, heading order, anchors, local assets, image attributes, blog pages, sitemap, feed and robots.');
