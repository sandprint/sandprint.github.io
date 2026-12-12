import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import sitemap from "@astrojs/sitemap";

const site = "https://sandprint.github.io";

export default defineConfig({
  site,
  trailingSlash: "always",
  integrations: [
    starlight({
      title: "Sandprint",
      description: "Delete a user's data from your whole app with one call, and get a signed receipt as proof. For Drizzle, Prisma, TypeORM and better-auth.",
      logo: { src: "./public/favicon.svg" },
      favicon: "/favicon.svg",
      social: [
        { icon: "github", label: "GitHub", href: "https://github.com/sandprint/sandprint" },
        { icon: "npm", label: "npm", href: "https://www.npmjs.com/package/sandprint" },
      ],
      editLink: { baseUrl: "https://github.com/sandprint/sandprint.github.io/edit/main/" },
      lastUpdated: true,
      customCss: ["./src/styles/theme.css"],
      head: [
        { tag: "link", attrs: { rel: "preconnect", href: "https://fonts.googleapis.com" } },
        { tag: "link", attrs: { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: true } },
        { tag: "link", attrs: { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Recursive:slnt,wght,CASL,MONO@-15..0,300..800,0..1,0..1&display=swap" } },
      ],
      sidebar: [
        {
          label: "Start here",
          items: [
            { label: "Introduction", slug: "docs" },
            { label: "Quick start", slug: "docs/quick-start" },
            { label: "How it works", slug: "docs/how-it-works" },
            { label: "Try the demo", slug: "docs/demo" },
          ],
        },
        {
          label: "Set up with",
          items: [
            { label: "Drizzle", slug: "docs/guides/drizzle" },
            { label: "Prisma", slug: "docs/guides/prisma" },
            { label: "TypeORM and NestJS", slug: "docs/guides/typeorm" },
            { label: "better-auth", slug: "docs/guides/better-auth" },
          ],
        },
        {
          label: "Guides",
          items: [
            { label: "Write your rules", slug: "docs/guides/rules" },
            { label: "Linked and pointed-to rows", slug: "docs/guides/links" },
            { label: "Shared data and workspaces", slug: "docs/guides/shared-data" },
            { label: "Outside services", slug: "docs/guides/services" },
            { label: "Your own connector", slug: "docs/guides/custom-connector" },
            { label: "Data export", slug: "docs/guides/export" },
            { label: "Receipts and proof", slug: "docs/guides/receipts" },
            { label: "Check in CI", slug: "docs/guides/ci" },
            { label: "Backups and restores", slug: "docs/guides/backups" },
            { label: "Going to production", slug: "docs/guides/production" },
          ],
        },
        {
          label: "Reference",
          items: [
            { label: "Config", slug: "docs/reference/config" },
            { label: "API", slug: "docs/reference/api" },
            { label: "CLI", slug: "docs/reference/cli" },
            { label: "Connectors", slug: "docs/reference/connectors" },
            { label: "better-auth plugin", slug: "docs/reference/better-auth" },
            { label: "Errors", slug: "docs/reference/errors" },
            { label: "Sandprint's tables", slug: "docs/reference/tables" },
          ],
        },
        {
          label: "More",
          items: [
            { label: "Why not ON DELETE CASCADE", slug: "docs/why-not-cascade" },
            { label: "FAQ", slug: "docs/faq" },
            { label: "Changelog", link: "https://github.com/sandprint/sandprint/releases", attrs: { target: "_blank" } },
          ],
        },
      ],
    }),
    sitemap({ customPages: [`${site}/`] }),
  ],
});
