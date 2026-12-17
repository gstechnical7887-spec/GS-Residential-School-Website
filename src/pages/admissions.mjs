import { admissionSteps, documents, school } from "../content.mjs";
import { icon } from "../components.mjs";
import { grades } from "../admissions-data.mjs";
const details = (title, text, id) => [title, "<p>" + text + "</p>", id];
export default {
  title: "Admissions",
  description:
    "Find out how to apply, download the school’s admission form and contact the admissions office.",
  render: ({ masthead, brief, link, documentGroup, accordion, url }, options) => `
      ${masthead("Admissions", "Join G.S. Residential School", "Find out how to apply, what to bring and how to contact the admissions team.", "sportsGround",
        link("How to apply", "#how-to-apply", "button button-gold") +
        link("Send an enquiry", "#enquiry", "button button-outline"))}
      <section class="section"><div class="shell split admissions-layout" id="how-to-apply">
        <div>${brief("HOW TO APPLY", "The admission process", "Applications are submitted at the school office. Ask the admissions team about class availability, dates and requirements.")}
          <ol class="steps">${admissionSteps.map(([title, description]) => `<li><h3>${title}</h3><p>${description}</p></li>`).join("")}</ol>
        </div>
        <aside class="info-card admissions-kit"><h2>Application documents</h2><p>Download the admission form and academic calendar.</p>
          ${documentGroup(documents.admissions)}
          ${link("Talk to Admissions", "#enquiry", "button button-blue")}
        </aside>
      </div></section>
      <section class="section section-tint"><div class="shell">
      ${brief("BEFORE YOU APPLY", "Eligibility and documents")}
      <div class="cards two admission-requirements">
        <article class="info-card">
          <h2>Minimum age for entry</h2>
          <dl class="school-schedule">
            <div><dt>Nursery</dt><dd>3 years</dd></div>
            <div><dt>LKG</dt><dd>4 years</dd></div>
            <div><dt>UKG</dt><dd>5 years</dd></div>
            <div><dt>Class I</dt><dd>6 years</dd></div>
          </dl>
          <p>For Class II and above, eligibility depends on completion of the previous class.</p>
        </article>
        <article class="info-card">
          <h2>Documents for admission</h2>
          <p>The prospectus lists parent and student identification and recent passport-size photos, proof of the student’s date of birth, previous school records and transfer certificate, PEN, APAAR ID and blood group details.</p>
          <p>Confirm the checklist and accepted documents for your child’s class with the school office. Bring documents directly to the office for verification.</p>
        </article>
      </div></div></section>
      <section class="section" id="enquiry"><div class="shell split enquiry-layout">
        <div>${brief("ADMISSION ENQUIRY", "Talk to our admissions team", "Ask about class availability, entrance assessments, boarding or a campus visit.")}
          ${school.phones.map(({ label, href }) => `<p class="contact-line">${icon("phone")} <a href="${href}">${label}</a></p>`).join("")}
          <p class="contact-line">${icon("mail")} <a href="mailto:${school.email}">${school.email}</a></p>
          ${link("Directions to the school", school.maps, "text-link", "external")}
        </div>
        ${
          options.backend
            ? `<form class="enquiry-form" data-admissions-enquiry method="post" action="/api/admissions/enquiries">
          <p hidden><label>Leave this empty <input name="office-name" tabindex="-1" autocomplete="off"></label></p>`
            : options.netlify
            ? `<form class="enquiry-form" name="admissions" method="post" action="/enquiry-received/" data-netlify="true" netlify-honeypot="office-name">
          <input type="hidden" name="form-name" value="admissions"><p hidden><label>Leave this empty <input name="office-name" tabindex="-1" autocomplete="off"></label></p>`
            : `<form class="enquiry-form" data-email-form data-email="${school.email}" action="mailto:${school.email}" method="post" enctype="text/plain">`
        }
          <div class="form-grid">
            <label>Parent or guardian name <input name="parent" autocomplete="name" required maxlength="80"></label>
            <label>Email address <input name="email" type="email" autocomplete="email" required maxlength="120"></label>
            <label>Phone number <span>(optional)</span> <input name="phone" type="tel" autocomplete="tel" maxlength="25"></label>
            <label>Class of interest <select name="class" required><option value="">Select a class</option>${grades.map((grade) => "<option>" + grade + "</option>").join("")}</select></label>
          </div>
          <label>Your question <textarea name="question" rows="4" required maxlength="600"></textarea></label>
          <p class="form-note">${options.netlify || options.backend ? "We’ll use your contact details to respond to your enquiry." : "This opens an email draft for you to send to the school office."} Please leave out identity numbers and documents.</p>
          <button class="button button-blue" type="submit"${options.backend ? " disabled" : ""}>${options.netlify || options.backend ? "Send enquiry" : "Open email draft"} ${icon("arrow")}</button>
          ${options.backend ? `<noscript><p>Email <a href="mailto:${school.email}">${school.email}</a> to submit an enquiry.</p></noscript>` : ""}
          <p class="form-status" role="status" hidden></p>
        </form>
      </div></section>
      <section class="section section-tint"><div class="shell split"><div>${brief("FREQUENTLY ASKED QUESTIONS", "Application and fees")}</div>
        ${accordion([
          details(
            "Where do I submit the application?",
            "Submit the completed form and supporting documents at the school office on Malwar Road, near Toll Plaza, Sasaram.",
          ),
          details(
            "What documents should I bring?",
            "Contact the office for the checklist for your class. Previous school records and a transfer certificate may be required for transfers.",
          ),
          details(
            "Who can I contact about fees?",
            "Contact the school office for current fees and boarding charges. Monthly fees are due by the 19th, and late payments incur a charge.",
            "fees",
          ),
          details(
            "How do I request a withdrawal?",
            "Submit written notice to the principal at least one month in advance. Complete the withdrawal formalities and clear outstanding dues before collecting the Transfer Certificate.",
          ),
          details(
            "Can I visit the campus before applying?",
            "Yes. Call or email the school office to arrange a time and find out where to report when you arrive.",
          ),
        ])}
      </div></section>
      ${options.backend ? `<script type="module" src="${url('assets/admissions-enquiry.js')}"></script>` : ""}`,
};
