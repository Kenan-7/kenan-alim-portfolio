/**
 * Single source of truth for everything that needs the site's absolute URL:
 * `metadataBase`, the canonical link, `og:url`, and the Open Graph image.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * BEFORE THE FIRST PUBLIC DEPLOY, UPDATE `url` BELOW.
 *
 * It is currently a placeholder. Until it matches the real deployed domain the
 * canonical link and every Open Graph tag will point at the wrong host, which
 * is worse for SEO than having no canonical at all. Changing this one value
 * corrects all of them at once — nothing else references the domain.
 * ─────────────────────────────────────────────────────────────────────────────
 */
const url = "https://kenanalim.com";

/**
 * Open Graph / Twitter card image, served from `public/`.
 *
 * The file does not exist yet. Add it at `public/og-image.png`, exactly
 * 1200×630, and the tags below start working with no code change. Until then
 * the tag resolves to a 404 and social platforms fall back to a text-only
 * preview, which is the behaviour the site already has today.
 */
const ogImage = "/og-image.png";

export const siteConfig = {
  url,
  ogImage,
  name: "Kenan Alim",
  title: "Kenan Alim | Software Developer & IT Intern",
  description:
    "Portfolio of Kenan Alim, an Atlanta-area Computer Science student and IT intern at Fulton County Government, building responsive web applications, practical digital tools, and applied AI projects.",
  /** Shorter copy tuned for social cards, where long descriptions get truncated. */
  socialDescription:
    "Atlanta-area Computer Science student and IT intern building responsive web applications and practical digital tools.",
  ogImageAlt: "Kenan Alim — Software developer and IT intern, Atlanta area",
} as const;
