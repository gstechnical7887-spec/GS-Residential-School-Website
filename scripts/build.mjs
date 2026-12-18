import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { legacyDocuments, legacyRoutes, school } from '../src/content.mjs';
import { components, escape } from '../src/components.mjs';
import { pages } from '../src/pages.mjs';
import admissionsDashboard from '../src/pages/admissions-dashboard.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const output = join(root, 'dist');

function publicUrl(value, name) {
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.username || url.password) throw new Error(name + ' must be an HTTPS URL.');
  return url;
}

const siteUrl = publicUrl(process.env.SITE_URL || school.siteUrl, 'SITE_URL');
if (!siteUrl.pathname.endsWith('/')) siteUrl.pathname += '/';
const transferPortal = process.env.TRANSFER_CERTIFICATE_URL
  ? publicUrl(process.env.TRANSFER_CERTIFICATE_URL, 'TRANSFER_CERTIFICATE_URL').href
  : '';
if (transferPortal && new URL(transferPortal).origin === siteUrl.origin &&
    new URL(transferPortal).pathname.replace(/\/+$/, '') === new URL('tc/', siteUrl).pathname.replace(/\/+$/, '')) {
  throw new Error('TRANSFER_CERTIFICATE_URL must point to the existing provider or archived lookup instead of this site’s transfer certificate page.');
}

const enquiryMode = process.env.ENQUIRY_MODE || (process.env.NETLIFY === 'true' ? 'netlify' : 'email');
const options = {
  netlify: enquiryMode === 'netlify',
  backend: enquiryMode === 'backend',
  transferPortal,
};
const activePages = options.backend ? { ...pages, 'admissions/staff/': admissionsDashboard } : pages;
const files = (route) => route.endsWith('.html') ? route : route + 'index.html';
const baseFor = (route) => '../'.repeat(route.split('/').filter(Boolean).length - Number(route.endsWith('.html')));
const canonical = (route) => new URL(route, siteUrl).href;

async function write(path, content) {
  const file = join(output, path);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, content);
}

await mkdir(output, { recursive: true });
if (!options.backend) await rm(join(output, 'admissions', 'staff', 'index.html'), { force: true });
const outputAssets = join(output, 'assets');
await rm(outputAssets, { recursive: true, force: true });
await cp(join(root, 'assets'), outputAssets, { recursive: true });

for (const [route, page] of Object.entries(activePages)) {
  const base = route === '404.html' ? siteUrl.pathname : baseFor(route);
  const ui = components(base, route);
  const canonicalUrl = escape(canonical(route));
  const title = escape(route ? page.title + ' | ' + school.name : page.title);
  const description = escape(page.description);
  const structuredData = route ? '' : '<script type="application/ld+json">' + JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'School',
    name: school.name,
    url: canonical(''),
    logo: canonical('assets/photos/school-crest.jpg'),
    email: school.email,
    telephone: school.phones.map(({ label }) => label),
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Malwar Road, near Toll Plaza',
      addressLocality: 'Sasaram',
      addressRegion: 'Bihar',
      postalCode: '821113',
      addressCountry: 'IN',
    },
  }) + '</script>';

  await write(files(route), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="script-src 'self'">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="#102339">
${page.noIndex ? '<meta name="robots" content="noindex">' : '<link rel="canonical" href="' + canonicalUrl + '">'}
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${canonicalUrl}">
<meta property="og:image" content="${escape(canonical('assets/photos/parade.jpg'))}">
<link rel="icon" href="${base}assets/photos/school-crest.jpg" type="image/jpeg">
<link rel="stylesheet" href="${base}assets/site.css">
<script src="${base}assets/site.js" defer></script>
${structuredData}
</head>
<body>
${ui.header()}
<main id="main">${page.render(ui, options)}</main>
${ui.footer()}
</body>
</html>
`);
}

for (const [route, target] of Object.entries(legacyRoutes)) {
  const destination = escape(baseFor(route) + target);
  await write(files(route), `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>Page moved | ${school.name}</title>
<meta http-equiv="refresh" content="0;url=${destination}">
<link rel="canonical" href="${escape(canonical(target.split('#')[0]))}">
</head><body><main><h1>This page has moved</h1><p><a href="${destination}">Continue to the new page</a></p></main></body></html>
`);
}
const redirects = [
  ...Object.entries(legacyRoutes),
  ...Object.entries(legacyDocuments).map(([oldPath, file]) => ['wp-content/uploads/' + oldPath, 'assets/documents/' + file]),
];
await write('_redirects', redirects.map(([route, target]) => '/' + route + ' /' + target + ' 301!').join('\n') + '\n');
await write('robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + canonical('sitemap.xml') + '\n');
await write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
  Object.entries(activePages).filter(([, page]) => !page.noIndex).map(([route]) => '\n  <url><loc>' +
  escape(canonical(route)) + '</loc></url>').join('') + '\n</urlset>\n');
console.log('Built ' + Object.keys(activePages).length + ' pages and ' + Object.keys(legacyRoutes).length + ' legacy routes.');
