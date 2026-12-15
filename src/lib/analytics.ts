type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };

export function trackPage(path: string) {
  const id = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_ANALYTICS_API_KEY"];
  if (!id || !/^G-[A-Z0-9]+$/.test(id)) return;
  const browser = window as AnalyticsWindow;
  if (!browser.gtag) {
    browser.dataLayer = browser.dataLayer || [];
    browser.gtag = function () {
      // eslint-disable-next-line prefer-rest-params
      browser.dataLayer?.push(arguments);
    };
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    document.head.appendChild(script);
    browser.gtag("set", "developer_id.dZjgwMW", true);
    browser.gtag("js", new Date());
    browser.gtag("config", id, { send_page_view: false });
  }
  browser.gtag("event", "page_view", { page_path: path, page_location: window.location.href });
}

export function trackInquiry() {
  (window as AnalyticsWindow).gtag?.("event", "generate_lead", { form_name: "project_inquiry" });
}
