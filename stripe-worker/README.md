# Stripe Checkout

The GitHub Pages site is static, so the Stripe secret key must stay in this Cloudflare Worker and must never be added to `index.html` or committed to Git. This Worker accepts test (`sk_test_`) or live (`sk_live_`) keys and calculates prices from its server-side catalog; it does not trust prices sent by the browser.

## Deploy the Worker

1. Sign in to Cloudflare with Wrangler: `npx wrangler login`.
2. Deploy the Worker: `npx wrangler deploy --config stripe-worker/wrangler.toml`. This publishes the `ds4` Worker shown in the Cloudflare dashboard.
3. In Stripe Dashboard, select Test mode for testing or Live mode for real payments, then copy the corresponding secret key (`sk_test_...` or `sk_live_...`).
4. Store it as a Worker secret (Wrangler will prompt for the value): `npx wrangler secret put STRIPE_SECRET_KEY --config stripe-worker/wrangler.toml`.
5. The checkout endpoint is `https://ds4.<your-account-subdomain>.workers.dev/create-checkout-session`.
6. Put that endpoint URL in `STRIPE_CHECKOUT_ENDPOINT` in `index.html`, then publish the site. The Stripe button remains hidden until that endpoint is configured.

The Worker currently collects shipping addresses for Canada and the United States. Update `SHIPPING_COUNTRIES` in `wrangler.toml` before testing other destinations. No shipping charge is added.

The Worker creates a CAD Checkout Session using the current USD-to-CAD reference rate and rounds each option to the nearest whole CAD dollar, matching the configurator. Paid options appear as Stripe line items; the full selected configuration, including free/default choices, is saved to Checkout Session and PaymentIntent metadata.

OEM front and back shells each require a color selection (Red, White, Black, or Purple); the configurator defaults both to Black. Shell colors are free, and the Worker rejects color selections when the corresponding shell is not OEM.

## Test

Run the local Worker tests with `node --test stripe-worker/index.test.mjs`. The tests mock Stripe and the exchange-rate service; they do not create a real Checkout Session.
