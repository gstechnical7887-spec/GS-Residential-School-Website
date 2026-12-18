import { documents, gallery, navigation, photos, school } from './content.mjs';

const paths = {
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  external: '<path d="M7 17 17 7M7 7h10v10"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  pin: '<path d="M20 10c0 5-8 10-8 10s-8-5-8-10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  phone: '<path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2c-3-1-6-4-7-7l2-2-2-5Z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  book: '<path d="M12 7c-3-2-6-2-9-1v12c3-1 6-1 9 1 3-2 6-2 9-1V6c-3-1-6-1-9 1Zm0 0v12"/>',
  grad: '<path d="m2 9 10-5 10 5-10 5-10-5Zm4 2v5c3 3 9 3 12 0v-5m4-2v7"/>',
  home: '<path d="m3 11 9-8 9 8m-2-2v12H5V9m4 12v-7h6v7"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4m8-4v4M3 10h18m-13 5h2m4 0h2"/>',
  clipboard: '<path d="M9 5H5v16h14V5h-4M9 3h6v4H9zm-1 9h8m-8 4h6"/>',
  file: '<path d="M6 3h8l4 4v14H6zm8 0v5h4M9 12h6m-6 4h6"/>',
  download: '<path d="M12 3v12m-4-4 4 4 4-4M4 16v5h16v-5"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5L16 8Z"/>',
  spark: '<path d="M12 2v20M2 12h20M5 5l14 14M19 5 5 19"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0Zm0 2H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4m-4 1v7m-4 0h8"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  play: '<path d="m8 5 12 7-12 7V5Z"/>',
  search: '<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/>',
  expand: '<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
};

export const icon = (name) => '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">' + paths[name] + '</svg>';
export const escape = (value) => String(value).replace(/[&"<>']/g, (character) => ({ '&': '&amp;', '"': '&quot;', '<': '&lt;', '>': '&gt;', "'": '&#39;' }[character]));

export function components(base, route) {
  const url = (path = '') => base + path || './';
  const link = (label, path, style = 'text-link', symbol = 'arrow') =>
    '<a class="' + style + '" href="' + escape(/^(https?:|mailto:|tel:|#)/.test(path) ? path : url(path)) + '">' + label + (symbol ? icon(symbol) : '') + '</a>';
  const photo = (key, attributes = '') => {
    const [file, alt] = photos[key];
    return '<img src="' + url('assets/photos/' + file) + '" alt="' + escape(alt) + '" ' + attributes + '>';
  };
  const documentLink = (label, file) =>
    '<a class="document-link" href="' + url('assets/documents/' + file) + '" download>' +
    '<span class="document-icon">' + icon('file') + '</span><span>' + escape(label) +
    '<small>PDF document</small></span>' + icon('download') + '</a>';
  const documentGroup = (entries) => '<div class="document-grid">' + entries.map(([label, file]) => documentLink(label, file)).join('') + '</div>';
  const brand = () => '<a class="brand" href="' + url() + '"><img src="' + url('assets/photos/school-crest.jpg') + '" alt="" width="66" height="66"><span><strong>G.S. Residential School</strong><small>SASARAM • BIHAR</small></span></a>';
  const brief = (eyebrow, heading, description = '') =>
    '<div class="section-intro"><p class="eyebrow">' + eyebrow + '</p><h2>' + heading + '</h2>' + (description ? '<p>' + description + '</p>' : '') + '</div>';
  const masthead = (kicker, heading, description, imageKey, actions = '') =>
    '<section class="masthead' + (imageKey ? ' has-image' : '') + '"><div class="shell masthead-layout">' +
    '<div class="masthead-copy"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="' + url() + '">Home</a>' + icon('chevron') +
    '<span aria-current="page">' + kicker + '</span></nav><h1>' + heading + '</h1><p>' + description + '</p>' +
    (actions ? '<div class="button-row masthead-actions">' + actions + '</div>' : '') + '</div>' +
    (imageKey ? photo(imageKey, 'class="masthead-photo" fetchpriority="high"') : '') + '</div></section>';
  const accordion = (items) => '<div class="accordion">' + items.map(([title, body, id]) =>
    '<details' + (id ? ' id="' + id + '"' : '') + '><summary>' + title + '</summary><div class="detail-copy">' + body + '</div></details>').join('') + '</div>';
  const galleryGrid = (entries = gallery) => '<div class="gallery-grid">' + entries.map(([key, label, category]) =>
    '<figure class="gallery-item" data-category="' + escape(category) + '"><a class="gallery-photo" href="' +
    url('assets/photos/' + photos[key][0]) + '" data-photo data-caption="' + escape(label) + '">' +
    photo(key, 'loading="lazy" decoding="async"') + '<span class="expand-icon">' + icon('expand') + '</span></a><figcaption><span>' + escape(category) +
    '</span><strong>' + escape(label) + '</strong></figcaption></figure>').join('') + '</div>';
  const visit = () => '<section class="visit"><div class="shell visit-inner"><div><p class="eyebrow">ADMISSIONS & CAMPUS VISITS</p>' +
    '<h2>Come see G.S. for yourself.</h2><p>Talk to the admissions office about joining the school or arranging a campus visit.</p></div><div class="button-row">' +
    link('Enquire about admission', 'admissions/#enquiry', 'button button-gold') + link('Get directions', school.maps, 'button button-outline', 'external') + '</div></div></section>';
  const nav = (links) => links.map(([label, path]) => '<a href="' + url(path) + '"' +
    (route === path ? ' aria-current="page"' : '') + '>' + label + '</a>').join('');
  const socialRail = () => '<nav class="social-rail" aria-label="School social media">' +
    school.socialLinks.map(([label, href]) => {
      const platform = label.toLowerCase();
      return '<a class="social-rail-link social-rail-' + platform + '" href="' + escape(href) +
        '" aria-label="' + escape(label) + '" title="' + escape(label) + '"><img src="' +
        url('assets/icons/' + platform + '.svg') + '" alt="" width="22" height="22"></a>';
    }).join('') + '</nav>';
  const header = () => '<a class="skip" href="#main">Skip to content</a><div class="utility"><div class="shell utility-inner">' +
    '<a href="' + school.maps + '">' + icon('pin') + 'Malwar Road, Sasaram, Bihar</a><div class="utility-links">' +
    '<a href="' + school.phones[0].href + '">' + icon('phone') + school.phones[0].label + '</a>' +
    '<a class="utility-extra" href="' + url('notices/') + '">School Notices</a><a class="utility-extra" href="' + url('downloads/') + '">Downloads</a><a href="' + url('mandatory-public-disclosure/') + '">Mandatory Public Disclosure</a></div></div></div>' +
    '<header class="site-header"><div class="shell header-inner">' + brand() +
    '<button class="menu-toggle" type="button" aria-controls="site-navigation" aria-expanded="false">' + icon('menu') + '<span>Menu</span></button>' +
    '<nav class="navigation" aria-label="Main navigation" id="site-navigation">' + nav(navigation) +
    link('Enquire Now', 'admissions/#enquiry', 'button button-blue mobile-enquire', 'external') + '</nav>' +
    link('Enquire Now', 'admissions/#enquiry', 'button button-blue desktop-enquire', 'external') + '</div></header>';
  const footer = () => '<footer class="footer"><div class="shell"><div class="footer-grid"><div class="footer-brand">' + brand() +
    '<p>Day-cum-residential, co-educational school in Sasaram, Rohtas.</p>' +
    '<nav class="footer-social" aria-label="School social media">' +
    school.socialLinks.map(([label, href]) => link(label, href, 'footer-social-link', 'external')).join('') + '</nav></div>' +
    '<div><h2>Explore</h2>' + nav(navigation.slice(1, -1)) + '</div><div><h2>Parent resources</h2>' +
    nav([['Downloads', 'downloads/'], ['Transfer Certificate', 'tc/'], ['Mandatory Public Disclosure', 'mandatory-public-disclosure/'], ['Admission form', 'assets/documents/' + documents.admissions[0][1]]]) + '</div>' +
    '<div><h2>Contact</h2><address>' + school.address + '</address>' +
    school.phones.map(({ label, href }) => '<a href="' + href + '">' + label + '</a>').join('') +
    '<a href="mailto:' + school.email + '">' + school.email + '</a>' + link('Directions', school.maps, 'footer-directions', 'external') + '</div></div>' +
    '<div class="footer-bottom"><p>© ' + new Date().getUTCFullYear() + ' ' + school.name + '</p><a href="' + url('privacy/') + '">Privacy</a></div></div></footer>';
  const lightbox = () => '<dialog class="lightbox" aria-label="Photo viewer"><div class="lightbox-inner"><button type="button" data-close aria-label="Close viewer">' + icon('close') +
    '</button><img alt=""><div class="lightbox-controls"><button type="button" data-previous aria-label="Previous photo">' + icon('arrow') +
    '</button><p aria-live="polite"></p><button type="button" data-next aria-label="Next photo">' + icon('arrow') + '</button></div></div></dialog>';
  return { url, link, photo, documentLink, documentGroup, brief, masthead, accordion, galleryGrid, visit, header, footer, lightbox, socialRail };
}
