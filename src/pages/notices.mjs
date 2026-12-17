import { documents } from "../content.mjs";
export default {
  title: "School Notices",
  description:
    "Find the published academic calendar and admissions information.",
  render: ({ masthead, brief, documentGroup, link }) => `
      ${masthead("School Notices", "School notices", "Published information for parents and prospective families.")}
      <section class="section"><div class="shell">
        ${brief("PUBLISHED INFORMATION", "Calendar and admissions")}
        ${documentGroup(documents.admissions)}
        <div class="section-actions">${link("Find out how to apply", "admissions/")}</div>
      </div></section>`,
};
