export type ContactData = {
  linkedin: string;
  github: string;
  leetcode: string;
  email?: string;
  resume?: string;
};

export const contactData: ContactData = {
  email: "kenanalim@gmail.com",
  linkedin: "https://www.linkedin.com/in/kenan-alim-8621331b3/",
  github: "https://github.com/Kenan-7",
  leetcode: "https://leetcode.com/u/Kenanal7/",
  // Drives the résumé links in the navbar (desktop + mobile) and the Contact
  // section. Opens the view-only HTML résumé at /resume.
  resume: "/resume",
};

export const gmailComposeUrl = contactData.email
  ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactData.email)}`
  : undefined;
