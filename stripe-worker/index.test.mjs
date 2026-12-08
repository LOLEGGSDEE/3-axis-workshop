import assert from "node:assert/strict";
import test from "node:test";
import worker from "./index.mjs";

const env = {
  SITE_ORIGIN: "https://loleggsdee.github.io",
  SITE_URL: "https://loleggsdee.github.io/3axiscontroller/",
  SHIPPING_COUNTRIES: "CA,US",
  STRIPE_SECRET_KEY: "sk_test_example"
};

function validSelections() {
  return [
    { group: "board", option: "hs1" },
    { group: "shell_f", option: "std" },
    { group: "shell_f_color", option: "black" },
    { group: "shell_b", option: "std" },
    { group: "shell_b_color", option: "black" },
    { group: "tpsw", option: "stock" },
    { group: "menusw", option: "stock" },
    { group: "pssw", option: "stock" },
    { group: "trg", option: "fast" },
    { group: "bmp", option: "stock" },
    { group: "fbtn", option: "stock" },
    { group: "dpbtn", option: "stock" },
    { group: "stick_l", option: "alps" },
    { group: "tension_l", option: "d0" },
    { group: "stick_r", option: "alps" },
    { group: "tension_r", option: "d0" },
    { group: "caps", option: "stock" },
    { group: "pad", option: "n0" }
  ];
}

function request(body, origin = env.SITE_ORIGIN) {
  return new Request("https://worker.example/create-checkout-session", {
    method: "POST",
    headers: { Origin: origin, "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
}

test("creates a CAD Checkout Session from server-priced selections", async (t) => {
  const originalFetch = globalThis.fetch;
  let stripeBody;
  globalThis.fetch = async (input, init) => {
    const url = String(input);
    if (url.startsWith("https://api.frankfurter.dev/")) {
      return Response.json([{ base: "USD", quote: "CAD", rate: 1.4255, date: "2026-12-07" }]);
    }
    assert.equal(url, "https://api.stripe.com/v1/checkout/sessions");
    assert.equal(init.method, "POST");
    assert.equal(init.headers.Authorization, "Bearer sk_test_example");
    stripeBody = new URLSearchParams(init.body);
    return Response.json({ url: "https://checkout.stripe.com/c/pay/cs_test_example" });
  };
  t.after(() => { globalThis.fetch = originalFetch; });

  const response = await worker.fetch(request({ selections: validSelections() }), env);
  const result = await response.json();
  assert.equal(response.status, 200);
  assert.equal(result.url, "https://checkout.stripe.com/c/pay/cs_test_example");
  assert.equal(stripeBody.get("mode"), "payment");
  assert.equal(stripeBody.get("line_items[0][price_data][currency]"), "cad");
  assert.equal(stripeBody.get("line_items[0][price_data][unit_amount]"), "17100");
  assert.equal(stripeBody.get("line_items[0][price_data][product_data][name]"), "Board: DS4 HyperStrike 1");
  assert.equal(stripeBody.get("line_items[1][price_data][unit_amount]"), "2100");
  assert.equal(stripeBody.get("success_url"), `${env.SITE_URL}?paid=1&session_id={CHECKOUT_SESSION_ID}`);
  assert.equal(stripeBody.get("cancel_url"), `${env.SITE_URL}?canceled=1`);
  assert.equal(stripeBody.get("metadata[selection_02]"), "Front shell: OEM Black");
  assert.equal(stripeBody.get("metadata[selection_03]"), "Front shell color: Black");
  assert.equal(stripeBody.get("metadata[selection_04]"), "Back shell: OEM Black");
  assert.equal(stripeBody.get("metadata[selection_05]"), "Back shell color: Black");
  assert.equal(stripeBody.get("metadata[selection_09]"), "Trigger: Smart Trigger");
  assert.equal(stripeBody.get("metadata[selection_14]"), "Left stick tension: Stock");
  assert.equal(stripeBody.get("metadata[selection_16]"), "Right stick tension: Stock");
  assert.equal(stripeBody.get("payment_intent_data[metadata][selection_03]"), "Front shell color: Black");
  assert.equal(stripeBody.get("shipping_address_collection[allowed_countries][0]"), "CA");
  assert.equal(stripeBody.get("shipping_address_collection[allowed_countries][1]"), "US");
});

test("prices the payment test item at one cent in CAD", async (t) => {
  const originalFetch = globalThis.fetch;
  let stripeBody;
  globalThis.fetch = async (input, init) => {
    const url = String(input);
    if (url.startsWith("https://api.frankfurter.dev/")) {
      return Response.json([{ base: "USD", quote: "CAD", rate: 1.4255, date: "2026-12-07" }]);
    }
    stripeBody = new URLSearchParams(init.body);
    return Response.json({ url: "https://checkout.stripe.com/c/pay/cs_test_one_cent" });
  };
  t.after(() => { globalThis.fetch = originalFetch; });

  const selections = [...validSelections(), { group: "test_item", option: "one_cent" }];
  const response = await worker.fetch(request({ selections }), env);
  assert.equal(response.status, 200);

  let testItem;
  for (let index = 0; stripeBody.has(`line_items[${index}][quantity]`); index += 1) {
    const prefix = `line_items[${index}]`;
    if (stripeBody.get(`${prefix}[price_data][product_data][name]`) === "Payment test item") {
      testItem = {
        currency: stripeBody.get(`${prefix}[price_data][currency]`),
        unitAmount: stripeBody.get(`${prefix}[price_data][unit_amount]`)
      };
    }
  }
  assert.deepEqual(testItem, { currency: "cad", unitAmount: "1" });
});

test("directs one-cent-only Stripe orders to PayPal", async () => {
  const response = await worker.fetch(request({
    selections: [{ group: "test_item", option: "one_cent" }]
  }), env);
  assert.equal(response.status, 400);
  assert.match((await response.json()).error, /one-cent-only payment.*PayPal/);
});

test("records selected OEM shell colors as free Checkout metadata", async (t) => {
  const originalFetch = globalThis.fetch;
  let stripeBody;
  globalThis.fetch = async (input, init) => {
    if (String(input).startsWith("https://api.frankfurter.dev/")) {
      return Response.json([{ base: "USD", quote: "CAD", rate: 1.4255, date: "2026-12-07" }]);
    }
    stripeBody = new URLSearchParams(init.body);
    return Response.json({ url: "https://checkout.stripe.com/c/pay/cs_test_colors" });
  };
  t.after(() => { globalThis.fetch = originalFetch; });

  const selections = validSelections().map((item) => {
    if (item.group === "shell_f_color") return { ...item, option: "purple" };
    if (item.group === "shell_b_color") return { ...item, option: "red" };
    return item;
  });
  const response = await worker.fetch(request({ currency: "USD", selections }), env);

  assert.equal(response.status, 200);
  assert.equal(stripeBody.get("metadata[selection_03]"), "Front shell color: Purple");
  assert.equal(stripeBody.get("metadata[selection_05]"), "Back shell color: Red");
  assert.equal(stripeBody.get("payment_intent_data[metadata][selection_05]"), "Back shell color: Red");
  assert.equal(stripeBody.get("line_items[1][price_data][product_data][name]"), "Trigger: Smart Trigger");
});

test("prices Stock at $60 USD and HyperStrike 1 at $120 USD in Stripe Checkout", async (t) => {
  const originalFetch = globalThis.fetch;
  const stripeBodies = [];
  globalThis.fetch = async (input, init) => {
    const url = String(input);
    if (url.startsWith("https://api.frankfurter.dev/")) {
      return Response.json([{ base: "USD", quote: "CAD", rate: 1.4255, date: "2026-12-07" }]);
    }
    stripeBodies.push(new URLSearchParams(init.body));
    return Response.json({ url: "https://checkout.stripe.com/c/pay/cs_test_usd" });
  };
  t.after(() => { globalThis.fetch = originalFetch; });

  const stockSelections = validSelections().map((item) =>
    item.group === "board" ? { group: "board", option: "stock" } : item
  );
  stockSelections.push({ group: "rumble", option: "yes" });
  const stockResponse = await worker.fetch(request({ currency: "USD", selections: stockSelections }), env);
  const hs1Response = await worker.fetch(request({ currency: "USD", selections: validSelections() }), env);

  assert.equal(stockResponse.status, 200);
  assert.equal(hs1Response.status, 200);
  assert.equal(stripeBodies[0].get("line_items[0][price_data][currency]"), "usd");
  assert.equal(stripeBodies[0].get("line_items[0][price_data][unit_amount]"), "6000");
  assert.equal(stripeBodies[1].get("line_items[0][price_data][currency]"), "usd");
  assert.equal(stripeBodies[1].get("line_items[0][price_data][unit_amount]"), "12000");
});

test("accepts the configurator's default OEM shell selections without color fields", async (t) => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (input) => {
    if (String(input).startsWith("https://api.frankfurter.dev/")) {
      return Response.json([{ base: "USD", quote: "CAD", rate: 1.4255, date: "2026-12-07" }]);
    }
    return Response.json({ url: "https://checkout.stripe.com/c/pay/cs_test_defaults" });
  };
  t.after(() => { globalThis.fetch = originalFetch; });

  const selections = validSelections().filter((item) =>
    item.group !== "shell_f_color" && item.group !== "shell_b_color"
  );
  const response = await worker.fetch(request({ currency: "USD", selections }), env);

  assert.equal(response.status, 200);
  assert.equal((await response.json()).url, "https://checkout.stripe.com/c/pay/cs_test_defaults");
});

test("rejects orders missing a tension selection for either selected stick", async () => {
  for (const [group, message] of [
    ["tension_l", /left stick tension/],
    ["tension_r", /right stick tension/]
  ]) {
    const selections = validSelections().filter((item) => item.group !== group);
    const response = await worker.fetch(request({ selections }), env);
    assert.equal(response.status, 400);
    assert.match((await response.json()).error, message);
  }
});

test("rejects cross-origin calls", async () => {
  const response = await worker.fetch(request({ selections: validSelections() }, "https://evil.example"), env);
  assert.equal(response.status, 403);
});

test("accepts live keys when a live Stripe account is configured", async (t) => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (input) => {
    const url = String(input);
    if (url.startsWith("https://api.frankfurter.dev/")) {
      return Response.json([{ base: "USD", quote: "CAD", rate: 1.4255, date: "2026-12-07" }]);
    }
    return Response.json({ url: "https://checkout.stripe.com/c/pay/cs_live_example" });
  };
  t.after(() => { globalThis.fetch = originalFetch; });

  const response = await worker.fetch(request({ selections: validSelections() }), {
    ...env,
    STRIPE_SECRET_KEY: "sk_live_example"
  });
  assert.equal(response.status, 200);
});

test("rejects out-of-stock boards and invalid rear-position counts", async () => {
  const outOfStock = validSelections().map((item) =>
    item.group === "board" ? { group: "board", option: "fb8k" } : item
  );
  const stockResponse = await worker.fetch(request({ selections: outOfStock }), env);
  assert.equal(stockResponse.status, 409);

  const missingPosition = validSelections().map((item) =>
    item.group === "pad" ? { group: "pad", option: "n1" } : item
  );
  const positionResponse = await worker.fetch(request({ selections: missingPosition }), env);
  assert.equal(positionResponse.status, 400);
  assert.match((await positionResponse.json()).error, /rear position/);
});

test("rejects color selections for non-OEM shells", async () => {
  for (const [shellGroup, colorGroup, side] of [
    ["shell_f", "shell_f_color", "Front"],
    ["shell_b", "shell_b_color", "Back"]
  ]) {
    const nonOem = validSelections().map((item) =>
      item.group === shellGroup ? { group: shellGroup, option: "soft" } : item
    );
    const nonOemResponse = await worker.fetch(request({ selections: nonOem }), env);
    assert.equal(nonOemResponse.status, 400);
    assert.match((await nonOemResponse.json()).error, new RegExp(`${side} shell color`));
  }
});
