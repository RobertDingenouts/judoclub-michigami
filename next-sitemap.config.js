/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://judoclubmichigami.nl",
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: ["/", "/diploma/verifieren"],
        disallow: ["/admin", "/leden", "/print", "/api", "/signin", "/signup", "/wachtwoord-reset", "/toestemming", "/diploma/"],
      },
    ],
  },
  // dynamische pagina's die next-sitemap niet zelf vindt:
  additionalPaths: async () =>
    ["/toernooi/kersttoernooi-2026", "/toernooi/tokyokai-2026", "/toernooi/pre-tornooi-2027", "/diploma/verifieren"].map(p => ({
      loc: `https://judoclubmichigami.nl${p}`,
      lastmod: new Date().toISOString(),
      changefreq: "monthly",
      priority: 0.6,
    })),
  exclude: ["/api/*", "/admin-login", "/signin", "/signup", "/wachtwoord-reset", "/admin/*", "/leden/*"],
  changefreq: "daily",
  priority: 1.0,
  alternateLinks: [
    {
      href: "https://judoclubmichigami.nl",
      hreflang: "nl-NL",
    },
  ],
};
