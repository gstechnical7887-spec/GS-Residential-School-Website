import { documents } from "../content.mjs";
export default {
  title: "Parent Downloads",
  description:
    "Download the admissions form, academic calendar and published school documents.",
  render: ({ masthead, brief, documentGroup, link }) => `
      ${masthead("Downloads", "Parent downloads", "Find forms, calendars and school documents in one place.")}
      <section class="section"><div class="shell">${brief("FORMS & INFORMATION", "Download a document")}
        ${documentGroup(documents.admissions)}
      </div></section>
      <section class="section section-tint"><div class="shell cards two">
        <article class="info-card"><h2>Mandatory Public Disclosure</h2><p>Affiliation records, school certificates and published academic and infrastructure information.</p>${link("View school disclosures", "mandatory-public-disclosure/")}</article>
        <article class="info-card"><h2>Transfer Certificates</h2><p>Find the school’s transfer certificate service and office contacts.</p>${link("Transfer Certificate", "tc/")}</article>
      </div></section>`,
};
