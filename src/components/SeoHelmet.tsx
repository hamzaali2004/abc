import { useMatches, useRouterState } from "@tanstack/react-router";
import { guideOrigin } from "@/content/automation-guides";

export type SeoHelmetProps = {
  title?: string;
  description?: string;
  canonicalUrl?: string;
  ogImage?: string;
  ogImageAlt?: string;
  robots?: string;
};

const DEFAULT_TITLE = "Imperio Automation | Private AI Infrastructure for Trading Firms";
const DEFAULT_DESCRIPTION =
  "Imperio builds private AI support agents, automated payout pre-audits, and custom software for prop trading firms, brokerages, and fintechs.";
const DEFAULT_OG_IMAGE = `${guideOrigin}/og-image.png`;
const DEFAULT_OG_IMAGE_ALT =
  "Imperio Automation | Private AI Infrastructure for High-Volume Trading Firms";
const DEFAULT_ROBOTS =
  "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

function normalizePathname(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "") || "/";
}

/**
 * React 19 document metadata helmet mounted in the root layout.
 * Injects default title, description, canonical URL, Open Graph / Twitter image,
 * and crawler directives into <head> without duplicating route-level <HeadContent /> tags.
 */
export function SeoHelmet({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  canonicalUrl,
  ogImage = DEFAULT_OG_IMAGE,
  ogImageAlt = DEFAULT_OG_IMAGE_ALT,
  robots = DEFAULT_ROBOTS,
}: SeoHelmetProps) {
  const matches = useMatches();
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  const allMeta = matches.flatMap((match) => match.meta ?? []) as Array<Record<string, unknown>>;
  const allLinks = matches.flatMap((match) => match.links ?? []) as Array<Record<string, unknown>>;

  const hasRouteTitle = allMeta.some((entry) => typeof entry["title"] === "string");
  const hasRouteDescription = allMeta.some((entry) => entry["name"] === "description");
  const hasRouteRobots = allMeta.some((entry) => entry["name"] === "robots");
  const hasRouteOgImage = allMeta.some((entry) => entry["property"] === "og:image");
  const hasRouteTwitterImage = allMeta.some((entry) => entry["name"] === "twitter:image");
  const hasRouteCanonical = allLinks.some((entry) => entry["rel"] === "canonical");

  const resolvedCanonical = canonicalUrl ?? `${guideOrigin}${normalizePathname(pathname)}`;

  return (
    <>
      {!hasRouteTitle && <title>{title}</title>}
      {!hasRouteDescription && <meta name="description" content={description} />}
      {!hasRouteCanonical && <link rel="canonical" href={resolvedCanonical} />}
      {!hasRouteRobots && <meta name="robots" content={robots} />}
      {!hasRouteOgImage && (
        <>
          <meta property="og:image" content={ogImage} />
          <meta property="og:image:secure_url" content={ogImage} />
          <meta property="og:image:type" content="image/png" />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta property="og:image:alt" content={ogImageAlt} />
        </>
      )}
      {!hasRouteTwitterImage && (
        <>
          <meta name="twitter:image" content={ogImage} />
          <meta name="twitter:image:alt" content={ogImageAlt} />
        </>
      )}
    </>
  );
}
