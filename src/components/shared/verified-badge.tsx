import { cn } from "@/lib/utils";

/**
 * TechBehemoths' verification badge, as their directory supplies it.
 *
 * The markup stays close to the snippet they issue: their crawler looks for
 * this anchor — the profile href and the `data-techbehemoths-verification`
 * attribute — to confirm the badge is on our site, and their verification page
 * rejects a nofollow link, so none of that should be reworded. The attribute
 * is set to an empty string rather than passed bare, because JSX renders a
 * bare one as `="true"` and a check matching their snippet literally would
 * then miss it.
 *
 * It stays a plain `<img>` rather than next/image on purpose: next/image
 * rewrites the `src` to our own /_next/image proxy, and a check expecting the
 * file to come from their CDN would no longer see it. Width and height are the
 * file's own 123x40, so the browser reserves the right box and the footer does
 * not reflow as the badge loads.
 *
 * The badge sits on a white chip because their artwork is drawn for a light
 * background: on our navy the "Tech Behemoths" wordmark is navy on navy and
 * all but disappears. Tinting the file would alter their mark, so the
 * background moves instead.
 */
export function VerifiedBadge({ className }: { className?: string }) {
  return (
    <a
      href="https://techbehemoths.com/company/yuni-tech"
      target="_blank"
      rel="noopener"
      data-techbehemoths-verification=""
      className={cn(
        "focus-visible:ring-brand-secondary inline-flex self-start rounded-lg bg-white px-3 py-2 transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent focus-visible:outline-none",
        className,
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- see above: the
          badge must keep TechBehemoths' own CDN URL. */}
      <img
        src="https://cdn.techbehemoths.com/public/static/validation/tb-verified-logo.svg"
        alt="Yuni Tech is verified on TechBehemoths"
        width={123}
        height={40}
        className="h-8 w-auto"
      />
    </a>
  );
}
