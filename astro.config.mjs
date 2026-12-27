import { readFileSync } from 'node:fs';

import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';

// SITE_URL is set in Vercel to the registered domain; this fallback only
// applies to a local build with no .env. Nothing else needs to change when it
// moves: canonical tags, sitemap.xml, robots.txt and Open Graph URLs all read
// from here.
const site = process.env.SITE_URL || 'https://replace-me.example.com';

/**
 * Launch preflight.
 *
 * SITE_INDEXABLE="true" is the switch that makes this site public to search
 * engines, so it is the moment to check the things that silently lose
 * business if they are wrong. Nothing here runs while the flag is off, so
 * staging builds are untouched.
 *
 * It fails the build rather than warning, because every condition below
 * produces a site that looks fine and quietly does the wrong thing: an
 * inquiry nobody is told about, or a spam filter that lets everything
 * through. A failed deploy is recoverable in a minute; a fortnight of lost
 * leads is not.
 */
const CLOUDFLARE_TEST_SECRETS = [
  '1x0000000000000000000000000000000AA',
  '2x0000000000000000000000000000000AA',
  '3x0000000000000000000000000000000AA',
];

function launchPreflight() {
  return {
    name: 'launch-preflight',
    hooks: {
      'astro:build:start': () => {
        if (process.env.SITE_INDEXABLE !== 'true') return;

        const problems = [];
        const env = process.env;

        if (!env.RESEND_API_KEY || !env.INQUIRY_FROM_EMAIL || !env.INQUIRY_TO_EMAIL) {
          problems.push(
            'Resend is not configured (RESEND_API_KEY, INQUIRY_FROM_EMAIL, INQUIRY_TO_EMAIL). ' +
              'Inquiries would be stored but nobody would be told about them.'
          );
        }

        if (!env.DATABASE_URL) {
          problems.push(
            'DATABASE_URL is not set, so inquiries would not be stored.'
          );
        }

        if (!env.TURNSTILE_SECRET_KEY) {
          problems.push(
            'TURNSTILE_SECRET_KEY is not set. In production every submission is rejected.'
          );
        } else if (CLOUDFLARE_TEST_SECRETS.includes(env.TURNSTILE_SECRET_KEY)) {
          problems.push(
            "TURNSTILE_SECRET_KEY is still Cloudflare's always-pass test key, so the form has no spam protection."
          );
        }

        if (!env.SITE_URL || env.SITE_URL.includes('replace-me')) {
          problems.push(
            'SITE_URL is missing or still the placeholder, so canonical tags and the sitemap would be wrong.'
          );
        }

        /*
          The contact addresses are published in the footer, on the contact
          page and in all three legal pages. Going public with a domain
          nobody owns means every one of those is a dead end, and the owner
          who tries it does not write again. Read out of the file rather
          than imported, because this config is .mjs and the constant is TS.

          No regex escapes here on purpose: this file has to survive being
          written by tools that eat backslashes, which is why the newline
          below is built with fromCharCode.
        */
        let emailDomain = '';
        try {
          const configSource = readFileSync('src/config/site.ts', 'utf8');
          const matched = configSource.match(/const EMAIL_DOMAIN = '([^']+)'/);
          emailDomain = matched ? matched[1].toLowerCase() : '';
        } catch {
          emailDomain = '';
        }

        const domainIsPlaceholder =
          !emailDomain ||
          emailDomain.includes('replace') ||
          emailDomain.includes('example.com') ||
          emailDomain.includes('example.org') ||
          emailDomain.includes('example.net');

        if (domainIsPlaceholder) {
          problems.push(
            'EMAIL_DOMAIN in src/config/site.ts is still a placeholder, so the ' +
              'contact addresses in the footer, on the contact page and in the ' +
              'legal pages would reach nobody.'
          );
        }

        /*
          REVIEW_MODE puts a banner on every page saying the legal text has
          not been reviewed by a qualified Virginia professional. None of the
          checks above would stop that going public, and it is small grey text
          at the foot of the page that everyone stops seeing after a while.
          Read out of the file for the same reason as EMAIL_DOMAIN above: this
          config is .mjs and the constant is TS. Unreadable counts as a
          problem, so a rename here fails the launch rather than passing it.
        */
        let reviewMode = '';
        try {
          const complianceSource = readFileSync(
            'src/config/compliance.ts',
            'utf8'
          );
          const matched = complianceSource.match(
            /export const REVIEW_MODE = (true|false)/
          );
          reviewMode = matched ? matched[1] : '';
        } catch {
          reviewMode = '';
        }

        if (reviewMode !== 'false') {
          problems.push(
            reviewMode === 'true'
              ? 'REVIEW_MODE in src/config/compliance.ts is still true, so every ' +
                  'page would carry the banner saying the legal text has not been ' +
                  'reviewed by a qualified Virginia professional. Set it to false ' +
                  'once the disclosures have been signed off.'
              : 'REVIEW_MODE could not be read from src/config/compliance.ts, so ' +
                  'whether the pre-launch legal banner would ship is unknown.'
          );
        }

        if (problems.length > 0) {
          // NL via fromCharCode so no escape sequence has to survive the
          // trip through whatever writes this file.
          const NL = String.fromCharCode(10);
          throw new Error(
            [
              'Launch preflight failed. SITE_INDEXABLE is "true", which makes this site public, but:',
              '',
              ...problems.map((problem) => '  - ' + problem),
              '',
              'Fix these, or unset SITE_INDEXABLE to keep the deploy private.',
            ].join(NL)
          );
        }
      },
    },
  };
}

export default defineConfig({
  site,
  // Static by default. Only `src/pages/api/inquiry.ts` opts out with
  // `export const prerender = false`, so every page is plain HTML on the CDN.
  output: 'static',
  adapter: vercel(),
  integrations: [
    launchPreflight(),
    sitemap({
      filter: (page) =>
        // Utility pages that should not appear in search results.
        !page.includes('/thank-you'),
      /*
        Strip the trailing slash so the sitemap agrees with the canonical tag,
        which Seo.astro builds with the slash removed. Vercel serves /about and
        /about/ as 200 with no redirect between them, so the canonical is the
        only thing telling Google which address is the real one - and a sitemap
        submitting the other spelling of all fifteen inner pages argues against
        it. Google follows the canonical and the pages still index, but every
        one comes back as "Alternate page with proper canonical tag", which
        reads like fifteen errors to whoever opens the report. The root stays
        "/" because an empty path is not a URL.
      */
      serialize: (item) => ({
        ...item,
        url: item.url.replace(/(?<!\/\/)\/$/, ''),
      }),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  experimental: {
    // Astro hashes every script and style it inlines and writes them into the
    // policy itself. Doing this by hand was already wrong once: a hand-written
    // script-src blocked the mobile menu on /contact, because Astro inlines
    // that script on on-demand rendered pages but bundles it on static ones.
    // A hash list maintained here would silently rot the next time the script
    // changes; a generated one cannot.
    csp: {
      directives: [
        "default-src 'self'",
        "base-uri 'self'",
        "object-src 'none'",
        "form-action 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        // Turnstile renders in an iframe and calls home from the client.
        'frame-src https://challenges.cloudflare.com',
        "connect-src 'self' https://challenges.cloudflare.com",
      ],
      scriptDirective: {
        resources: ["'self'", 'https://challenges.cloudflare.com'],
      },
      styleDirective: {
        resources: ["'self'"],
      },
    },
  },
  security: {
    // Astro's built-in cross-origin POST check compares the Origin header
    // against the host it sees, which behind Vercel's proxy is not the host
    // the browser addressed. The result is a 403 on every form submission,
    // including same-origin ones. We do the equivalent check ourselves in
    // src/lib/inquiry.ts, against the forwarded host, so it survives the proxy.
    checkOrigin: false,
  },
  build: {
    inlineStylesheets: 'auto',
  },
  image: {
    // Keep the generated set small; these are the only widths the layout uses.
    responsiveStyles: true,
  },
  prefetch: {
    prefetchAll: false,
  },
});
