import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  useRouterState,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import swissCss from "../styles/swiss-skin.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { trackPage } from "@/lib/analytics";
import { SeoHelmet } from "@/components/SeoHelmet";
import { stockBootScript } from "@/components/swiss/StockSwitch";
import { SwissHalftone } from "@/components/swiss/SwissHalftone";
import "@/lib/sitemap";

function NotFoundComponent() {
  return (
    <section className="sw-lost">
      <SwissHalftone quiet=".sw-lost-copy" />
      <div className="sw-lost-copy">
        <p className="sw-lost-kicker">
          <span className="sw-sq" aria-hidden="true" />
          Error 404
        </p>
        <h1 className="sw-lost-num">404</h1>
        <h2>Page not found</h2>
        <p className="sw-lost-text">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="sw-lost-ctas">
          <Link to="/" className="sw-btn sw-solid">
            Go home <span className="sw-arr">→</span>
          </Link>
          <a href="/contact" className="sw-btn sw-line">
            Get my free teardown <span className="sw-arr">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <section className="sw-lost">
      <div className="sw-lost-copy">
        <p className="sw-lost-kicker">
          <span className="sw-sq" aria-hidden="true" />
          Something went wrong
        </p>
        <h1 className="sw-lost-title">This page didn&apos;t load</h1>
        <p className="sw-lost-text">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="sw-lost-ctas">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="sw-btn sw-solid"
          >
            Try again <span className="sw-arr">→</span>
          </button>
          <a href="/" className="sw-btn sw-line">
            Go home <span className="sw-arr">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "author", content: "Imperio Automation" },
      { name: "google-site-verification", content: "OnPiB3ZvTV0VGVlVQb1riEqv_9EYi3ixmhDXo1iQp1o" },
      { property: "og:site_name", content: "Imperio Automation" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "stylesheet", href: swissCss },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&family=JetBrains+Mono:wght@400..600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap",
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-stock="night" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: stockBootScript }} />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  useEffect(() => {
    trackPage(pathname);
  }, [pathname]);

  return (
    <QueryClientProvider client={queryClient}>
      <SeoHelmet />
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
