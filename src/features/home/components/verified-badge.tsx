import { Container } from "@/components/ui";

/**
 * TechBehemoths' verification badge, as their directory supplies it.
 *
 * The markup is deliberately close to the snippet they issue: their crawler
 * looks for this anchor — the profile href and the `data-techbehemoths-
 * verification` attribute — to confirm the badge is on our site, so neither
 * should be reworded. That attribute is set to an empty string rather than
 * passed bare: JSX would render a bare one as `="true"`, and a check matching
 * their snippet literally would not see it.
 *
 * It stays a plain `<img>` rather than next/image on purpose. next/image
 * rewrites the `src` to our own /_next/image proxy, and a check that expects
 * the file to be served from their CDN would no longer see it. The size is
 * set here from the file's own 123x40 so the browser reserves the right box
 * and the page does not reflow as the badge loads.
 *
 * The badge sits on a white chip because their artwork is drawn for a light
 * background: on our navy the "Tech Behemoths" wordmark is navy on navy and
 * all but disappears. Tinting or inverting the file would alter their mark,
 * so the background moves instead.
 */
export function VerifiedBadge() {
  return (
    <section aria-label="Verification" className="bg-brand-primary pb-12">
      <Container>
        <a
          href="https://techbehemoths.com/company/yuni-tech"
          target="_blank"
          rel="noopener"
          data-techbehemoths-verification=""
          className="focus-visible:ring-brand-secondary inline-flex rounded-xl bg-white px-4 py-3 transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent focus-visible:outline-none"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- see above:
              the badge must keep TechBehemoths' own CDN URL. */}
          <img
            src="https://cdn.techbehemoths.com/public/static/validation/tb-verified-logo.svg"
            alt="TechBehemoths Verification"
            width={123}
            height={40}
            className="h-10 w-auto lg:h-12"
          />
        </a>
      </Container>
    </section>
  );
}


