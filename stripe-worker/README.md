# Stripe Checkout

The GitHub Pages site is static, so the Stripe secret key must stay in this Cloudflare Worker and must never be added to `index.html` or committed to Git. This Worker accepts test (`sk_test_`) or live (`sk_live_`) keys and calculates prices from its server-side catalog; it does not trust prices sent by the browser.

## Deploy the Worker

1. Sign in to Cloudflare with Wrangler: `npx wrangler login`.
2. Deploy the Worker: `npx wrangler deploy --config stripe-worker/wrangler.toml`. This publishes the `three-axis-checkout` Worker shown in the Cloudflare dashboard.
3. In Stripe Dashboard, select Test mode for testing or Live mode for real payments, then copy the corresponding secret key (`sk_test_...` or `sk_live_...`).
4. Store it as a Worker secret (Wrangler will prompt for the value): `npx wrangler secret put STRIPE_SECRET_KEY --config stripe-worker/wrangler.toml`.
5. The checkout endpoint is `https://three-axis-checkout.<your-account-subdomain>.workers.dev/create-checkout-session`.
6. Put that endpoint URL in `STRIPE_CHECKOUT_ENDPOINT` in `index.html`, then publish the site. The Stripe button remains hidden until that endpoint is configured.

The Worker currently collects shipping addresses for Canada, the United States, and Denmark. Update `SHIPPING_COUNTRIES` in `wrangler.toml` before testing other destinations. No shipping charge is added.

The Worker creates a Checkout Session in the requested currency. CAD prices use the current USD-to-CAD reference rate and round each option to the nearest whole CAD dollar; USD prices use the server-side USD catalog. The optional payment test item is fixed at CA$0.01, but Stripe does not accept a one-cent-only payment; use PayPal to buy it by itself. Paid options appear as Stripe line items; the full selected configuration, including free/default choices, is saved to Checkout Session and PaymentIntent metadata.

The configurator offers Red, White, Black, and Purple color choices under each Stock (OEM) shell, defaulting to Black at no extra charge. The Worker requires a color for each selected Stock shell, records it in checkout metadata, and rejects colors for non-OEM shells.

## Test

Run the local Worker tests with `node --test stripe-worker/index.test.mjs`. The tests mock Stripe and the exchange-rate service; they do not create a real Checkout Session.
