export function getVibecodeCheckout(env = process.env) {
  const mode = env.VERCEL_ENV === "production" ? "live" : "test";
  const value = mode === "live"
    ? env.VIBECODE_PAYSTACK_LIVE_URL
    : env.VIBECODE_PAYSTACK_TEST_URL;

  const url = URL.parse(value?.trim() ?? "");
  const isProductLink = url?.origin === "https://paystack.com"
    && /^\/buy\/[a-z0-9_-]+\/?$/i.test(url.pathname)
    && !url.username
    && !url.password
    && !url.search
    && !url.hash;

  return { mode, href: isProductLink ? url.href : null } as const;
}
