/** Primary marketing pill label (hero, suite, footer, top nav). */
export const LANDING_MARKETING_CTA_LABEL = "Get in touch" as const

/** Demo booking URL for {@link LANDING_MARKETING_CTA_LABEL}. */
export const LANDING_MARKETING_CONTACT_HREF =
  "https://calendly.com/martin-ryle/30min" as const

/** Anchor props for external marketing CTAs (Calendly opens in a new tab). */
export function landingMarketingCtaAnchorProps(
  href: string = LANDING_MARKETING_CONTACT_HREF,
): { target: "_blank"; rel: "noopener noreferrer" } | Record<string, never> {
  if (href.startsWith("http://") || href.startsWith("https://")) {
    return { target: "_blank", rel: "noopener noreferrer" }
  }
  return {}
}

/** Landing footer link — X (Twitter). */
export const LANDING_MARKETING_X_HREF = "https://x.com/__ryle" as const

/** Direct contact shown beside the closing CTA. */
export const LANDING_CONTACT_EMAIL = "martin@ryle.sh" as const

/** Ryle Client Services (the product landing that used to be `/`). */
export const CLIENT_SERVICES_HREF = "/client-services" as const

/**
 * In-page anchors on the institutional home (`/`). Section ids live in
 * `components/marketing/institutional`.
 */
export const HOME_SECTION_HREFS = {
  whatWeDo: "/#what-we-do",
  issuance: "/#issuance",
  distribution: "/#distribution",
  solutions: "/#solutions",
  whyRyle: "/#why-ryle",
} as const

export type SiteNavLink = {
  label: string
  href: string
}

/** Primary navigation, shared by `/` and `/client-services`. */
export const SITE_NAV_LINKS: readonly SiteNavLink[] = [
  { label: "Issuance", href: HOME_SECTION_HREFS.issuance },
  { label: "Distribution", href: HOME_SECTION_HREFS.distribution },
  { label: "Client Services", href: CLIENT_SERVICES_HREF },
]

/** Primary CTA label in the site navigation. */
export const SITE_NAV_CTA_LABEL = "Talk to us" as const

/** Docs site base path (proxied via Next.js rewrites). */
export const DOCS_BASE_HREF = "/docs" as const

/**
 * Docs links must use a plain `<a href={DOCS_BASE_HREF}>`, not `next/link`.
 * Client-side routing would target the marketing app; `/docs` is rewritten to Mintlify.
 */

/** Marketing docs link label (suite block, closing CTA). */
export const LANDING_DOCS_CTA_LABEL = "Read our documentation" as const

export type FooterNavLink = {
  label: string
  href: string
  external?: boolean
}

export type FooterNavColumn = {
  heading: string
  headingHref?: string
  links: FooterNavLink[]
}

/** Footer sitemap row 1 — Knowledge Base, Use cases, Products (3 columns). */
export const FOOTER_DOCS_COLUMNS_PRIMARY: FooterNavColumn[] = [
  {
    heading: "Knowledge Base",
    headingHref: DOCS_BASE_HREF,
    links: [
      {
        label: "What are confidential digital assets",
        href: `${DOCS_BASE_HREF}/what-are-confidential-digital-assets`,
      },
      {
        label: "How confidential assets work",
        href: `${DOCS_BASE_HREF}/concepts/how-confidential-assets-work`,
      },
      {
        label: "Selective disclosure",
        href: `${DOCS_BASE_HREF}/concepts/selective-disclosure`,
      },
      {
        label: "Confidential accounts",
        href: `${DOCS_BASE_HREF}/concepts/confidential-accounts`,
      },
    ],
  },
  {
    heading: "Use cases",
    headingHref: `${DOCS_BASE_HREF}/use-cases/treasury`,
    links: [
      {
        label: "Treasury",
        href: `${DOCS_BASE_HREF}/use-cases/treasury`,
      },
      {
        label: "Stablecoins",
        href: `${DOCS_BASE_HREF}/use-cases/stablecoins`,
      },
      {
        label: "B2B settlement",
        href: `${DOCS_BASE_HREF}/use-cases/b2b-settlement`,
      },
      {
        label: "AI agents",
        href: `${DOCS_BASE_HREF}/use-cases/ai-agents`,
      },
      {
        label: "Tokenization platforms",
        href: `${DOCS_BASE_HREF}/use-cases/tokenization-platforms`,
      },
    ],
  },
  {
    heading: "Products",
    headingHref: `${DOCS_BASE_HREF}/products/issuance`,
    links: [
      {
        label: "Issuance",
        href: `${DOCS_BASE_HREF}/products/issuance`,
      },
      {
        label: "Confidential payments",
        href: `${DOCS_BASE_HREF}/products/confidential-payments`,
      },
      {
        label: "Accounts & wallets",
        href: `${DOCS_BASE_HREF}/products/accounts-and-wallets`,
      },
      {
        label: "Compliance & disclosure",
        href: `${DOCS_BASE_HREF}/products/compliance-and-disclosure`,
      },
    ],
  },
]

/** Footer sitemap row 2 — Company, Build. */
export const FOOTER_DOCS_COLUMNS_SECONDARY: FooterNavColumn[] = [
  {
    heading: "Company",
    links: [
      {
        label: "Documentation",
        href: DOCS_BASE_HREF,
      },
      {
        label: "Frequently asked questions",
        href: `${DOCS_BASE_HREF}/reference/faq`,
      },
      {
        label: "Glossary",
        href: `${DOCS_BASE_HREF}/reference/glossary`,
      },
    ],
  },
  {
    heading: "Build",
    headingHref: `${DOCS_BASE_HREF}/build/console`,
    links: [
      {
        label: "Console",
        href: `${DOCS_BASE_HREF}/build/console`,
      },
      {
        label: "APIs & webhooks",
        href: `${DOCS_BASE_HREF}/build/apis`,
      },
      {
        label: "White-label wallet",
        href: `${DOCS_BASE_HREF}/build/white-label-wallet`,
      },
    ],
  },
]

/** All footer sitemap columns (primary then secondary). */
export const FOOTER_DOCS_COLUMNS: FooterNavColumn[] = [
  ...FOOTER_DOCS_COLUMNS_PRIMARY,
  ...FOOTER_DOCS_COLUMNS_SECONDARY,
]

/**
 * Site footer for `/` and `/client-services`: the firm first, then
 * the same docs links the previous footer carried (Company and Build are
 * merged into Developers so the grid stays at five columns plus the rights
 * cell).
 */
export const FOOTER_SITE_COLUMNS: FooterNavColumn[] = [
  {
    heading: "Ryle",
    headingHref: "/",
    links: [
      { label: "What we do", href: HOME_SECTION_HREFS.whatWeDo },
      { label: "Ryle Issuance", href: HOME_SECTION_HREFS.issuance },
      { label: "Ryle Distribution", href: HOME_SECTION_HREFS.distribution },
      { label: "Ryle Client Services", href: CLIENT_SERVICES_HREF },
    ],
  },
  FOOTER_DOCS_COLUMNS_PRIMARY[2],
  FOOTER_DOCS_COLUMNS_PRIMARY[1],
  FOOTER_DOCS_COLUMNS_PRIMARY[0],
  {
    heading: "Developers",
    headingHref: DOCS_BASE_HREF,
    links: [
      { label: "Documentation", href: DOCS_BASE_HREF },
      ...FOOTER_DOCS_COLUMNS_SECONDARY[1].links,
      {
        label: "Frequently asked questions",
        href: `${DOCS_BASE_HREF}/reference/faq`,
      },
      { label: "Glossary", href: `${DOCS_BASE_HREF}/reference/glossary` },
    ],
  },
]

/** In-app routes that belong to the "Alpha test" shell (pilot). */
export function isWalletShellPath(pathname: string): boolean {
  if (pathname === "/app" || pathname.startsWith("/app/")) return true;
  return false;
}

/** Pilot / wallet entry URL (Join Alpha). Override with `NEXT_PUBLIC_ALPHA_TEST_URL`. */
export function getAlphaTestHref(): string {
  return process.env.NEXT_PUBLIC_ALPHA_TEST_URL?.trim() || "/app";
}

/** True when the pilot shell should read as current for the Join Alpha control. */
export function isAlphaShellNavActive(pathname: string): boolean {
  const alphaHref = getAlphaTestHref();
  return pathname === alphaHref || isWalletShellPath(pathname);
}
