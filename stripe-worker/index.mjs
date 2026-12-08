const RATE_URL = "https://api.frankfurter.dev/v2/rates?base=USD&quotes=CAD";
const STRIPE_URL = "https://api.stripe.com/v1/checkout/sessions";
const OUT_OF_STOCK = new Set(["board:fb8k", "board:fb1k"]);

const CATALOG = {
  board: {
    stock: { name: "Board: Stock", usd: 60 },
    fb8k: { name: "Board: DS4 Firebird A", usd: 130 },
    fb1k: { name: "Board: DS4 Firebird 1K", usd: 120 },
    hs1: { name: "Board: DS4 HyperStrike 1", usd: 120 },
    hs2: { name: "Board: DS4 HyperStrike 2", usd: 130 },
    sui: { name: "Board: DS4 Sui", usd: 100 }
  },
  shell_f: {
    std: { name: "Front shell: OEM Black", usd: 0 },
    soft: { name: "Front shell: Soft Touch", usd: 15 }
  },
  shell_f_color: {
    red: { name: "Front shell color: Red", usd: 0 },
    white: { name: "Front shell color: White", usd: 0 },
    black: { name: "Front shell color: Black", usd: 0 },
    purple: { name: "Front shell color: Purple", usd: 0 }
  },
  shell_b: {
    std: { name: "Back shell: OEM Black", usd: 0 },
    soft: { name: "Back shell: Soft Touch", usd: 15 },
    splatter: { name: "Back shell: Splatter Grip", usd: 20 }
  },
  shell_b_color: {
    red: { name: "Back shell color: Red", usd: 0 },
    white: { name: "Back shell color: White", usd: 0 },
    black: { name: "Back shell color: Black", usd: 0 },
    purple: { name: "Back shell color: Purple", usd: 0 }
  },
  usbc: { yes: { name: "USB-C port: USB-C port", usd: 15 } },
  rumble: {
    yes: { name: "Remove rumble: Yes", usd: 0 },
    no: { name: "Remove rumble: No", usd: 0 }
  },
  tpad: {
    yes: { name: "Touchpad: Capacitive touchpad", usd: 20 }
  },
  test_item: {
    one_cent: { name: "Payment test item", usd: 0.01, cadCents: 1 }
  },
  tpsw: {
    stock: { name: "Touchpad click switch: Stock", usd: 0 },
    mouse: { name: "Touchpad click switch: Smart Trigger", usd: 10 }
  },
  menusw: {
    stock: { name: "Share&Option: Stock", usd: 0 },
    mouse: { name: "Share&Option: Smart Trigger", usd: 10 }
  },
  pssw: {
    stock: { name: "PS button switch: Stock", usd: 0 },
    mouse: { name: "PS button switch: Smart Trigger", usd: 10 }
  },
  trg: {
    stock: { name: "Trigger: Stock", usd: 0 },
    fast: { name: "Trigger: Smart Trigger", usd: 15 }
  },
  bmp: {
    stock: { name: "Bumper: Stock", usd: 0 },
    fast: { name: "Bumper: Smart Trigger", usd: 15 }
  },
  fbtn: {
    stock: { name: "Face buttons: Stock", usd: 0 },
    mouse: { name: "Face buttons: Smart Trigger", usd: 25 }
  },
  dpbtn: {
    stock: { name: "D-Pad: Stock", usd: 0 },
    mouse: { name: "D-Pad: Smart Trigger", usd: 25 }
  },
  stick_l: {
    alps: { name: "Left stick: Stock ALPS Stick", usd: 0 },
    ds13: { name: "Left stick: DS13MAX Stick", usd: 7.5 },
    js13: { name: "Left stick: JS13PRO+ Stick", usd: 7.5 }
  },
  tension_l: {
    d0: { name: "Left stick tension: Stock", usd: 0 },
    d20: { name: "Left stick tension: -20%", usd: 10 },
    d30: { name: "Left stick tension: -30%", usd: 10 },
    d40: { name: "Left stick tension: -40%", usd: 10 }
  },
  stick_r: {
    alps: { name: "Right stick: Stock ALPS Stick", usd: 0 },
    ds13: { name: "Right stick: DS13MAX Stick", usd: 7.5 },
    js13: { name: "Right stick: JS13PRO+ Stick", usd: 7.5 }
  },
  tension_r: {
    d0: { name: "Right stick tension: Stock", usd: 0 },
    d20: { name: "Right stick tension: -20%", usd: 10 },
    d30: { name: "Right stick tension: -30%", usd: 10 },
    d40: { name: "Right stick tension: -40%", usd: 10 }
  },
  caps: {
    stock: { name: "Stick caps: Stock", usd: 0 },
    lj: { name: "Stick caps: Lead Joy Magic Cap 2.0", usd: 15 },
    zd: { name: "Stick caps: ZD stick Cap", usd: 15 }
  },
  pad: {
    n0: { name: "Rear Button Quantity: None", usd: 0 },
    n1: { name: "Rear Button Quantity: One", usd: 15 },
    n2: { name: "Rear Button Quantity: Two", usd: 30 },
    n3: { name: "Rear Button Quantity: Three", usd: 45 },
    n4: { name: "Rear Button Quantity: Four", usd: 60 }
  },
  padpos: {
    pos3: { name: "Rear Button Position: Position 3 (left inner)", usd: 0 },
    pos4: { name: "Rear Button Position: Position 4 (right inner)", usd: 0 },
    pos5: { name: "Rear Button Position: Position 5 (left outer)", usd: 0 },
    pos6: { name: "Rear Button Position: Position 6 (right outer)", usd: 0 },
    pos7: { name: "Rear Button Position: Position 7 (left grip)", usd: 0 },
    pos8: { name: "Rear Button Position: Position 8 (right grip)", usd: 0 }
  }
};

const REQUIRED_GROUPS = [
  "board", "shell_f", "shell_b", "tpsw", "menusw", "pssw", "trg",
  "bmp", "fbtn", "dpbtn", "stick_l", "stick_r", "caps", "pad"
];

class RequestError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function jsonResponse(status, body, origin) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin"
    }
  });
}

function validateSelections(selections) {
  if (!Array.isArray(selections) || selections.length === 0 || selections.length > 24) {
    throw new RequestError(400, "Invalid order selections.");
  }

  const products = [];
  const selected = new Map();
  const seen = new Set();
  for (const selection of selections) {
    if (!selection || typeof selection.group !== "string" || typeof selection.option !== "string") {
      throw new RequestError(400, "Invalid order selection.");
    }
    const key = `${selection.group}:${selection.option}`;
    if (seen.has(key)) throw new RequestError(400, "Duplicate order selection.");
    seen.add(key);

    const group = CATALOG[selection.group];
    const product = group && group[selection.option];
    if (!product) throw new RequestError(400, "An order selection is not available.");
    if (OUT_OF_STOCK.has(key)) throw new RequestError(409, "A selected board is out of stock.");
    if (selection.group !== "padpos" && selected.has(selection.group)) {
      throw new RequestError(400, "Only one option may be selected in each group.");
    }
    if (!selected.has(selection.group)) selected.set(selection.group, []);
    selected.get(selection.group).push(selection.option);
    products.push(product);
  }

  if (
    selections.length === 1 &&
    selections[0].group === "test_item" &&
    selections[0].option === "one_cent"
  ) {
    return products;
  }

  for (const group of REQUIRED_GROUPS) {
    if (!selected.has(group)) throw new RequestError(400, "Complete all required selections first.");
  }

  const one = (group) => selected.get(group)?.[0];
  const board = one("board");
  for (const [shell, color, side] of [
    ["shell_f", "shell_f_color", "Front"],
    ["shell_b", "shell_b_color", "Back"]
  ]) {
    const usesOemShell = one(shell) === "std";
    if (selected.has(color) && !usesOemShell) {
      throw new RequestError(400, `${side} shell color must match the selected shell.`);
    }
  }
  const motorBoards = new Set(["stock", "fb1k", "hs2"]);
  const touchpadBoards = new Set(["fb8k", "hs2"]);

  for (const [stick, tension, side] of [
    ["stick_l", "tension_l", "left"],
    ["stick_r", "tension_r", "right"]
  ]) {
    if (selected.has(stick) !== selected.has(tension)) {
      throw new RequestError(400, `Select the ${side} stick tension when choosing a stick.`);
    }
  }

  if (motorBoards.has(board) !== selected.has("rumble")) {
    throw new RequestError(400, "Rumble selection does not match the selected board.");
  }
  if (selected.has("tpad") && !touchpadBoards.has(board)) {
    throw new RequestError(400, "Touchpad selection does not match the selected board.");
  }
  if (selected.has("usbc") && board !== "stock") {
    throw new RequestError(400, "USB-C selection does not match the selected board.");
  }
  if (["hs1", "sui"].includes(board) && one("trg") === "stock") {
    throw new RequestError(400, "Trigger selection does not match the selected board.");
  }

  const rearQuantity = Number(one("pad").slice(1));
  const rearPositions = selected.get("padpos") || [];
  if (rearPositions.length !== rearQuantity) {
    throw new RequestError(400, "Select one rear position for each rear button.");
  }

  return products;
}

async function getCadRate() {
  const response = await fetch(RATE_URL);
  if (!response.ok) throw new Error("Exchange-rate service returned an error.");
  const rows = await response.json();
  if (!Array.isArray(rows)) throw new Error("Exchange-rate response is invalid.");
  const row = rows.find((item) => item.base === "USD" && item.quote === "CAD");
  if (!row || !Number.isFinite(row.rate) || row.rate <= 0) {
    throw new Error("CAD exchange rate is missing.");
  }
  return row.rate;
}

function addMetadata(params, products, rate) {
  params.set("metadata[cad_rate]", String(rate));
  params.set("payment_intent_data[metadata][cad_rate]", String(rate));
  products.forEach((product, index) => {
    const key = `selection_${String(index + 1).padStart(2, "0")}`;
    params.set(`metadata[${key}]`, product.name);
    params.set(`payment_intent_data[metadata][${key}]`, product.name);
  });
}

async function createCheckoutSession(products, env, currency) {
  if (products.length === 1 && products[0].cadCents === 1) {
    throw new RequestError(400, "Stripe cannot process a one-cent-only payment. Use PayPal to purchase the test item.");
  }
  const rate = await getCadRate();
  const params = new URLSearchParams();
  params.set("mode", "payment");
  params.set("success_url", `${env.SITE_URL}?paid=1&session_id={CHECKOUT_SESSION_ID}`);
  params.set("cancel_url", `${env.SITE_URL}?canceled=1`);

  const paidProducts = products
    .map((product) => ({
      product,
      unitAmount: currency === "CAD"
        ? (product.cadCents ?? Math.round(product.usd * rate) * 100)
        : Math.round(product.usd * 100)
    }))
    .filter((item) => item.unitAmount > 0);
  if (paidProducts.length === 0) throw new RequestError(400, "Order total must be greater than zero.");

  paidProducts.forEach(({ product, unitAmount }, index) => {
    const prefix = `line_items[${index}]`;
    params.set(`${prefix}[quantity]`, "1");
    params.set(`${prefix}[price_data][currency]`, currency.toLowerCase());
    params.set(`${prefix}[price_data][unit_amount]`, String(unitAmount));
    params.set(`${prefix}[price_data][product_data][name]`, product.name.slice(0, 127));
  });

  const countries = (env.SHIPPING_COUNTRIES || "CA,US").split(",").map((country) => country.trim());
  if (countries.length === 0 || countries.some((country) => !/^[A-Z]{2}$/.test(country))) {
    throw new Error("Shipping country configuration is invalid.");
  }
  countries.forEach((country, index) => {
    params.set(`shipping_address_collection[allowed_countries][${index}]`, country);
  });

  addMetadata(params, products, rate);
  const response = await fetch(STRIPE_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`,
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: params
  });
  const result = await response.json();
  if (!response.ok) {
    console.error("Stripe rejected Checkout Session creation.");
    throw new RequestError(502, "Stripe could not start checkout. Please try again or choose PayPal.");
  }
  if (typeof result.url !== "string" || !result.url.startsWith("https://checkout.stripe.com/")) {
    throw new Error("Stripe returned an invalid Checkout URL.");
  }
  return result.url;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin");
    if (origin !== env.SITE_ORIGIN) {
      return new Response("Forbidden", { status: 403 });
    }

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": origin,
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
          "Vary": "Origin"
        }
      });
    }
    if (request.method !== "POST" || url.pathname !== "/create-checkout-session") {
      return jsonResponse(404, { error: "Not found." }, origin);
    }

    if (typeof env.STRIPE_SECRET_KEY !== "string" ||
        (!env.STRIPE_SECRET_KEY.startsWith("sk_test_") && !env.STRIPE_SECRET_KEY.startsWith("sk_live_"))) {
      return jsonResponse(503, { error: "Stripe is not configured." }, origin);
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return jsonResponse(400, { error: "Invalid JSON request." }, origin);
    }

    try {
      const products = validateSelections(body.selections);
      const currency = body.currency === "USD" ? "USD" : "CAD";
      const checkoutUrl = await createCheckoutSession(products, env, currency);
      return jsonResponse(200, { url: checkoutUrl }, origin);
    } catch (error) {
      if (error instanceof RequestError) {
        return jsonResponse(error.status, { error: error.message }, origin);
      }
      console.error("Stripe Checkout could not be created.", error instanceof Error ? error.message : "Unknown error");
      return jsonResponse(502, { error: "Could not start Stripe Checkout. Please try again or choose PayPal." }, origin);
    }
  }
};
