<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>3 Axis Controller</title>
<style>
:root{--bg:#0b0e14;--panel:#131823;--ink:#eef2f9;--muted:#9aa6bd;--line:#262e40;--accent:#4c74ff;--accent2:#7c4dff;--ok:#27c07d;
--font:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif}
*{box-sizing:border-box}
body{margin:0;background:radial-gradient(circle at 12% 0%,#161e31 0%,var(--bg) 55%);color:var(--ink);font-family:var(--font);line-height:1.55}
header{max-width:1200px;margin:20px auto 4px;padding:0 20px}
.hero{position:relative;overflow:hidden;background:linear-gradient(135deg,#121826 0%,#1a2238 58%,#222d4d 100%);color:#fff;border-radius:20px;padding:28px 30px;box-shadow:0 16px 38px rgba(0,0,0,.38);border:1px solid rgba(255,255,255,.10)}
.hero::before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 88% 18%,rgba(76,116,255,.38),transparent 45%),radial-gradient(circle at 14% 92%,rgba(124,77,255,.26),transparent 42%);pointer-events:none}
.hero-inner{position:relative;z-index:1;display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap}
.badge{display:inline-flex;align-items:center;gap:7px;font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#b8c7ff;background:rgba(76,116,255,.18);border:1px solid rgba(132,162,255,.35);padding:5px 12px;border-radius:999px;margin-bottom:12px}
.badge-dot{width:7px;height:7px;border-radius:50%;background:#5eead4;box-shadow:0 0 10px #5eead4}
h1{font-size:clamp(28px,4.5vw,44px);margin:0 0 10px;font-weight:900;letter-spacing:-.025em;line-height:1.1;background:linear-gradient(95deg,#ffffff 0%,#dbe6ff 55%,#9db7ff 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
header p{margin:0;color:#b9c3d8;max-width:60ch;font-size:15px}
.hero-mark{display:flex;align-items:center;gap:8px;padding:10px 14px;border-radius:14px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);color:#d7e2ff;font-size:12px;font-weight:700;letter-spacing:.04em;backdrop-filter:blur(6px)}
.hero-mark svg{width:22px;height:22px;color:#7aa2ff;flex-shrink:0}
.layout{max-width:1200px;margin:0 auto;padding:16px 20px 24px;display:grid;grid-template-columns:1fr 340px;gap:22px;align-items:start}
.mode-switch{display:inline-flex;gap:8px;padding:5px;background:#131823;border:1px solid var(--line);border-radius:14px;margin-bottom:14px}
.mode-btn{border:0;border-radius:10px;padding:9px 16px;font-weight:700;font-size:14px;background:transparent;color:var(--muted);transition:background .15s ease,color .15s ease,transform .12s ease}
.mode-btn:hover{color:var(--ink)}
.mode-btn.active{background:linear-gradient(135deg,#4c74ff,#2f5bff);color:#fff;box-shadow:0 6px 14px rgba(47,91,255,.32)}
.inc-card{background:#161c29;border:1px solid var(--line);border-radius:14px;padding:16px 18px;margin-top:6px}
.inc-card h3{margin:0 0 10px;font-size:16px;font-weight:800;color:var(--ink)}
.inc-row{display:flex;justify-content:space-between;align-items:center;gap:14px;padding:10px 0;border-bottom:1px solid var(--line);font-size:14px}
.inc-row:last-child{border-bottom:0;padding-bottom:2px}
.inc-row span:first-child{color:var(--muted)}
.inc-row span:last-child{font-weight:700;color:var(--ink);text-align:right}
.tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}
.tab{width:38px;height:38px;border-radius:50%;background:#161c29;border:1px solid #2a3348;font-weight:700;color:var(--muted);padding:0;transition:transform .15s ease,border-color .15s ease,background .15s ease}
.tab:hover{transform:translateY(-1px);border-color:#4b5a7a;color:var(--ink)}
.tab.done{border-color:var(--ok);color:var(--ok);background:rgba(39,192,125,.12)}
.tab.cur{background:linear-gradient(135deg,#4c74ff,#2f5bff);color:#fff;border-color:#5b82ff;box-shadow:0 6px 14px rgba(47,91,255,.35)}
.card{background:var(--panel);border:1px solid var(--line);border-radius:18px;padding:22px;box-shadow:0 12px 28px rgba(0,0,0,.28)}
h2{margin:0;font-size:24px;letter-spacing:-.01em;color:var(--ink)}
.sub{color:var(--muted);margin:2px 0 14px;font-size:14px}
fieldset{border:0;padding:0;margin:0 0 22px}
legend{font-weight:700;padding:0;margin-bottom:2px;color:var(--ink)}
.tag{font-weight:400;font-size:13px;color:var(--muted);margin-left:6px}
.note{font-size:13px;color:var(--muted);margin:0 0 8px}
.gimg{display:block;width:100%;max-width:420px;border-radius:12px;margin:4px 0 12px}
.grid{display:grid;grid-template-columns:1fr;gap:10px}
.grid>div{display:flex;flex-direction:column}
.opt{flex:1;text-align:left;background:#1a2130;border:2px solid #2b3448;border-radius:12px;padding:12px 14px;cursor:pointer;font:inherit;color:var(--ink);display:flex;flex-direction:column;justify-content:flex-start;align-items:stretch;width:100%;transition:border-color .15s ease,box-shadow .15s ease,transform .12s ease,background .15s ease}
.opt img{width:auto;max-width:136px;max-height:116px;object-fit:contain;align-self:center;border-radius:10px;padding:6px;background:#fff;border:1px solid #303a50;box-shadow:0 4px 12px rgba(0,0,0,.35);margin-bottom:8px;display:block;transition:transform .15s ease,border-color .15s ease,box-shadow .15s ease}
.opt:hover:not(:disabled) img{transform:scale(1.04)}
.opt[aria-pressed=true] img{border-color:var(--accent);box-shadow:0 4px 16px rgba(76,116,255,.35)}
.opt:hover:not(:disabled){border-color:#4b5a7a;background:#1f2738;transform:translateY(-1px)}
.opt[aria-pressed=true]{border-color:var(--accent);box-shadow:0 0 0 3px rgba(76,116,255,.25);background:#1b2540}
.opt:disabled{cursor:not-allowed;opacity:.55;background:#121722}
.opt .stock-status{color:#f87171}
.opt .stock-status:not(:only-child){white-space:nowrap}
.opt .stock-left{display:inline-block;align-self:flex-start;margin-top:6px;font-size:11px;font-weight:700;color:#fca5a5;background:rgba(239,68,68,.18);padding:1px 6px;border-radius:5px;line-height:1.4}
.opt .stock-left.stock-pending{color:#fbbf24;background:rgba(245,158,11,.16)}
.opt .n{display:flex;justify-content:space-between;gap:8px;font-weight:700}
.opt .p{color:#7aa2ff;white-space:nowrap}
.opt .d{display:block;font-size:13px;color:var(--muted);margin-top:4px}
.grid.row{grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
.grid.row .opt{padding:8px 10px;border-radius:10px;justify-content:flex-end;gap:6px}
.grid.row .opt img{max-width:72px;max-height:64px;padding:4px;margin-bottom:auto;border-radius:8px}
.grid.row .opt .n{flex-direction:column;gap:2px;font-size:13px}
.grid.row .opt .d{font-size:12px;margin-top:2px}
/* Rear-cap cards use a fixed image slot and text rows so titles, prices, and descriptions line up. */
.grid.cap-grid .opt{display:grid;grid-template-rows:72px minmax(4.2em,auto) minmax(3em,auto);align-content:start;gap:6px;justify-content:stretch}
.grid.cap-grid .opt img{width:72px;height:72px;max-width:72px;max-height:72px;object-fit:contain;justify-self:center;align-self:start;margin:0;padding:4px;border-radius:8px}
.grid.cap-grid .opt .n{min-height:4.2em;display:flex;flex-direction:column;align-items:stretch;gap:2px}
.grid.cap-grid .opt .n>span:first-child{min-height:2.6em;line-height:1.3}
.grid.cap-grid .opt .n>.p{min-height:1.3em}
.grid.cap-grid .opt .d{min-height:3em;margin-top:0;line-height:1.45}

.nav{display:flex;justify-content:space-between;gap:10px;margin-top:6px}
button{font:inherit;cursor:pointer}
.btn{border:0;border-radius:10px;padding:11px 20px;font-weight:700;background:#232b3d;color:#fff;transition:opacity .15s ease,transform .12s ease}
.btn:hover:not(:disabled){transform:translateY(-1px)}
.btn.pri{background:linear-gradient(135deg,#4c74ff,#2f5bff)}
.btn.ghost{background:rgba(255,255,255,.04);color:var(--ink);border:1px solid #303a50}
.btn:disabled{opacity:.4;cursor:not-allowed}
:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.sum{position:sticky;top:12px;background:linear-gradient(180deg,#151b28 0%,#101520 100%);color:#fff;border:1px solid var(--line);border-radius:18px;padding:18px;box-shadow:0 14px 32px rgba(0,0,0,.38)}
.sum h3{margin:0 0 8px;font-size:17px}
.sum ul{list-style:none;margin:0;padding:0;max-height:46vh;overflow:auto;font-size:14px}
.sum li{display:flex;gap:8px;justify-content:space-between;padding:6px 0;border-bottom:1px solid #232b3d}
.sum li span:first-child{color:#d5dbe8}
.sum li button{background:none;border:0;color:#8b95aa;padding:0 4px}
.empty{color:#8b95aa;font-size:14px;padding:6px 0}
.ship-note{font-size:12px;color:#aeb8ca;margin:-4px 0 10px;line-height:1.4}
.total{display:flex;justify-content:space-between;align-items:baseline;margin:12px 0}
.total b{font-size:30px}
.currency-picker{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 4px;font-size:14px}
.currency-picker select{font:inherit;border:1px solid #303a50;border-radius:8px;padding:6px 9px;background:#1a2130;color:var(--ink)}
.currency-note{margin:0 0 12px;color:#aeb8ca;font-size:12px;line-height:1.4}
.banner{max-width:1200px;margin:12px auto 0;padding:12px 16px;border-radius:12px;font-weight:600}
.banner.ok{background:rgba(39,192,125,.15);color:#6ee7b7;border:1px solid rgba(39,192,125,.4)}
.banner.warn{background:rgba(245,158,11,.15);color:#fcd34d;border:1px solid rgba(245,158,11,.4)}

#toast{font-size:13px;color:#6ee7b7;min-height:20px;margin-top:8px}
.pay-badges{margin-top:14px;padding-top:12px;border-top:1px solid #262e40}
.pay-badges-title{font-size:10px;font-weight:800;letter-spacing:.09em;text-transform:uppercase;color:#8b95aa;margin:0 0 8px}
.pay-badges-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.pbadge{display:inline-flex;align-items:center;justify-content:center;height:24px;min-width:38px;padding:0 6px;border-radius:5px;font-size:10px;font-weight:800;letter-spacing:.02em;line-height:1;box-shadow:0 1px 2px rgba(0,0,0,.35)}
.pbadge svg{display:block;height:14px;width:auto}
.faq{max-width:1200px;margin:0 auto;padding:0 20px 44px}
details{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:12px 16px;margin-bottom:8px;color:var(--ink)}
summary{cursor:pointer;font-weight:700}
details p{margin:8px 0 0;color:var(--muted)}
details a{color:#7aa2ff;text-decoration:none}
details a:hover{text-decoration:underline}
footer{text-align:center;color:var(--muted);font-size:13px;padding:0 20px 30px}
.highlights{max-width:1200px;margin:14px auto 0;padding:0 20px;display:grid;grid-template-columns:1fr 1fr;gap:14px}
.hl-card{display:flex;align-items:center;gap:16px;background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:14px 16px;box-shadow:0 8px 22px rgba(0,0,0,.24)}
.hl-thumb{width:84px;height:84px;flex-shrink:0;border-radius:12px;background:#fff;border:1px solid #303a50;overflow:hidden;display:flex;align-items:center;justify-content:center;padding:4px}
.hl-thumb img{width:100%;height:100%;object-fit:contain;display:block}
.hl-tag{display:inline-block;font-size:10px;font-weight:800;letter-spacing:.09em;text-transform:uppercase;color:#8fb0ff;background:rgba(76,116,255,.16);border:1px solid rgba(132,162,255,.25);padding:2px 8px;border-radius:999px;margin-bottom:5px}
.hl-card h2{font-size:16px;margin:0 0 4px;line-height:1.25;color:var(--ink)}
.hl-card p{margin:0;font-size:13px;color:var(--muted);line-height:1.45}
@media(max-width:900px){.layout,.highlights{grid-template-columns:1fr}.sum{position:static}.hero{padding:22px 20px}}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
</style>
</head>
<body>
<header>
  <div class="hero">
    <div class="hero-inner">
      <div>
        <div class="badge"><span class="badge-dot" aria-hidden="true"></span>Pro Edition · DualShock 4 Customizer</div>
        <h1>3 Axis Controller</h1>
        <p>Customizing builds for the PS4 DualShock 4. Pick your parts step by step. Your build and total price update on the right. We ship worldwide.</p>
      </div>
      <div class="hero-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6 11h4M8 9v4M15 12h.01M18 10h.01"/>
          <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/>
        </svg>
        <span>7-Step Custom Build</span>
      </div>
    </div>
  </div>
</header>
<section class="highlights" aria-label="Hardware highlights">
  <article class="hl-card">
    <div class="hl-thumb"><img src="./full_size_microswitch.png" alt="Full-size mechanical microswitch"></div>
    <div>
      <span class="hl-tag">Full-Size Microswitch</span>
      <h2>Full-Size 3-Pin Mouse Microswitches Supported</h2>
      <p>We support full-size 3-pin mouse microswitch mods in addition to Surface-Mount Device switches — delivering crisp actuation, superior feel, and a much longer lifespan.</p>
    </div>
  </article>
  <article class="hl-card">
    <div class="hl-thumb"><img src="./hml_direct_plug_fpc.jpg" alt="HML direct-plug FPC ribbon"></div>
    <div>
      <span class="hl-tag">Direct-Plug FPC</span>
      <h2>HML Direct-Plug FPC Ribbon</h2>
      <p>Built with an HML direct-plug FPC instead of pressure-contact pads — locking securely into the connector to prevent loose contacts and dropouts.</p>
    </div>
  </article>
</section>
<div id="pay-banner"></div>

<div class="layout">
  <div>
    <div class="mode-switch" role="tablist" aria-label="Build mode">
      <button class="mode-btn active" id="mode-custom" data-mode="custom" role="tab" aria-selected="true">7-Step Custom Build</button>
      <button class="mode-btn" id="mode-prebuild" data-mode="prebuild" role="tab" aria-selected="false">Pre-built (HS2)</button>
    </div>
    <div class="tabs" id="tabs" role="tablist" aria-label="Steps"></div>
    <div class="card" id="stage"></div>
  </div>
  <aside class="sum" aria-label="Your build">
    <h3>Your build <span id="count" style="font-weight:400;color:#8b95aa"></span></h3>
    <p class="currency-note" id="currency-note">All prices and payments are in CAD. Shipping is billed separately after your build is finished.</p>
    <ul id="list"></ul>
    <div class="total"><span>Estimated total</span><b id="total">$0</b></div>
    <p class="ship-note">Shipping is not included. After your build is finished we will contact you to pay shipping.</p>
    <div id="toast" role="status"></div>
    <div id="paypal-btn" style="margin-top:12px"></div>
    <div class="pay-badges" aria-label="Accepted payment methods">
      <p class="pay-badges-title">Payment available</p>
      <div class="pay-badges-row">
        <span class="pbadge" style="background:#fff;color:#003087" title="PayPal">PayPal</span>
        <span class="pbadge" style="background:#1a1f71;color:#fff;font-style:italic" title="Visa">VISA</span>
        <span class="pbadge" style="background:#222633" title="Mastercard"><svg viewBox="0 0 36 22" aria-label="Mastercard"><circle cx="13" cy="11" r="8" fill="#eb001b"/><circle cx="23" cy="11" r="8" fill="#f79e1b" fill-opacity=".9"/></svg></span>
        <span class="pbadge" style="background:#fff" title="Maestro"><svg viewBox="0 0 36 22" aria-label="Maestro"><circle cx="13" cy="11" r="8" fill="#eb001b"/><circle cx="23" cy="11" r="8" fill="#00a2e5" fill-opacity=".9"/></svg></span>
        <span class="pbadge" style="background:#006fcf;color:#fff" title="American Express">AMEX</span>
        <span class="pbadge" style="background:#fff;color:#232323;border-bottom:3px solid #f27712" title="Discover">DISCOVER</span>
        <span class="pbadge" style="background:#fff;padding:0 4px" title="JCB"><svg viewBox="0 0 36 22" aria-label="JCB"><rect x="2" y="2" width="10" height="18" rx="2" fill="#0e4c96"/><rect x="13" y="2" width="10" height="18" rx="2" fill="#c41230"/><rect x="24" y="2" width="10" height="18" rx="2" fill="#007b43"/><text x="7" y="14" fill="#fff" font-size="8" font-weight="800" text-anchor="middle">J</text><text x="18" y="14" fill="#fff" font-size="8" font-weight="800" text-anchor="middle">C</text><text x="29" y="14" fill="#fff" font-size="8" font-weight="800" text-anchor="middle">B</text></svg></span>
      </div>
    </div>
  </aside>
</div>

<section class="faq">
  <details><summary>Turnaround time</summary><p>Custom controllers are built in the order orders are placed. We will ship your controller within 1 week after it is finished.</p></details>
  <details><summary>Shipping</summary><p>We ship worldwide. Your payment now covers the build only. When your controller is finished and packed, we contact you to pay shipping, then ship it with tracking. International orders may be subject to local import duties and taxes. These are not included in the price and are the customer's responsibility.</p></details>
  <details><summary>Warranty</summary><p>3-month warranty on the whole controller.</p></details>
  <details><summary>Contact Us</summary><p><a href="mailto:3axiscontroller@gmail.com">3axiscontroller@gmail.com</a></p></details>
</section>
<footer>Copyright &copy; 2026 3 Axis Controller. All rights reserved.</footer>

<script>
const SHOP = { name:"3axiscontroller", email:"ozisanchensou@gmail.com", contact:"ozisanchensou@gmail.com" };  // CAD; shipping is billed separately after the build, not at checkout

const rearQty = c => +(c.sel.pad||"n0").slice(1);

const STEPS = [
 {t:"Mainboard",s:"Choose the mainboard for your DualShock 4. Required.",g:[
  {id:"board",t:"Board",req:true,opts:[
   {id:"stock",n:"Stock",p:70,d:"Keep the original DS4 mainboard."},
   {id:"fb8k",n:"DS4 Firebird A",p:170,stock:0,d:"8K polling rate, 12-bit sticks, 8 customizable back buttons, analog triggers and capacitive touch sensing (no rumble). Includes a built-in USB-C port."},
   {id:"fb1k",n:"DS4 Firebird 1K",p:150,stock:0,d:"1K polling rate, 12-bit sticks, 8 customizable back buttons, analog triggers (no capacitive touch sensing; rumble optional). Includes a built-in USB-C port."},
   {id:"hs1",n:"DS4 HyperStrike 1",p:150,stock:2,d:"8K polling rate, 12-bit sticks, 8 customizable back buttons (no analog triggers, rumble, touchpad or gyro). Includes a built-in USB-C port."},
   {id:"hs2",n:"DS4 HyperStrike 2",p:170,d:"8K polling rate, 16-bit sticks, 8 customizable back buttons, analog triggers and gyro. Touchpad and rumble optional. Includes a built-in USB-C port."},
   {id:"sui",n:"DS4 Sui",p:130,d:"8K polling rate, 14-bit sticks, 8 customizable back buttons (no analog triggers, rumble, touchpad or gyro). Includes a built-in USB-C port."},
]}]},
 {t:"Shell",s:"Choose your shell and optional Splatter Grip back shell.",g:[
  {id:"shell_f",t:"Shells",req:true,opts:[
   {id:"std",n:"Stock",p:0},
   {id:"soft",n:"Soft Touch",p:35,d:"Includes soft-touch front shell, back shell, and USB-C port."}
  ]},
  {id:"shell_f_color",t:"Shell color",req:c=>c.sel.shell_f==="std",show:c=>c.sel.shell_f==="std",default:"black",compact:true,opts:[
   {id:"red",n:"Red",p:0},
   {id:"white",n:"White",p:0},
   {id:"black",n:"Black",p:0},
   {id:"purple",n:"Purple",p:0}
  ]},
  {id:"shell_f_color_soft",t:"Soft Touch color",req:c=>c.sel.shell_f==="soft",show:c=>c.sel.shell_f==="soft",compact:true,opts:[
   {id:"black",n:"Black",p:0},
   {id:"white",n:"White",p:0},
   {id:"wine",n:"Wine Red",p:0},
   {id:"alpine",n:"Alpine Green",p:0},
   {id:"orange",n:"Orange",p:0}
  ]},
  {id:"shell_b_splatter_on",t:"Splatter Back Shell",
   opts:[{id:"yes",n:"Splatter Grip",p:25,d:"Optional anti-slip splatter back shell."}]},
  {id:"shell_b_splatter",t:"Splatter Back Shell color",req:c=>c.sel.shell_b_splatter_on==="yes",show:c=>c.sel.shell_b_splatter_on==="yes",compact:true,opts:[
   {id:"black_dot",n:"Black Splatter",p:0,img:"splatter_black.jpg"},
   {id:"red_dot",n:"Red Splatter",p:0,img:"splatter_red.jpg"},
   {id:"white_dot",n:"White Splatter",p:0,img:"splatter_white.jpg"},
   {id:"gray_white_dot",n:"Light Gray White Splatter",p:0,img:"splatter_gray_white.jpg"},
   {id:"blue_dot",n:"Blue Splatter",p:0,img:"splatter_blue.jpg"}
  ]}]},{t:"Extras",s:"USB-C port, rumble, touchpad and button switches.",g:[
  {id:"usbc",t:"USB-C port",
   show:c=>c.sel.board==="stock"&&c.sel.shell_f!=="soft",
   opts:[{id:"yes",n:"USB-C port",p:21,d:"Replaces the micro-USB port."}]},
  {id:"rumble",t:"Remove rumble",
   show:c=>c.sel.board==="stock",
   opts:[{id:"yes",n:"Yes",p:10}]},
  {id:"add_rumble",t:"Rumble",
   show:c=>["fb1k","hs2"].includes(c.sel.board),
   opts:[{id:"yes",n:"Add rumble",p:5,d:"Installs rumble motors."}]},
  {id:"tpad",t:"Touchpad",
   show:c=>["fb8k","hs2"].includes(c.sel.board),
   opts:[{id:"yes",n:"Capacitive touchpad",p:20,d:"Enables touch input on the touchpad (swiping and tapping)."}]},
  {id:"tpsw",t:"Touchpad click switch",req:true,compact:true,opts:[
   {id:"stock",n:"Stock",p:0},
   {id:"mouse",n:"Default Size Switch",p:15,img:"./default_size_switch.jpg"}]},
  {id:"menusw",t:"Share&Option",req:true,compact:true,opts:[
   {id:"stock",n:"Stock",p:0},
   {id:"mouse",n:"Default Size Switch",p:25,img:"./default_size_switch.jpg"}]},
  {id:"pssw",t:"PS Button",req:true,compact:true,opts:[
   {id:"stock",n:"Stock",p:0},
   {id:"mouse",n:"Tactile Switch",p:15,img:"./ps_4pin_tact_switch.jpg"}]}]},
 {t:"Trigger & bumper",s:"Choose the trigger and bumper setup.",g:[
  {id:"trg",t:"Trigger",req:true,compact:true,opts:[
   {id:"stock",n:"Stock",p:0,show:c=>c.sel.board==="hs2"},
   {id:"fast",n:"Default Size Switch",p:35,img:"./default_size_switch.jpg"},
   {id:"full",n:"Full-Size Microswitch",p:50,img:"./full_size_microswitch.png"}]},
  {id:"bmp",t:"Bumper",req:true,compact:true,opts:[
   {id:"stock",n:"Stock",p:0},
   {id:"fast",n:"Default Size Switch",p:35,img:"./default_size_switch.jpg"},
   {id:"full",n:"Full-Size Microswitch",p:50,img:"./full_size_microswitch.png"}]}]},
 {t:"Face buttons & D-Pad",s:"Choose the face button and D-Pad setup.",g:[
  {id:"fbtn",t:"Face buttons",req:true,compact:true,opts:[
   {id:"stock",n:"Stock",p:0},
   {id:"mouse",n:"Default Size Switch",p:30,img:"./default_size_switch.jpg"},
   {id:"full",n:"Full-Size Microswitch",p:45,img:"./full_size_microswitch.png"}]},
  {id:"dpbtn",t:"D-Pad",req:true,compact:true,opts:[
   {id:"stock",n:"Stock",p:0},
   {id:"mouse",n:"Default Size Switch",p:30,img:"./default_size_switch.jpg"},
   {id:"full",n:"Full-Size Microswitch",p:45,img:"./full_size_microswitch.png"}]}
 ]},
 {t:"Analog sticks",s:"Choose the left and right stick separately, each with its own tension, plus caps.",g:[
  {id:"stick_l",t:"Left stick",req:true,opts:[
   {id:"alps",n:"Stock ALPS Stick",p:0},
   {id:"ds13",n:"DS13MAX Stick",p:10,d:"Slightly lighter damping, about 20% below stock ALPS, with even resistance around the center."},
   {id:"js13",n:"JS13PRO+ Stick",p:10,d:"Slightly firmer damping, close to stock ALPS, with slight variation in resistance around the center."}]},
  {id:"tension_l",t:"Left stick tension",show:c=>!!c.sel.stick_l,compact:true,opts:
   [{id:"d0",n:"Stock",p:0}].concat([20,30,40].map(v=>({id:"d"+v,n:"-"+v+"%",p:10})))},
  {id:"stick_r",t:"Right stick",req:true,opts:[
   {id:"alps",n:"Stock ALPS Stick",p:0},
   {id:"ds13",n:"DS13MAX Stick",p:10,d:"Slightly lighter damping, about 20% below stock ALPS, with even resistance around the center."},
   {id:"js13",n:"JS13PRO+ Stick",p:10,d:"Slightly firmer damping, close to stock ALPS, with slight variation in resistance around the center."}]},
  {id:"tension_r",t:"Right stick tension",show:c=>!!c.sel.stick_r,compact:true,opts:
   [{id:"d0",n:"Stock",p:0}].concat([20,30,40].map(v=>({id:"d"+v,n:"-"+v+"%",p:10})))},
  {id:"caps",t:"Stick caps",req:true,opts:[
   {id:"stock",n:"Stock",p:0},
   {id:"lj",n:"Lead Joy Magic Cap 2.0",p:20,img:"leadjoy_magic_cap.jpg"},
   {id:"zd",n:"ZD stick Cap",p:20,img:"zd_stick_cap.jpg"}]}]},
 {t:"Rear button",s:"Choose how many rear buttons you want, their positions, switch force, and cap.",g:[
  {id:"pad",t:"Rear Button Quantity",req:true,
   note:"Choose 2, 4, or 6 rear buttons (or None).",
   opts:[{id:"n0",n:"None",p:0},{id:"n2",n:"Two",p:30},{id:"n4",n:"Four",p:40},{id:"n6",n:"Six",p:50}]},
  {id:"padpos",t:"Rear Button Position",multi:true,show:c=>!!c.sel.pad&&c.sel.pad!=="n0",
   max:c=>rearQty(c)/2,
   note:c=>`Each position is a pair of buttons. Choose ${rearQty(c)/2} position${rearQty(c)/2>1?"s":""} using the numbers in the photo. You will then pick the switch and cap for each position below.`,
   img:"./paddle_positions.jpg",
   opts:[{id:"p34",n:"Position (3+4)",p:0,d:"Inner pair: left inner + right inner."},
         {id:"p56",n:"Position (5+6)",p:0,d:"Outer pair: left outer + right outer."},
         {id:"p78",n:"Position (7+8)",p:0,d:"Grip pair: left grip + right grip."}]},
  {id:"padsw",t:"Rear Button Switch",req:c=>!!c.sel.pad&&c.sel.pad!=="n0",show:c=>!!c.sel.pad&&c.sel.pad!=="n0",
   opts:[
    {id:"b3f4050",n:"Light Click Tension (1.25N)",p:0,img:"./B3F_4050_web(640x640).jpg",d:"Lighter, faster click."},
    {id:"b3f4055",n:"Firmer Click Tension (2.55N)",p:0,img:"./B3F_4055_web(640x640).jpg",d:"Firmer, more deliberate click."}
   ]},
  {id:"padcap",t:"Rear Button Cap",req:c=>!!c.sel.pad&&c.sel.pad!=="n0",show:c=>!!c.sel.pad&&c.sel.pad!=="n0",default:"dotted",
   opts:[
    {id:"dotted",n:"Anti-Slip Dotted Button",p:0,img:"./bbc_rearbutton.png",d:"Textured anti-slip tactile rear button cap."},
    {id:"dsepaddle",n:"DSE-Style Paddle",p:0,img:"./dse_rearbutton.png",d:"Ergonomic DSE-style rear paddle."},
    {id:"extround",n:"EXT Textured Round Button",p:0,img:"./ext_rearbutton.png",d:"Textured round rear button cap."},
    {id:"blade",n:"Blade Paddle",p:0,img:"./blade_rearbutton.png",d:"Slim blade-style rear paddle."},
    {id:"bean",n:"Anti-Slip Bean Button",p:0,img:"./bean_rearbutton.png",d:"Ergonomic bean-shaped textured rear button cap."}
   ]}]}
];

// Rear buttons: each chosen position pair gets its own switch and cap selection.
(function(){
  const PAIRS=[["p34","3+4"],["p56","5+6"],["p78","7+8"]];
  const st=STEPS[STEPS.length-1];
  const tplSw=st.g.find(g=>g.id==="padsw"), tplCap=st.g.find(g=>g.id==="padcap");
  const out=st.g.filter(g=>g.id!=="padsw"&&g.id!=="padcap");
  const pp=out.find(g=>g.id==="padpos"); if(pp) pp.compact=true;
  PAIRS.forEach(([pid,lab])=>{
    const show=c=>(c.sel.padpos||[]).includes(pid);
    out.push({...tplSw,id:"padsw_"+pid,t:"Rear Button Switch (Position "+lab+")",req:show,show,compact:true});
    out.push({...tplCap,id:"padcap_"+pid,t:"Rear Button Cap (Position "+lab+")",req:show,show,compact:true});
  });
  st.g=out;
})();

const sel = {};
let cur = 0;
let mode = "custom";
// HS1 remains disabled until the server returns a verified inventory count.
let hs1InventoryState = "loading";
let prebuildColor = "";
let prebuildStick = "";
let prebuildCap = "";
const PREBUILD_PRICE = 330;
const PREBUILD_CAPS = [
 {id:"stock",n:"PS5 Stock"},
 {id:"lj",n:"Lead Joy Magic Cap 2.0"},
 {id:"zd",n:"ZD Stick Cap"}
];
const PREBUILD_STICKS = [
 {id:"stock",n:"Stock ALPS"},
 {id:"js13pro",n:"JS13Pro+"},
 {id:"ds13pro",n:"DS13Pro+"}
];
const PREBUILD_COLORS = [
 {id:"black",n:"Black"},
 {id:"white",n:"White"},
 {id:"wine",n:"Wine Red"},
 {id:"alpine",n:"Alpine Green"},
 {id:"orange",n:"Orange"}
];
const PREBUILD_SPECS = [
 ["Board", "Hyper Strike 2 (HS2)"],
 ["Shell", "Soft Touch"],
 ["Face buttons & D-Pad", "Smart Switch"],
 ["Bumpers and triggers", "Smart Switch"],
];
const $ = s => document.querySelector(s);
const EXCHANGE_RATES = {USD:1,CAD:1}; // prices are already in CAD
const CURRENCY_SYMBOLS = {USD:"$",CAD:"CA$"};
const currency = "CAD";
const formatAmount = n => Number.isInteger(n) ? String(n) : n.toFixed(2);
const roundCAD = n => Math.round(Number(n)*100)/100;
const formatCADAmount = n => CURRENCY_SYMBOLS.CAD + formatAmount(Number(n));
const fmtCAD = n => formatCADAmount(roundCAD(n));
const roundCurrency = n => Math.round(n*100)/100;
const fmt = n => CURRENCY_SYMBOLS[currency] + formatAmount(roundCurrency(Number(n)*EXCHANGE_RATES[currency]));
const ctx = () => ({sel});
const GROUPS = STEPS.flatMap((s,i)=>s.g.map(g=>({...g,step:i})));
const visible = g => (!g.show || g.show(ctx())) && visOpts(g).length>0;
const visOpts = g => g.opts.filter(o=>!o.show || o.show(ctx()));
const picked = g => g.multi ? (sel[g.id]||[]) : (sel[g.id]?[sel[g.id]]:[]);

function prune(){
  GROUPS.forEach(g=>{
    const ok = new Set(visible(g)?visOpts(g).map(o=>o.id):[]);
    if(g.multi){ sel[g.id]=(sel[g.id]||[]).filter(id=>ok.has(id)); if(g.max && visible(g)) sel[g.id]=sel[g.id].slice(0,g.max(ctx())); }
    else if(sel[g.id] && !ok.has(sel[g.id])) delete sel[g.id];
    if(!g.multi && !sel[g.id] && g.default && visible(g) && ok.has(g.default)) sel[g.id]=g.default;
  });
}
const isReq = g => typeof g.req==="function" ? g.req(ctx()) : g.req;
const descOf = o => typeof o.d==="function" ? o.d(ctx()) : o.d;
function stepDone(i){ return STEPS[i].g.filter(visible).every(g=>(!isReq(g)||sel[g.id])&&(g.id!=="padpos"||picked(g).length===rearQty(ctx())/2)); }

function renderPrebuild(){
  const colorBtns = PREBUILD_COLORS.map(c=>{
    const on = prebuildColor===c.id;
    return `<div><button class="opt" aria-pressed="${on}" data-pb-color="${c.id}"><span class="n"><span>${c.n}</span><span class="p">Free</span></span></button></div>`;
  }).join("");
  const stickBtns = PREBUILD_STICKS.map(s=>{
    const on = prebuildStick===s.id;
    return `<div><button class="opt" aria-pressed="${on}" data-pb-stick="${s.id}"><span class="n"><span>${s.n}</span><span class="p">Free</span></span></button></div>`;
  }).join("");
  const capBtns = PREBUILD_CAPS.map(c=>{
    const on = prebuildCap===c.id;
    return `<div><button class="opt" aria-pressed="${on}" data-pb-cap="${c.id}"><span class="n"><span>${c.n}</span><span class="p">Free</span></span></button></div>`;
  }).join("");
  const specRows = PREBUILD_SPECS.map(([k,v])=>{
    const val = (k==="Shell" && prebuildColor) ? `${v} (${PREBUILD_COLORS.find(x=>x.id===prebuildColor).n})` : v;
    return `<div class="inc-row"><span>${k}</span><span>${val}</span></div>`;
  }).join("");
  $("#tabs").style.display = "none";
  $("#stage").innerHTML = `<h2>Hyper Strike 2 (HS2) Pre-built</h2>
    <p class="sub">Ready-to-build Hyper Strike 2 (HS2) with Soft Touch shell (${fmt(PREBUILD_PRICE)}). Choose your shell color, joystick module, and stick caps below.</p>
    <fieldset><legend>Soft Touch color<span class="tag">Required</span></legend><div class="grid row">${colorBtns}</div></fieldset>
    <fieldset><legend>Joystick module<span class="tag">Required</span></legend><div class="grid row">${stickBtns}</div></fieldset>
    <fieldset><legend>Stick caps<span class="tag">Required</span></legend><div class="grid row">${capBtns}</div></fieldset>
    <div class="inc-card"><h3>Included in every build</h3>${specRows}</div>`;
}

function renderStage(){
  if(mode==="prebuild"){ renderPrebuild(); return; }
  $("#tabs").style.display = "";
  const s = STEPS[cur];
  let h = `<h2>Step ${cur+1} of ${STEPS.length}: ${s.t}</h2><p class="sub">${s.s}</p>`;
  s.g.filter(visible).forEach(g=>{
    h += `<fieldset><legend>${g.t}<span class="tag">${isReq(g)?"Required":g.multi?"Choose any":"Optional"}</span></legend>`;
    const gNote = typeof g.note==="function" ? g.note(ctx()) : g.note;
    if(gNote) h += `<p class="note">${gNote}</p>`;
    if(g.img) h += `<img class="gimg" src="${g.img}" alt="${g.t}">`;
    h += `<div class="grid${g.compact?" row":""}${g.id.startsWith("padcap_")?" cap-grid":""}">`;
    visOpts(g).forEach(o=>{
      const on = picked(g).includes(o.id);
      const isLiveHS1 = g.id === "board" && o.id === "hs1";
      const inventoryUnverified = isLiveHS1 && hs1InventoryState !== "ready";
      const outOfStock = o.stock === 0 && (!isLiveHS1 || hs1InventoryState === "ready");
      const hasStockLeft = Number.isInteger(o.stock) && o.stock > 0 && (!isLiveHS1 || hs1InventoryState === "ready");
      const disabled = outOfStock || inventoryUnverified;
      const stockMessage = isLiveHS1 && hs1InventoryState === "loading"
        ? "Checking stock…"
        : isLiveHS1 && hs1InventoryState === "unavailable"
          ? "Stock status unavailable"
          : "";
      h += `<div><button class="opt" aria-pressed="${on}" ${disabled?"disabled aria-disabled=\"true\"":""} data-g="${g.id}" data-o="${o.id}">
        ${o.img?`<img src="${o.img}" alt="${o.n}">`:""}<span class="n"><span>${o.n}</span>${g.id==="padpos"?"":`<span class="p ${outOfStock?"stock-status":""}">${outOfStock?"Out of stock":(o.p?"+"+fmt(o.p):"Free")}</span>`}</span>
        ${descOf(o)?`<span class="d">${descOf(o)}</span>`:""}
        ${inventoryUnverified?`<span class="stock-left ${hs1InventoryState === "loading" ? "stock-pending" : ""}" role="status">${stockMessage}</span>`:hasStockLeft?`<span class="stock-left">${o.stock} left</span>`:""}</button>`;
      h += `</div>`;
    });
    h += `</div></fieldset>`;
  });
  const last = cur===STEPS.length-1;
  h += `<div class="nav"><button class="btn ghost" id="prev" ${cur===0?"disabled":""}>Back</button>
        <button class="btn pri" id="next" ${stepDone(cur)?"":"disabled"}>${last?"Review order":"Next"}</button></div>`;
  $("#stage").innerHTML = h;
  $("#tabs").innerHTML = STEPS.map((x,i)=>`<button class="tab ${i===cur?"cur":stepDone(i)&&i<cur?"done":""}" data-s="${i}" aria-label="Step ${i+1}: ${x.t}" ${i===cur?'aria-current="step"':""}>${i+1}</button>`).join("");
}

function lines(){
  const out = [];
  GROUPS.forEach(g=>{
    if(!visible(g)) return;
    picked(g).forEach(id=>{
      const o = g.opts.find(x=>x.id===id); if(!o) return;
      out.push({g:g.id,o:id,label:`${g.t}: ${o.n}`,p:o.p});
    });
  });
  return out;
}

function renderSummary(){
  if(mode==="prebuild"){
    const colorObj = PREBUILD_COLORS.find(x=>x.id===prebuildColor);
    const stickObj = PREBUILD_STICKS.find(x=>x.id===prebuildStick);
    const capObj = PREBUILD_CAPS.find(x=>x.id===prebuildCap);
    const items = [
      `<li><span>Board: Hyper Strike 2 (HS2)</span><span>Included</span></li>`,
      `<li><span>Shell: Soft Touch</span><span>Included</span></li>`,
      colorObj ? `<li><span>Soft Touch color: ${colorObj.n}</span><span>Free</span></li>` : `<li class="empty">Select a Soft Touch color.</li>`,
      stickObj ? `<li><span>Joystick module: ${stickObj.n}</span><span>Free</span></li>` : `<li class="empty">Select a Joystick module.</li>`,
      capObj ? `<li><span>Stick caps: ${capObj.n}</span><span>Free</span></li>` : `<li class="empty">Select Stick caps.</li>`,
      `<li><span>Face buttons & D-Pad: Smart Switch</span><span>Included</span></li>`,
      `<li><span>Bumpers and triggers: Smart Switch</span><span>Included</span></li>`,
      `<li><span>Rear buttons: 2 Anti-Slip Dotted Button</span><span>Included</span></li>`
    ];
    $("#count").textContent = "(Pre-built)";
    $("#list").innerHTML = items.join("");
    $("#total").textContent = fmt(PREBUILD_PRICE);
    return {L:[{g:"prebuild",o:prebuildColor||"none",label:"Hyper Strike 2 (HS2) Pre-built",p:PREBUILD_PRICE}],total:PREBUILD_PRICE};
  }
  const L = lines(), total = L.reduce((a,b)=>a+b.p,0);
  $("#count").textContent = L.length ? `(${L.length} items)` : "";
  $("#list").innerHTML = L.length ? L.map(l=>`<li><span>${l.label}</span><span>${l.p?fmt(l.p):"Free"} <button data-rm="${l.g}|${l.o}" aria-label="Remove">×</button></span></li>`).join("") : `<li class="empty">Nothing selected yet.</li>`;
  const displayTotal = currency==="CAD" ? L.reduce((sum,l)=>sum+roundCurrency(l.p*EXCHANGE_RATES[currency]),0) : total*EXCHANGE_RATES[currency];
  $("#total").textContent = CURRENCY_SYMBOLS[currency]+formatAmount(roundCurrency(displayTotal));
  return {L,total};
}
function render(){ prune(); renderStage(); renderSummary(); }

document.addEventListener("click",e=>{
  const t = e.target.closest("button"); if(!t) return;
  const d = t.dataset;
  if(d.mode){
    mode = d.mode;
    $("#mode-custom").classList.toggle("active", mode==="custom");
    $("#mode-prebuild").classList.toggle("active", mode==="prebuild");
    $("#mode-custom").setAttribute("aria-selected", String(mode==="custom"));
    $("#mode-prebuild").setAttribute("aria-selected", String(mode==="prebuild"));
    render(); return;
  }
  if(d.pbColor){ prebuildColor = d.pbColor; render(); return; }
  if(d.pbStick){ prebuildStick = d.pbStick; render(); return; }
  if(d.pbCap){ prebuildCap = d.pbCap; render(); return; }
  if(d.s!==undefined){ cur=+d.s; renderStage(); return; }
  if(d.rm){ const [g,o]=d.rm.split("|"); const gr=GROUPS.find(x=>x.id===g);
    if(gr.multi) sel[g]=sel[g].filter(x=>x!==o); else delete sel[g]; render(); return; }

  if(d.o){
    const g = GROUPS.find(x=>x.id===d.g), on = picked(g).includes(d.o);
    if(g.multi){ let a = on ? sel[g.id].filter(x=>x!==d.o) : (sel[g.id]||[]).concat(d.o); if(g.max) while(a.length>g.max(ctx())) a.shift(); sel[g.id]=a; }
    else if(on){ if(!isReq(g)) delete sel[g.id]; }
    else sel[g.id]=d.o;
    render(); return;
  }
  if(t.id==="prev"){ cur--; renderStage(); scrollTo({top:0}); }
  if(t.id==="next"){
    if(cur<STEPS.length-1){ cur++; renderStage(); scrollTo({top:0}); }
    else $(".sum").scrollIntoView({behavior:"smooth"});
  }
});

const toast = m => { $("#toast").textContent=m; setTimeout(()=>$("#toast").textContent="",2500); };

render();

const PAYPAL_CLIENT_ID = "BAAZ-h20VJmdKE98IkcHpQv3eo57D8-ONdmIHnjFXa-COEn5r_ZP2bdOaqOJKCS9eOnsU0jbYLyyOWAK-o";
// 部署 worker.js 后，把下面的地址替换成你的 Cloudflare Worker 地址（例如 https://3axis-pay.你的子域名.workers.dev）
const WORKER_URL = "https://3axispaypalcheckout.three-axis-checkout.workers.dev";

async function refreshHS1Stock(){
  const board = STEPS[0].g.find(g => g.id === "board");
  const hs1 = board?.opts.find(o => o.id === "hs1");
  if (!hs1) return;

  hs1InventoryState = "loading";
  render();
  try {
    const res = await fetch(`${WORKER_URL}/inventory`, { cache: "no-store" });
    if (!res.ok) throw new Error(`Inventory endpoint returned HTTP ${res.status}.`);
    const data = await res.json();
    if (!Number.isInteger(data.hs1) || data.hs1 < 0) {
      throw new Error("Inventory response did not contain a valid HS1 count.");
    }
    hs1.stock = data.hs1;
    hs1InventoryState = "ready";
  } catch (err) {
    hs1InventoryState = "unavailable";
    console.warn("Could not refresh HS1 stock", err);
  } finally {
    render();
  }
}

const unitPrice = (cur, p) => Math.round(Number(p)*100)/100;
const cents = n => Math.round(n*100);

// The PayPal SDK is tied to one currency per load, so each currency gets its own namespace.
function loadPayPal(cur){
  return new Promise((resolve,reject)=>{
    const ns = "paypal_" + cur;
    if (window[ns]) return resolve(window[ns]);
    const el = document.createElement("script");
    el.src = "https://www.paypal.com/sdk/js?client-id=" + PAYPAL_CLIENT_ID + "&currency=" + cur + "&intent=capture&disable-funding=paylater";
    el.setAttribute("data-namespace", ns);
    el.onload = () => window[ns] ? resolve(window[ns]) : reject(new Error("PayPal SDK missing"));
    el.onerror = () => reject(new Error("PayPal SDK failed to load"));
    document.head.appendChild(el);
  });
}
let ppToken = 0;
async function mountPayPal(){
  const cur = currency, token = ++ppToken;
  $("#paypal-btn").innerHTML = "";
  let pp;
  try { pp = await loadPayPal(cur); } catch (err) { console.warn(err); return; }
  if (token !== ppToken) return;
  pp.Buttons({
    style: { layout: "vertical", shape: "rect", label: "pay" },
    createOrder: async () => {
      if (mode === "prebuild") {
        if (!prebuildColor || !prebuildStick || !prebuildCap) {
          toast("Select a Soft Touch color, Joystick module, and Stick caps first.");
          throw new Error("Incomplete build");
        }
      } else {
        const { L } = renderSummary();
        if (!L.length || !STEPS.every((_, i) => stepDone(i))) {
          toast("Finish all required steps first.");
          throw new Error("Incomplete build");
        }
        if (sel.board === "hs1") {
          const board = STEPS[0].g.find(g => g.id === "board");
          const hs1 = board?.opts.find(o => o.id === "hs1");
          if (hs1InventoryState !== "ready" || !hs1 || hs1.stock < 1) {
            toast(hs1InventoryState === "ready"
              ? "DS4 HyperStrike 1 is out of stock."
              : "Could not verify HS1 stock. Please refresh and try again.");
            throw new Error("HS1 inventory unavailable");
          }
        }
      }
      if (WORKER_URL.includes("YOUR-WORKER")) {
        toast("Please configure WORKER_URL first.");
        throw new Error("WORKER_URL not configured");
      }
      const res = await fetch(`${WORKER_URL}/create-order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(mode === "prebuild" ? { mode: "prebuild", prebuildColor, prebuildStick, prebuildCap, total: PREBUILD_PRICE } : { sel })
      });
      const data = await res.json();
      if (!res.ok || !data.id) {
        toast(data.error || "Could not create order.");
        throw new Error(data.error || "Create order failed");
      }
      return data.id;
    },
    onApprove: async (data) => {
      const res = await fetch(`${WORKER_URL}/capture-order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderID: data.orderID })
      });
      const d = await res.json();
      if (!res.ok || !d.id) {
        toast(d.error || "Payment capture failed.");
        throw new Error(d.error || "Capture failed");
      }
      const board = STEPS[0].g.find(g => g.id === "board");
      const hs1 = board?.opts.find(o => o.id === "hs1");
      if (d.inventoryStatus === "OUT_OF_STOCK") {
        if (hs1) {
          hs1.stock = Number.isInteger(d.stockRemaining) && d.stockRemaining >= 0 ? d.stockRemaining : 0;
        }
        hs1InventoryState = "ready";
        render();
        $("#toast").textContent = d.error || "Payment was captured, but HS1 stock ran out. Please contact us about a refund.";
      } else if (d.inventoryStatus === "UPDATE_FAILED") {
        // The payment may have completed while the inventory write failed; do not show a stale count.
        hs1InventoryState = "unavailable";
        render();
        $("#toast").textContent = d.error || "Payment was captured, but inventory needs attention. Please contact us.";
      } else if (d.status === "COMPLETED") {
        if (["UPDATED", "ALREADY_UPDATED"].includes(d.inventoryStatus)
            && Number.isInteger(d.stockRemaining) && d.stockRemaining >= 0) {
          if (hs1) hs1.stock = d.stockRemaining;
          hs1InventoryState = "ready";
          render();
        }
        $("#toast").textContent = "Payment received! PayPal order number: " + d.id + ". We'll contact you when your build is ready.";
      } else {
        $("#toast").textContent = "PayPal returned status " + (d.status || "UNKNOWN") + ". We'll confirm payment before starting your build.";
      }
    },
    onError: (err) => {
      const message = String(err);
      if (message.includes("Incomplete build") || message.includes("HS1 inventory unavailable")) return;
      toast("We could not confirm the payment. Check your PayPal activity before retrying, or contact us.");
    }
  }).render("#paypal-btn");
}
mountPayPal();
refreshHS1Stock();
</script>
</body>
</html>
