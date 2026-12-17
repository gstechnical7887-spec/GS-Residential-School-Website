import { stages } from "../content.mjs";
import { icon } from "../components.mjs";

const heroPhotos = [
  ["director", "Mr. Mithilesh Kumar Singh, Director"],
  ["paradeWide", "School parade on the Sasaram campus"],
  ["studentLeaders", "Student leaders at a school event"],
  ["tugOfWar", "Tug of war on the school field"],
  ["dance", "Cultural performance on campus"],
];

const campusHighlights = [
  ["tugOfWar", "Tug of war", "Sports"],
  ["dance", "Cultural performance", "Events"],
  ["community", "School gathering", "Events"],
];

export default {
  title: "G.S. Residential School | Sasaram, Bihar",
  description:
    "Explore G.S. Residential School, a co-educational day-cum-residential school in Sasaram, Bihar. Find admission information, campus life and parent resources.",
  render: ({ url, link, photo, brief, galleryGrid, visit, lightbox }) => `
      <section class="hero" aria-labelledby="home-heading">
        <div class="shell hero-layout">
          <div class="hero-inner">
            <p class="eyebrow hero-kicker">CBSE affiliated <span></span> Sasaram, Bihar</p>
            <h1 id="home-heading">G.S. Residential School</h1>
            <p>English-medium day and residential education from Nursery to Class XII.</p>
            <div class="button-row">
              ${link("Explore admissions", "admissions/", "button button-gold")}
              ${link("Discover our campus", "campus-life/", "button button-outline")}
            </div>
          </div>
          <div class="hero-gallery" data-hero-gallery>
            ${heroPhotos.map(([key, caption], index) => `
              <figure${index ? " hidden" : ""}>
                ${photo(key, index ? 'decoding="async"' : 'fetchpriority="high"')}
                <figcaption>${caption}</figcaption>
              </figure>`).join("")}
          </div>
        </div>
      </section>
      <section class="quick-band" aria-label="Quick links">
        <div class="shell quick-grid">
          ${[
            [
              "clipboard",
              "Admissions",
              "Process, forms and enquiries",
              "admissions/",
            ],
            ["book", "Academics", "Nursery to Class XII", "academics/"],
            [
              "download",
              "Parent Downloads",
              "Forms and calendar",
              "downloads/",
            ],
            ["home", "Hostel", "Boarding and campus visits", "hostel/"],
          ]
            .map(
              ([symbol, title, description, path]) => `
              <a class="quick-link" href="${url(path)}"><span class="quick-icon">${icon(symbol)}</span><span><strong>${title}</strong><small>${description}</small></span>${icon("chevron")}</a>
          `,
            )
            .join("")}
        </div>
      </section>
      <aside class="notice-strip" aria-label="School notices"><div class="shell">
        <span>${icon("calendar")} School notices</span>
        <a href="${url("assets/documents/academic-calendar.pdf")}" download>Academic calendar</a>
        ${link("All notices", "notices/")}
      </div></aside>
      <section class="section welcome" id="welcome">
        <div class="shell welcome-grid">
          <figure class="welcome-photo"><div class="campus-front-photo">${photo("campusFront", 'loading="lazy" decoding="async" width="1236" height="1600"')}</div><figcaption>${icon("pin")} Our campus in Sasaram</figcaption></figure>
          <div class="welcome-copy">
            ${brief("WELCOME TO G.S. RESIDENTIAL SCHOOL", "Growing up at G.S.")}
            <p>Set on Malwar Road in Sasaram, G.S. Residential School brings classroom learning, sport and creative activities together in a day-cum-residential community.</p>
            <p>Established in memory of Late Guru Charan Singh and Late Lalan Prasad Singh, the school began accepting student registrations in December 2014.</p>
            ${link("Our story and leadership", "about/#leadership")}
          </div>
        </div>
        <dl class="shell school-facts">
          <div><dt>Nursery–XII</dt><dd>Learning stages</dd></div><div><dt>Day & Residential</dt><dd>School community</dd></div><div><dt>330680</dt><dd>CBSE affiliation number</dd></div>
        </dl>
      </section>
      <section class="section section-tint">
        <div class="shell">
          <div class="section-heading">${brief("LEARNING AT G.S.", "Explore our classes", "Find out what learning looks like as students progress through the school.")}${link("Explore Academics", "academics/")}</div>
          <div class="cards home-stages">
            ${stages.map(([title, years, text, symbol], index) => `<a class="info-card stage-card" href="${url("academics/#stage-" + (index + 1))}"><span class="card-icon">${icon(symbol)}</span><p class="eyebrow">${years}</p><h3>${title}</h3><p>${text}</p><span class="stage-arrow">${icon("arrow")}</span></a>`).join("")}
          </div>
        </div>
      </section>
      <section class="section">
        <div class="shell">
          <div class="section-heading">${brief("LIFE ON CAMPUS", "Campus highlights", "A look at the activities, events and everyday moments that bring our school community together.")}${link("Explore the Gallery", "gallery/")}</div>
          ${galleryGrid(campusHighlights)}
        </div>
      </section>
      ${visit()}${lightbox()}`,
};
