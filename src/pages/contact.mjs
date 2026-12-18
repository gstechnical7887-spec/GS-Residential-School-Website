import { school } from "../content.mjs";
import { icon } from "../components.mjs";
export default {
  title: "Contact and Directions",
  description:
    "Call or email G.S. Residential School. Find directions to Malwar Road, near Toll Plaza, Sasaram, Bihar.",
  render: ({ masthead, brief, link, photo, socialLinks }) => `
      ${masthead("Contact", "Come and meet us", "Get in touch with the school office or find your way to our campus in Sasaram.")}
      <section class="section" id="visit"><div class="shell welcome-grid">
        <div>${brief("SCHOOL OFFICE", "Visit G.S. Residential School")}
          <div class="contact-details">
            <div class="contact-line">${icon("pin")} <address>${school.address}</address></div>
            <div class="contact-line">${icon("phone")} <div>${school.phones.map(({ label, href }) => `<a href="${href}">${label}</a>`).join("<br>")}</div></div>
            <div class="contact-line">${icon("mail")} <a href="mailto:${school.email}">${school.email}</a></div>
          </div>
          <div class="button-row">${link("Open in Google Maps", school.maps, "button button-blue", "external")}${link("Admission enquiries", "admissions/#enquiry")}</div>
          ${socialLinks()}
        </div>
        <figure class="welcome-photo">${photo("campus", 'loading="lazy" decoding="async"')}<figcaption>${icon("pin")} Malwar Road, Sasaram</figcaption></figure>
      </div></section>`,
};
