var mt="/local/flatwhite-home/photos";function ft(e){if(e)mt=e.replace(/\/$/,"")}function U(e){return`${mt}/${e}`}var gt=new Map,bt="flatwhite-photo-ratios";function vt(){try{return JSON.parse(localStorage.getItem(bt)||"{}")||{}}catch{return{}}}function wi(e,t){let i=vt();if(!Number.isFinite(t)||t<=0||i[e]===t)return;i[e]=t;try{localStorage.setItem(bt,JSON.stringify(i))}catch{}}function ce(e){let t=gt.get(e);if(!t)t=new Promise((i)=>{let n=new Image;n.onload=()=>{if(n.naturalWidth&&n.naturalHeight)wi(e,n.naturalWidth/n.naturalHeight);i(!0)},n.onerror=()=>i(!1),n.src=e}),gt.set(e,t);return t}function Pe(e){let t=vt()[e];return t>0?t:void 0}function Fe(e,t){e.style.aspectRatio=String(t),e.addEventListener("load",()=>{if(e.style.removeProperty("aspect-ratio"),!e.getAttribute("style"))e.removeAttribute("style")},{once:!0})}function Z(e,t,i){if(e.dataset.photo===t)return;e.dataset.photo=t;let n=Pe(t);if(e.hidden=!n,i)i.hidden=!!n;if(n)Fe(e,n),e.src=t;ce(t).then((a)=>{if(e.dataset.photo!==t)return;if(e.hidden=!a,i)i.hidden=a;if(!a)e.style.removeProperty("aspect-ratio"),e.removeAttribute("src");else if(e.getAttribute("src")!==t)e.src=t})}var Ce={micra:"Linea Micra",mini:"Linea Mini","mini-r":"Linea Mini R"};var Ie={cream:"Cream",black:"Black",white:"White",red:"Red",blue:"Blue (2026)",satin:"Satin metal (Micra)",grey:"Grey (Mini)",brushed:"Brushed stainless",stainless:"Stainless steel","light-blue":"Light blue",yellow:"Yellow"},Oe={micra:["cream","black","white","red","blue","satin","brushed"],mini:["stainless","black","white","red","light-blue","yellow"],"mini-r":["cream","black","white","red","blue","grey","brushed"]};function yt(e,t){if(e==="micra"||e==="mini"||e==="mini-r")return e;let i=t?.toLowerCase().replace(/[_-]+/g," ").trim()??"";if(/mini\s*r\b/.test(i))return"mini-r";return i.includes("mini")?"mini":"micra"}function ki(e,t){return Oe[e].includes(t)}function _i(e){return e==="mini"?"stainless":"cream"}function Be(e,t){return t&&ki(e,t)?t:_i(e)}var xt={steamPower:["switch","steam_boiler",["steam_boiler_enable","steam_boiler"]],steamLevel:["select","steam_level",["steam_temp_select","steam_level"]],coffeeTarget:["number","coffee_target_temperature",["coffee_temp","coffee_target_temperature"]],coffeeReady:["sensor","coffee_boiler_ready_time",["coffee_boiler_ready_time"]],steamReady:["sensor","steam_boiler_ready_time",["steam_boiler_ready_time"]],brewing:["binary_sensor","brewing_active",["brew_active","brewing_active"]],brewStart:["sensor","brewing_start_time",["brewing_start_time"]],water:["binary_sensor","water_tank_empty",["water_tank","water_tank_empty"]],shots:["sensor","total_coffees_made",["drink_stats_coffee","total_coffees_made"]]};function wt(e,t,i){let n=e.split(".").slice(1).join("."),a={};for(let s of Object.keys(xt)){let[d,l,p]=xt[s],c=t?i.filter((g)=>g.device_id===t&&!g.disabled_by&&g.entity_id.startsWith(d+".")&&p.some((f)=>g.unique_id?.endsWith("_"+f))):[],h=n?`${d}.${n}_${l}`:"",o=i.find((g)=>g.entity_id===h),u=!o||!o.disabled_by&&(!t||o.device_id===t);a[s]=c.length===1?c[0].entity_id:c.length>1||!u?"":h}return a}function ge(e){if(!e||e==="unavailable"||e==="unknown")return;let t=Date.parse(e);return Number.isFinite(t)?t:void 0}function ne(e){return!!e&&e!=="unavailable"&&e!=="unknown"}function We(e,t){let i=Math.max(0,Math.ceil((e-t)/1000));return i>=60?`${Math.ceil(i/60)} min`:`${i} s`}function Ve(e,t,i){if(e==="off")return"Off";if(e!=="on")return"Unavailable";if(t===void 0)return"On";return t>i?`Ready in ${We(t,i)}`:"Ready"}function kt(e,t){if(e===void 0||e>t)return;let i=Math.floor((t-e)/1000);return`${Math.floor(i/60).toString().padStart(2,"0")}:${(i%60).toString().padStart(2,"0")}`}function je(e){return e==="Ready"||e==="On"||e.startsWith("Ready in")?"ready":"inactive"}function _t(e){return e==="off"?"OK":e==="on"?"Refill needed":"Unavailable"}function r(e,t="",i){let n=document.createElement(e);if(t)n.className=t;if(i!==void 0)n.textContent=i;return n}function z(e){let t=document.createElement("ha-icon");return t.setAttribute("icon",e),t}function W(e,t,i,n="icon-button"){let a=r("button",n);return a.type="button",a.setAttribute("aria-label",e),a.title=e,a.append(z(t)),a.addEventListener("click",i),a}function J(e,t){if(t)e.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}function se(e){return!e||e==="unknown"||e==="unavailable"?"Unavailable":e.replace(/_/g," ").replace(/^./,(t)=>t.toUpperCase())}function O(e){return!!e&&e.connection?.connected!==!1}function ie(e,t){e.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:t},bubbles:!0,composed:!0}))}function Le(e){try{return JSON.parse(localStorage.getItem(e)||"{}")}catch{return{}}}function me(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}function fe(e){let t=e;if(!t||t.tagName!=="INPUT"||t.type!=="range")return;let i=Number(t.min||0),n=Number(t.max||100);t.style.setProperty("--v",`${Math.max(0,Math.min(100,(Number(t.value)-i)/(n-i||1)*100))}%`)}function Te(e){for(let t of e.querySelectorAll("input[type=range]"))fe(t)}function be(e,t=300){let i=0,n,a=0;return(s,d=!1)=>{if(a=s,n!==void 0)clearTimeout(n),n=void 0;let l=()=>{i=Date.now(),n=void 0,e(a)},p=t-(Date.now()-i);if(d||p<=0)l();else n=window.setTimeout(l,p)}}var Ue=new WeakMap;function E(e,t){if(e.textContent!==t)Ue.delete(e),e.textContent=t}function B(e,t,i){if(Ue.get(e)===t)return;e.replaceChildren(...i()),Ue.set(e,t)}function G(e,t,i){if(e.getAttribute(t)!==i)e.setAttribute(t,i)}function ee(e,t,i){if(e.style.getPropertyValue(t)!==i)e.style.setProperty(t,i)}var Et=':host{display:block;height:100%;min-height:328px;container-type:inline-size;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:var(--primary-text-color)}*{box-sizing:border-box}button,select{font:inherit}ha-card{height:100%;min-height:328px;border-radius:28px;display:grid;grid-template-rows:auto minmax(100px,1fr) auto auto;gap:14px;padding:22px;border:1px solid transparent;box-shadow:none;overflow:hidden}.signature.light{--fg:#29241f;--muted:#686057;--face:#f8f8ee;--well:#e8e4da;--line:#ded8ce;--success:#35834e;--warning:#9c6f0d;--danger:#9b342a}.signature.dark{--fg:#f5eadb;--muted:#c6b6a7;--face:#302621;--well:#514036;--line:#675344;--success:#80b88c;--warning:#e1ba69;--danger:#ffb4a5}.glass.light{--fg:#202a36;--muted:#546170;--face:#ffffffa8;--well:#ffffff7a;--line:#ffffffb3;--success:#287941;--warning:#966810;--danger:#a02f30}.glass.dark{--fg:#f6f8fb;--muted:#c0c9d7;--face:#253247a8;--well:#ffffff12;--line:#ffffff26;--success:#8bcb9a;--warning:#e6c16d;--danger:#ffb5ad}ha-card{background:var(--face);color:var(--fg);border-color:var(--line)}.glass{backdrop-filter:blur(24px)}header{display:flex;align-items:center;gap:10px}.heading{flex:1;min-width:0}h2{margin:0;font-size:25px;line-height:1.1;overflow-wrap:anywhere}.wordmark{display:block;width:148px;height:27px;background:var(--fg);mask:left center/contain no-repeat}.maker{display:block;width:80px;height:14px;margin-top:5px;background:var(--muted);mask:left center/contain no-repeat}.icon-button{border:1px solid var(--line);background:var(--well);color:var(--fg);height:38px;width:38px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;cursor:pointer}.settings{border-color:transparent;background:transparent;width:30px}.power.on{background:var(--fg);color:var(--face)}ha-icon{--mdc-icon-size:19px}button:disabled{opacity:.4;cursor:default}button:focus-visible,select:focus-visible{outline:3px solid var(--fg);outline-offset:3px}.body{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:center;min-height:0}.read{min-width:0}.status{font-size:18px;font-weight:650;letter-spacing:-.025em;line-height:1.2}.detail{color:var(--muted);font-size:12px;margin-top:4px;line-height:1.3}.detail:empty{display:none}.reading{display:flex;align-items:baseline;margin-top:20px;font-variant-numeric:tabular-nums;white-space:nowrap}.value{font-size:48px;line-height:1;letter-spacing:-.04em;font-weight:500}.unit{font-size:25px;letter-spacing:-.025em}.caption{font-size:12px;color:var(--muted);margin-top:7px}.photo{width:100%;height:100%;max-height:190px;min-height:0;object-fit:contain}.controls{display:grid;gap:9px}.control-row{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px}.segmented{display:flex;border-radius:24px;background:var(--well);border:1px solid var(--line);padding:3px}.segment{height:33px;min-width:38px;padding:0 10px;background:transparent;color:var(--fg);border:0;border-radius:20px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer}.segment.selected{background:var(--fg);color:var(--face)}.segment+.segment{margin-left:2px}footer{display:flex;justify-content:space-between;gap:12px}.indicator{display:flex;align-items:center;gap:6px;font-size:11px;color:var(--muted)}.dot{height:6px;width:6px;border-radius:50%;background:var(--muted)}.dot[data-state=ready]{background:var(--success)}.dot[data-state=waiting]{background:var(--warning)}.error{font-size:12px;color:var(--danger);margin:0}dialog{color:var(--primary-text-color,#253042);background:var(--card-background-color,#fff);border:1px solid var(--divider-color,#d4dae2);border-radius:24px;padding:24px;width:min(360px,calc(100vw - 32px));box-shadow:0 16px 60px #0003}dialog::backdrop{background:#10182766;backdrop-filter:blur(8px)}.sheet-header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:20px}h3{font-size:18px;margin:0}.sheet-header .icon-button{color:inherit;border-color:var(--divider-color,#ddd);background:transparent}label{display:grid;gap:7px;margin-top:16px;font-size:13px;font-weight:600}select{width:100%;padding:11px 12px;border-radius:12px;border:1px solid var(--divider-color,#c7ced8);background:var(--secondary-background-color,#f4f6f9);color:inherit;font-weight:400}.sheet-note{font-size:12px;line-height:1.5;color:var(--secondary-text-color,#606b78);margin-bottom:0}@container(min-width:500px){.controls{grid-template-columns:1fr 1fr;gap:26px}.value{font-size:58px}.status{font-size:22px}.photo{max-height:200px}}@container(max-width:320px){ha-card{padding:16px;gap:12px}.wordmark{width:128px;height:24px}.settings{width:24px}.value{font-size:38px}.status{font-size:16px}.segment{min-width:30px;padding:0 7px}.photo{max-height:155px}.maker{display:none}}@media(prefers-reduced-motion:no-preference){button{transition:background .18s,color .18s,opacity .18s}.dot{transition:background .2s}}\n\n/* Text fallbacks when no wordmark/logo files are supplied. */\nh2:not(.wordmark){font-size:24px;font-weight:650;letter-spacing:-.025em}\n.maker:not(.logo){width:auto;height:auto;background:none;mask:none;-webkit-mask:none;font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}\n.photo[hidden]{display:none}\n\n/* Polish: a bigger machine fills the card\'s middle, and no label under 12px. */\n.photo{max-height:250px}\n.indicator{font-size:12px}\n.maker:not(.logo){font-size:12px}\n';var V=`/*
 * Flatwhite Liquid Glass: the shared material, appended after every card's own CSS.
 * Glass is a lens over the backdrop: blur + saturation, a faint body tint,
 * and a specular rim that is brightest where the light comes from (top-left).
 */

.light, .glass.light, .signature.light {
  --fg: #12161d;
  --muted: #434b58;
  --glass: rgba(255, 255, 255, .46);
  --glass-strong: rgba(255, 255, 255, .7);
  --well: rgba(255, 255, 255, .42);
  --well-hover: rgba(255, 255, 255, .62);
  --raised: rgba(255, 255, 255, .86);
  --rim: rgba(255, 255, 255, .95);
  --rim-soft: rgba(255, 255, 255, .5);
  --rim-low: rgba(255, 255, 255, .2);
  --drop: rgba(70, 20, 10, .32);
  --contact: rgba(60, 20, 10, .16);
  --thick: rgba(255, 255, 255, .16);
  --spec: rgba(255, 255, 255, .42);
  --sheen: rgba(255, 255, 255, .18);
  --bevel-hi: rgba(255, 255, 255, .95);
  --bevel-lo: rgba(40, 30, 20, .1);
  --reflect: rgba(255, 255, 255, .22);
  --border: rgba(255, 255, 255, .55);
  --panel: var(--glass);
  --track: rgba(20, 26, 36, .1);
  --slider: #ffffff;
  --active: #ffb648;
  --active-fg: #2b1a02;
  --glow: rgba(255, 170, 60, .55);
  --primary: #12161d;
  --primary-fg: #ffffff;
  --focus: #0a6cdf;
  --ok: #1f7a3d;
  --warn: #a3321f;
  --water: #2f7fe0;
  --map: rgba(255, 255, 255, .3);
  --face: var(--glass);
  --line: var(--rim-low);
  --success: #1f7a3d;
  --warning: #8a5d05;
  --danger: #a3321f;
  --wheel: #23272d;
  --shadow: rgba(0, 0, 0, .18);
}

.dark, .glass.dark, .signature.dark {
  --fg: #faf3ec;
  --muted: rgba(240, 226, 212, .72);
  --glass: rgba(40, 29, 23, .5);
  --glass-strong: rgba(66, 50, 41, .66);
  --well: rgba(255, 238, 220, .09);
  --well-hover: rgba(255, 238, 220, .16);
  --raised: rgba(255, 236, 216, .2);
  --rim: rgba(255, 255, 255, .42);
  --rim-soft: rgba(255, 255, 255, .2);
  --rim-low: rgba(255, 255, 255, .09);
  --drop: rgba(0, 0, 0, .55);
  --contact: rgba(0, 0, 0, .4);
  --thick: rgba(255, 255, 255, .05);
  --spec: rgba(255, 255, 255, .13);
  --sheen: rgba(255, 255, 255, .05);
  --bevel-hi: rgba(255, 255, 255, .38);
  --bevel-lo: rgba(0, 0, 0, .35);
  --reflect: rgba(255, 255, 255, .1);
  --border: rgba(255, 255, 255, .14);
  --panel: var(--glass);
  --track: rgba(255, 236, 216, .13);
  --slider: rgba(255, 255, 255, .92);
  --active: #ffbf5e;
  --active-fg: #2b1a02;
  --glow: rgba(255, 176, 70, .45);
  --primary: #faf3ec;
  --primary-fg: #24170f;
  --focus: #7cb6ff;
  --ok: #7fd39a;
  --warn: #ffab98;
  --water: #7ab6ff;
  --map: rgba(255, 255, 255, .06);
  --face: var(--glass);
  --line: var(--rim-low);
  --success: #7fd39a;
  --warning: #f1c56f;
  --danger: #ffab98;
  --wheel: #0f1216;
  --shadow: rgba(0, 0, 0, .45);
}

/* The panel material: a slab of glass lit by one light (see light.ts).
 * Layers, back to front: tinted lens (blur + saturation) → edge thickness glow → specular
 * hotspot where the light falls (::after) → rim brightest on the side facing the light (::before).
 * Shadows fall away from the light: a tight contact shadow and a wide, soft ambient one. */
.tv, .vacuum, .dishwasher, .printer, .network, .energy, .tesla, .weather, ha-card.coffee {
  position: relative;
  isolation: isolate;
  color: var(--fg);
  background: var(--glass);
  -webkit-backdrop-filter: blur(26px) saturate(190%) brightness(1.04);
  backdrop-filter: blur(26px) saturate(190%) brightness(1.04);
  border: 0;
  border-radius: 34px;
  box-shadow:
    inset 0 0 0 1px var(--rim-low),
    inset calc(var(--sx, 0) * 2.5px) calc(var(--sy, 1) * 2.5px) 2px -1px var(--bevel-hi),
    inset calc(var(--sx, 0) * -3px) calc(var(--sy, 1) * -3px) 6px -2px var(--bevel-lo),
    inset 0 0 26px var(--thick),
    calc(var(--sx, 0) * 4px) calc(var(--sy, 1) * 4px + 3px) 8px -2px var(--contact),
    calc(var(--sx, 0) * 16px) calc(var(--sy, 1) * 16px + 12px) 26px -10px var(--contact),
    calc(var(--sx, 0) * 34px) calc(var(--sy, 1) * 34px + 30px) 70px -20px var(--drop);
}
.tv::before, .vacuum::before, .dishwasher::before, .printer::before, .network::before, .energy::before, .tesla::before, .weather::before, ha-card.coffee::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1.6px;
  background: conic-gradient(from calc(var(--ang, 315deg) - 90deg),
    var(--rim-low) 0deg, var(--rim) 62deg, var(--rim) 118deg, var(--rim-low) 175deg,
    transparent 215deg, var(--rim-low) 290deg, var(--rim-soft) 330deg, var(--rim-low) 360deg);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
  z-index: 3;
}
.tv::after, .vacuum::after, .dishwasher::after, .printer::after, .network::after, .energy::after, .tesla::after, .weather::after, ha-card.coffee::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  z-index: 0;
  background:
    radial-gradient(440px circle at var(--px, 20%) var(--py, -30%), var(--spec) 0%, transparent 60%),
    linear-gradient(180deg, var(--sheen) 0%, transparent 34%);
  mix-blend-mode: normal;
}
.tv > *, .vacuum > *, .dishwasher > *, .printer > *, .network > *, .energy > *, .tesla > *, .weather > *, ha-card.coffee > * { position: relative; z-index: 1; }
.tv > .error, .vacuum > .error, .dishwasher > .error, .printer > .error, .tesla > .error { position: relative; }

/* Product photos stand on a faint glossy floor. They never move. */
.car img, .dishwasher .product {
  -webkit-box-reflect: below 2px linear-gradient(transparent 80%, var(--reflect));
}

/* Wells, chips and segmented groups: glass on glass, lighter and flatter. */
.chip, .program, .app, .modes, .options, .source, .secondary, .segmented {
  box-shadow: inset 0 0 0 1px var(--rim-low), inset 0 1px 0 var(--rim-low);
}
.chip, .program, .app, .source, .secondary { background: var(--well); }
.program, .app, .chip { border-radius: 999px; }
@media (hover: hover) { .program:hover:not(:disabled), .app:hover:not(:disabled), .secondary:hover:not(:disabled) { background: var(--well-hover); } }
.program.selected, .app.selected {
  background: var(--active); color: var(--active-fg);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .55), 0 6px 18px -8px var(--glow);
}
.modes, .options { background: var(--well); border-radius: 999px; }
.options { border-radius: 24px; }
.mode, .option { border-radius: 999px; }
.mode.selected, .option.selected { background: var(--raised); color: var(--fg); box-shadow: inset 0 1px 0 var(--rim-soft), 0 4px 12px -6px var(--drop); }
.source { border-radius: 999px; }

/* Round glass buttons. */
.round, .power, .icon-button {
  border: 0;
  background: var(--well);
  color: var(--fg);
  box-shadow: inset 0 1px 0 var(--rim-soft), inset 0 0 0 1px var(--rim-low);
}
@media (hover: hover) { .round:hover:not(:disabled), .power:hover:not(:disabled), .icon-button:hover:not(:disabled) { background: var(--well-hover); } }
.power.active, .power.on {
  background: var(--active); color: var(--active-fg);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .6), 0 8px 22px -8px var(--glow);
}

/* Capsule buttons. */
.primary, .secondary { border-radius: 999px; }
.primary { box-shadow: inset 0 1px 0 rgba(255, 255, 255, .22), 0 10px 22px -12px var(--drop); }

/* Pill sliders: a thick capsule that fills, no thumb. --v is kept in sync by fillRanges(). */
input[type=range] {
  -webkit-appearance: none;
  appearance: none;
  height: var(--h, 30px);
  border-radius: 999px;
  margin: 0;
  cursor: pointer;
  background: linear-gradient(90deg, var(--fill, var(--slider)) 0 var(--v, 0%), var(--track) var(--v, 0%) 100%);
  box-shadow: inset 0 0 0 1px var(--rim-low), inset 0 1px 2px rgba(0, 0, 0, .06);
  accent-color: var(--fg);
}
input[type=range]::-webkit-slider-runnable-track { height: var(--h, 30px); background: transparent; border: 0; }
input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 2px; height: var(--h, 30px); background: transparent; border: 0; box-shadow: none; }
input[type=range]::-moz-range-track { height: var(--h, 30px); background: transparent; border: 0; }
input[type=range]::-moz-range-thumb { width: 0; height: 0; border: 0; background: transparent; }

h2 { letter-spacing: -.022em; }
::selection { background: var(--active); color: var(--active-fg); }

@media (prefers-reduced-motion: no-preference) {
  .round, .power, .icon-button, .chip, .program, .app, .option, .mode, .primary, .secondary {
    transition: background-color .25s cubic-bezier(.2, .8, .2, 1), color .25s, box-shadow .35s cubic-bezier(.2, .8, .2, 1), transform .2s;
  }
  button:active:not(:disabled) { transform: scale(.96); }
}

/* Accessibility settings (System Settings → Accessibility → Display).
 * Reduce transparency: the glass turns frosted-solid, so text never sits on a busy backdrop.
 * Increase contrast: near-solid panels, darker secondary text and a defined edge. */
@media (prefers-reduced-transparency: reduce) {
  .light, .glass.light, .signature.light { --glass: rgba(246, 242, 237, .97); --glass-strong: rgba(250, 247, 243, .98); --well: rgba(20, 26, 36, .05); }
  .dark, .glass.dark, .signature.dark { --glass: rgba(41, 30, 24, .97); --glass-strong: rgba(48, 36, 29, .98); --well: rgba(255, 255, 255, .06); }
  .tv, .vacuum, .dishwasher, .printer, .network, .energy, .tesla, .weather, ha-card.coffee { -webkit-backdrop-filter: none; backdrop-filter: none; }
}
@media (prefers-contrast: more) {
  .light, .glass.light, .signature.light { --glass: rgba(255, 255, 255, .95); --glass-strong: #fff; --muted: #2a313b; --rim-low: rgba(18, 22, 29, .38); }
  .dark, .glass.dark, .signature.dark { --glass: rgba(30, 22, 18, .96); --glass-strong: rgba(38, 28, 23, .98); --muted: #ece2d8; --rim-low: rgba(255, 255, 255, .5); }
}
`;class ve extends HTMLElement{root=this.attachShadow({mode:"open"});config={entity:""};data;registry=[];registryLoaded=!1;loadingRegistry=!1;preferences={};pending=!1;error="";timer;nodes={};levels=[];modelSelect;finishSelect;styleSelect;sheet;setConfig(e){if(!e.entity?.startsWith("switch."))throw Error("Select the La Marzocco power switch.");let t=this.config.entity!==e.entity;if(this.config={...e},t)this.preferences=Le("flatwhite-coffee:"+e.entity),this.registryLoaded=!1,this.registry=[];this.ensureDOM(),this.update()}set hass(e){this.data=e,this.ensureDOM(),this.loadRegistry(),this.update()}get hass(){return this.data}connectedCallback(){this.ensureDOM(),this.update()}disconnectedCallback(){if(this.timer)clearInterval(this.timer);this.timer=void 0}getCardSize(){return 7}getGridOptions(){return{columns:12,rows:6,min_columns:6,min_rows:5}}static getStubConfig(e){return{entity:Object.keys(e.states).find((t)=>t.startsWith("switch.")&&/lmlm|coffee_machine/.test(t))||"switch.coffee_machine",model:"auto",finish:"cream",style:"signature"}}async loadRegistry(){if(this.registryLoaded||this.loadingRegistry||!this.data?.callWS)return;this.loadingRegistry=!0;try{this.registry=await this.data.callWS({type:"config/entity_registry/list"}),this.registryLoaded=!0}catch{this.registryLoaded=!0}finally{this.loadingRegistry=!1,this.update()}}get deviceId(){return this.registry.find((e)=>e.entity_id===this.config.entity)?.device_id||this.data?.entities?.[this.config.entity]?.device_id}get model(){return yt(this.preferences.model||this.config.model||"auto",this.data?.devices?.[this.deviceId||""]?.model)}get finish(){return Be(this.model,this.preferences.finish||this.config.finish)}get cardStyle(){return this.preferences.style||this.config.style||"signature"}get bindings(){return wt(this.config.entity,this.deviceId,this.registry)}entity(e){return this.data?.states[e]}get key(){return"flatwhite-coffee:"+this.config.entity}ensureDOM(){if(this.nodes.card)return;let e=r("style");e.textContent=Et+V,this.root.append(e);let t=r("ha-card","coffee");this.nodes.card=t,this.root.append(t);let i=r("header"),n=r("div","heading"),a=r("h2");this.nodes.title=a,n.append(a);let s=r("span","maker");s.setAttribute("role","img"),s.setAttribute("aria-label","La Marzocco"),s.textContent="La Marzocco",ce(U("la-marzocco.svg")).then((y)=>{if(!y)return;s.textContent="",s.classList.add("logo"),s.style.maskImage=`url("${U("la-marzocco.svg")}")`}),n.append(s),i.append(n);let d=W("Machine appearance","mdi:dots-horizontal",()=>this.openSettings(),"icon-button settings");i.append(d),this.nodes.power=W("Turn machine on","mdi:power",()=>void this.power(),"icon-button power"),i.append(this.nodes.power),t.append(i);let l=r("div","body"),p=r("div","read");this.nodes.status=r("div","status"),this.nodes.status.setAttribute("role","status"),this.nodes.detail=r("div","detail");let c=r("div","reading");this.nodes.value=r("span","value","—"),this.nodes.unit=r("span","unit"),c.append(this.nodes.value,this.nodes.unit),this.nodes.caption=r("div","caption","Coffee target"),p.append(this.nodes.status,this.nodes.detail,c,this.nodes.caption),this.nodes.photo=r("img","photo"),l.append(p,this.nodes.photo),t.append(l);let h=r("div","controls"),o=r("div","control-row");this.nodes.tempLabel=r("span","","Temperature");let u=r("div","segmented");this.nodes.lower=W("Lower coffee target","mdi:minus",()=>void this.temperature(-1),"segment"),this.nodes.raise=W("Raise coffee target","mdi:plus",()=>void this.temperature(1),"segment"),u.append(this.nodes.lower,this.nodes.raise),o.append(this.nodes.tempLabel,u);let g=r("div","control-row");g.append(r("span","","Steam")),this.nodes.steam=r("div","segmented steam"),this.nodes.steam.setAttribute("role","group"),this.nodes.steam.setAttribute("aria-label","Steam boiler"),g.append(this.nodes.steam),h.append(o,g),t.append(h);let f=r("footer");for(let y of["coffee","steam","water"]){let x=r("span","indicator"),v=r("span","dot");v.setAttribute("aria-hidden","true");let w=r("span","",y[0].toUpperCase()+y.slice(1));x.append(v,w),f.append(x),this.nodes[y+"Dot"]=v,this.nodes[y+"Indicator"]=x}t.append(f),this.nodes.error=r("p","error"),this.nodes.error.setAttribute("role","alert"),t.append(this.nodes.error);let m=r("dialog");this.sheet=m,m.setAttribute("aria-label","Machine appearance");let k=r("div","sheet-header");k.append(r("h3","","Machine appearance"),W("Close appearance settings","mdi:close",()=>m.close())),m.append(k);for(let[y,x]of[["model","Machine"],["finish","Finish"],["style","Style"]]){let v=r("label");v.append(r("span","",x));let w=r("select");if(w.setAttribute("aria-label",x),v.append(w),m.append(v),y==="model")this.modelSelect=w;if(y==="finish")this.finishSelect=w;if(y==="style")this.styleSelect=w;w.addEventListener("change",()=>{if(this.preferences[y]=w.value,y==="model")this.preferences.finish=Be(this.model,this.preferences.finish||this.config.finish);me(this.key,this.preferences),this.update(),this.syncSettings()})}m.append(r("p","sheet-note","Appearance saves on this browser. Configure the power entity in the card editor.")),m.addEventListener("click",(y)=>{if(y.target===m){let x=m.getBoundingClientRect(),v=y;if(v.clientX<x.left||v.clientX>x.right||v.clientY<x.top||v.clientY>x.bottom)m.close()}}),this.root.append(m)}openSettings(){this.syncSettings(),this.sheet?.showModal()}syncSettings(){let e=(t,i,n)=>{if(!t)return;t.replaceChildren(...Object.entries(i).map(([a,s])=>{let d=r("option","",s);return d.value=a,d})),t.value=n};e(this.modelSelect,{auto:"Automatic (Home Assistant)",...Ce},this.preferences.model||this.config.model||"auto"),e(this.finishSelect,Object.fromEntries(Oe[this.model].map((t)=>[t,Ie[t]])),this.finish),e(this.styleSelect,{signature:"La Marzocco · cream / brown",glass:"Liquid Glass"},this.cardStyle)}update(){if(!this.nodes.card||!this.config.entity)return;let e=this.data,t=this.bindings,i=this.entity(this.config.entity),n=i?.state==="on",a=O(e)&&ne(i?.state),s=this.entity(t.coffeeTarget),d=this.entity(t.steamPower),l=this.entity(t.steamLevel),p=this.entity(t.water),c=Date.now(),h=ge(this.entity(t.coffeeReady)?.state),o=n&&this.entity(t.brewing)?.state==="on",u=p?.state==="on",g=ge(this.entity(t.brewStart)?.state),m=`coffee ${(this.getAttribute("appearance")?this.getAttribute("appearance")==="dark":e?.themes?.darkMode??matchMedia("(prefers-color-scheme:dark)").matches)?"dark":"light"} ${this.cardStyle==="glass"?"glass":"signature"}`;if(this.nodes.card.className!==m)this.nodes.card.className=m;let k=this.config.title||Ce[this.model],y=U(`wordmark-${this.model}.svg`),x=this.nodes.title;if(x.dataset.shows!==`${this.model}|${k}`){if(x.dataset.shows=`${this.model}|${k}`,E(x,k),x.style.maskImage="none",x.classList.remove("wordmark"),!this.config.title){let R=this.model;ce(y).then((M)=>{if(!M||this.model!==R||this.config.title)return;E(x,""),x.style.maskImage=`url("${y}")`,x.classList.add("wordmark"),x.setAttribute("aria-label",k)})}}let v=this.nodes.photo;Z(v,U(`coffee-${this.model}-${this.finish}.webp`)),v.alt=`La Marzocco ${Ce[this.model]} in ${Ie[this.finish].toLowerCase()}`,E(this.nodes.status,!a?"Unavailable":u?"Refill water":!n?"Standby":o?"Brewing":h===void 0?"Powered on":h>c?"Warming up":"Ready to brew"),E(this.nodes.detail,!a?"Check the Home Assistant connection":u?"Fill the water tank to continue":n&&h&&h>c?`Coffee ready in ${We(h,c)}`:n&&h&&!o?"Coffee boiler ready":"");let w=ne(s?.state)?Number(s?.state):NaN,C=o&&!u?kt(g,c):void 0;E(this.nodes.value,C||(o&&!u?"—":Number.isFinite(w)?String(w):"—")),E(this.nodes.unit,o&&!u?"":Number.isFinite(w)?s?.attributes.unit_of_measurement||e?.config?.unit_system?.temperature||"°C":""),E(this.nodes.caption,o&&!u?"Shot time":"Coffee target"),E(this.nodes.tempLabel,o&&Number.isFinite(w)?`Temperature · ${w}${s?.attributes.unit_of_measurement||"°C"}`:"Temperature");let L=(R,M)=>{R.disabled=M};L(this.nodes.power,!a||this.pending),this.nodes.power.setAttribute("aria-label",n?"Turn machine off":"Turn machine on"),this.nodes.power.title=n?"Turn machine off":"Turn machine on",this.nodes.power.setAttribute("aria-pressed",String(n)),this.nodes.power.classList.toggle("on",n),L(this.nodes.lower,!a||!Number.isFinite(w)||this.pending),L(this.nodes.raise,!a||!Number.isFinite(w)||this.pending);let N=l?["off","1","2","3"]:["off","on"];if(this.levels.map((R)=>R.dataset.value).join()!==N.join())this.levels=N.map((R)=>{let M=r("button","segment",R==="off"?"Off":R==="on"?"On":R);return M.type="button",M.dataset.value=R,M.setAttribute("aria-label",R==="off"?"Turn steam off":R==="on"?"Turn steam on":`Steam level ${R}`),M.addEventListener("click",()=>void this.setSteam(R)),M}),this.nodes.steam.replaceChildren(...this.levels);for(let R of this.levels){let M=d?.state==="on"?l?l.state:"on":"off";R.setAttribute("aria-pressed",String(R.dataset.value===M)),R.classList.toggle("selected",R.dataset.value===M),R.disabled=!a||!ne(d?.state)||!!l&&!ne(l.state)||this.pending}let D=a?Ve(i?.state,h,c):"Unavailable",A=a?Ve(!n?"off":d?.state,ge(this.entity(t.steamReady)?.state),c):"Unavailable",T=a?_t(p?.state):"Unavailable";for(let[R,M,F]of[["coffee",D,je(D)],["steam",A,je(A)],["water",T,T==="OK"?"ready":T==="Refill needed"?"waiting":"inactive"]])this.nodes[R+"Dot"].dataset.state=F,this.nodes[R+"Indicator"].title=`${R}: ${M}`,this.nodes[R+"Indicator"].setAttribute("aria-label",`${R}: ${M}`);E(this.nodes.error,this.error),this.nodes.error.hidden=!this.error;let S=ge(this.entity(t.steamReady)?.state),P=a&&n&&(o||h!==void 0&&h>c||S!==void 0&&S>c);if(P&&!this.timer&&this.isConnected)this.timer=setInterval(()=>this.update(),1000);if(!P&&this.timer)clearInterval(this.timer),this.timer=void 0}async perform(e){if(this.pending)return;this.pending=!0,this.error="",this.update();try{await e()}catch{this.error="Could not update the machine. Try again."}finally{this.pending=!1,this.update()}}async power(){if(!O(this.data)||!ne(this.entity(this.config.entity)?.state))return;await this.perform(()=>this.data.callService("switch",this.entity(this.config.entity)?.state==="on"?"turn_off":"turn_on",{entity_id:this.config.entity}))}async temperature(e){let t=this.bindings,i=this.entity(t.coffeeTarget);if(!O(this.data)||!ne(i?.state))return;let n=Number(i.state);if(!Number.isFinite(n))return;let a=Number(i.attributes.min??85),s=Number(i.attributes.max??104),d=Number(i.attributes.step??0.5),l=Math.min(s,Math.max(a,Math.round((n+e*d)*100)/100));if(l===n)return;await this.perform(()=>this.data.callService("number","set_value",{entity_id:t.coffeeTarget,value:l}))}async setSteam(e){let t=this.bindings,i=this.entity(t.steamPower),n=this.entity(t.steamLevel);if(!O(this.data)||!ne(i?.state)||n&&!ne(n.state))return;await this.perform(async()=>{if(e==="off"||e==="on")return this.data.callService("switch",e==="off"?"turn_off":"turn_on",{entity_id:t.steamPower});if(!n||!["1","2","3"].includes(e)||Array.isArray(n.attributes.options)&&!n.attributes.options.includes(e))throw Error("Unsupported level");await this.data.callService("switch","turn_on",{entity_id:t.steamPower}),await this.data.callService("select","select_option",{entity_id:t.steamLevel,option:e})})}}var ae=["weather","rooms","media","coffee","tv","lights","network","dishwasher","tesla","vacuum","printer","energy"],Ct=["coffee","tv","dishwasher","tesla","vacuum","printer","network","energy"];function Lt(e,t){let i=t?.rooms,n=new Map(e.map((c)=>[c.id,c])),a=(i?.order??[]).filter((c,h,o)=>n.has(c)&&o.indexOf(c)===h),s=new Set(a),l=[...a.map((c)=>n.get(c)),...e.filter((c)=>!s.has(c.id))].map((c)=>({...c,name:i?.names?.[c.id]??c.name,icon:i?.icons?.[c.id]??c.icon})),p=new Set(i?.hidden??[]);return{all:l,visible:l.filter((c)=>!p.has(c.id))}}function Ge(e){let t=(e?.overview?.order??[]).filter((n,a,s)=>ae.includes(n)&&s.indexOf(n)===a),i=[...t,...ae.filter((n)=>!t.includes(n))];return Object.fromEntries(i.map((n,a)=>[n,a]))}function Tt(e){let t=Ge(e);return ae.every((i,n)=>t[i]===n)}function At(e){return new Set((e?.overview?.hidden??[]).filter((t)=>ae.includes(t)))}function Ye(e,t){let i=new Set(t?.hidden_entities??[]);return i.size?e.filter((n)=>!i.has(n.entity)):e}var Ae=(e)=>!!e&&typeof e==="object"&&!Array.isArray(e);function qe(e){if(Array.isArray(e))return e;if(!Ae(e))return e;let t={};for(let[i,n]of Object.entries(e)){let a=qe(n);if(!(Array.isArray(a)?a.length===0:Ae(a)&&Object.keys(a).length===0))t[i]=a}return t}function St(e,t,i){let n={...e??{}};if(i)n[t]=i;else delete n[t];return n}function Ke(e,t,i){let n=e??[];return i?n.includes(t)?n:[...n,t]:n.filter((a)=>a!==t)}function Je(e,t){let i=structuredClone(e.customise??{}),n={...e.placement??{}};for(let s of t)if(s.kind==="roomOrder")i.rooms={...i.rooms,order:[...s.order]};else if(s.kind==="overviewOrder")i.overview={...i.overview,order:[...s.order]};else if(s.kind==="roomName")i.rooms={...i.rooms,names:St(i.rooms?.names,s.id,s.name)};else if(s.kind==="roomIcon")i.rooms={...i.rooms,icons:St(i.rooms?.icons,s.id,s.icon)};else if(s.kind==="hide")if(s.list==="rooms")i.rooms={...i.rooms,hidden:Ke(i.rooms?.hidden,s.id,s.hidden)};else if(s.list==="overview")i.overview={...i.overview,hidden:Ke(i.overview?.hidden,s.id,s.hidden)};else i.hidden_entities=Ke(i.hidden_entities,s.id,s.hidden);else if(s.room)n[s.card]=s.room;else delete n[s.card];let a={...e,customise:qe(i),placement:qe(n)};if(!Object.keys(a.customise).length)delete a.customise;if(!Object.keys(a.placement).length)delete a.placement;return a}function $t(e,t="custom:flatwhite-home-card"){let i=[],n=(a,s)=>{if(Array.isArray(a))return a.forEach((d,l)=>n(d,[...s,l]));if(!Ae(a))return;if(a.type===t)return void i.push(s);for(let[d,l]of Object.entries(a))n(l,[...s,d])};return n(e,[]),i}function Xe(e,t,i){if(!t.length)return i;let[n,...a]=t,s=Array.isArray(e)?[...e]:{...e};return s[n]=Xe(e[n],a,i),s}var Mi=/^(true|false|yes|no|on|off|null|~|y|n)$/i;function Mt(e){return e!==""&&!Mi.test(e)&&!/^[\s\-?:,\[\]{}#&*!|>'"%@`]/.test(e)&&!/(: |:$| #)/.test(e)&&!/\s$/.test(e)&&!/^[-+]?(\d|\.\d)/.test(e)?e:JSON.stringify(e)}function Ht(e,t){if(Array.isArray(e))return e.map((i)=>`${t}- ${Mt(String(i))}`);return Object.entries(e).flatMap(([i,n])=>Ae(n)||Array.isArray(n)?[`${t}${i}:`,...Ht(n,t+"  ")]:[`${t}${i}: ${Mt(String(n))}`])}function Rt(e){let t=[];for(let i of["customise","placement"])if(e[i]!==void 0)t.push(`${i}:`,...Ht(e[i],"  "));return t.join(`
`)+(t.length?`
`:"")}function $e(e,t,i){let n=[...e];return n.splice(i,0,...n.splice(t,1)),n}function Ci(e,t,i,n,a=!1){let s=-1,d=1/0;if(e.forEach((p,c)=>{if(c===t)return;let h=Math.max(p.left-i,0,i-p.right),o=Math.max(p.top-n,0,n-p.bottom);if(h*h+o*o<d)d=h*h+o*o,s=c}),s<0)return null;let l=e[s];if(a)n=Math.min(Math.max(n,l.top),l.bottom);return{target:s,after:n>l.bottom||n>=l.top&&i>=(l.left+l.right)/2}}function Li(e,t,i){let n=t+(i?1:0);return n>e?n-1:n}var Ti=6,Ai=300,$i=8,Hi=48,Ri=14;function zi(e,t,i){if(e!=="touch")return t>=Ti?"drag":"wait";return i?"drag":t>=$i?"scroll":"wait"}function Qe(e,t,i,{handle:n}={}){let a=[],s;for(let l of t){let p=n?l.querySelector(n):l;if(!p)continue;p.style.touchAction="pan-x pan-y",p.style.userSelect=p.style.webkitUserSelect="none",p.style.setProperty("-webkit-touch-callout","none");let c=(h)=>{if(h.button!==0||!h.isPrimary||s)return;if(h.composedPath().some((o)=>o instanceof Element&&o.hasAttribute("data-no-drag")))return;s=d(l,h)};p.addEventListener("pointerdown",c),a.push(()=>p.removeEventListener("pointerdown",c))}function d(l,p){let c=t.indexOf(l),{scrollLeft:h,scrollTop:o}=e,u=t.map((b)=>b.getBoundingClientRect()),g=u.every((b)=>Math.abs(b.top-u[0].top)<1),{clientX:f,clientY:m}=p,k=!1,y=!1,x=0,v=c,w,C=p.pointerType==="touch",L=()=>{let b=f-p.clientX+e.scrollLeft-h,_=g?0:m-p.clientY+e.scrollTop-o;l.style.transform=`translate(${b}px, ${_}px)`;let H=Ci(t.map((K)=>K.getBoundingClientRect()),c,f,m,g);v=H?Li(c,H.target,H.after):c;let I=H&&v!==c?t[H.target]:void 0;if(w&&w!==I)delete w.dataset.drop;if(I&&H)I.dataset.drop=H.after?"after":"before";w=I},N=()=>{if(x=requestAnimationFrame(N),e.scrollWidth<=e.clientWidth)return;let b=e.getBoundingClientRect(),_=Math.min(Hi,b.width/4),H=f<b.left+_?f-(b.left+_):f>b.right-_?f-(b.right-_):0;if(!H)return;let I=e.scrollLeft;if(e.scrollLeft+=Math.sign(H)*Math.ceil(Math.min(1,Math.abs(H)/_)*Ri),e.scrollLeft!==I)L()},D=()=>{k=!0;try{l.setPointerCapture(p.pointerId)}catch{}l.classList.add("dragging"),e.classList.add("drag-active"),x=requestAnimationFrame(N)},A=()=>zi(p.pointerType,Math.hypot(f-p.clientX,m-p.clientY),y),T=C?setTimeout(()=>{if(y=!0,A()==="drag")D(),navigator.vibrate?.(10)},Ai):0,S=(b)=>{if(b.pointerId!==p.pointerId)return;if(f=b.clientX,m=b.clientY,!k){let _=A();if(_==="scroll"){F(!1);return}if(_==="wait")return;D()}b.preventDefault(),L()},P=(b)=>{if(k)b.preventDefault()},R=(b)=>b.preventDefault();if(C)l.addEventListener("touchmove",P,{passive:!1}),l.addEventListener("contextmenu",R);let M=(b)=>{if(b.pointerId===p.pointerId)F(b.type==="pointerup")},F=(b)=>{if(removeEventListener("pointermove",S),removeEventListener("pointerup",M),removeEventListener("pointercancel",M),cancelAnimationFrame(x),clearTimeout(T),l.removeEventListener("touchmove",P),setTimeout(()=>l.removeEventListener("contextmenu",R),300),s=void 0,!k)return;if(l.classList.remove("dragging"),e.classList.remove("drag-active"),l.style.transform="",w)delete w.dataset.drop;let _=(H)=>{H.preventDefault(),H.stopPropagation()};if(l.addEventListener("click",_,{capture:!0,once:!0}),setTimeout(()=>l.removeEventListener("click",_,{capture:!0}),300),b&&v!==c)i($e(t.map((H)=>H.dataset.id??""),c,v))};return addEventListener("pointermove",S),addEventListener("pointerup",M),addEventListener("pointercancel",M),()=>F(!1)}return()=>{s?.();for(let l of a)l()}}class He{edits=[];saving=!1;error;fallback;roomSheet;confirmingDiscard=!1;add(e){this.edits.push(e),this.error=void 0,this.confirmingDiscard=!1}preview(e){return Je(e,this.edits)}}function Dt(e){let t=e.split("/").filter(Boolean)[0]??"lovelace";return t==="lovelace"?null:decodeURIComponent(t)}var Re=(e)=>`flatwhite-customise:${Dt(e)??"lovelace"}`,Ni=new Set(["roomOrder","overviewOrder","roomName","roomIcon","hide","place"]);function Pt(e,t,i){try{if(i.length)e?.setItem(t,JSON.stringify(i));else e?.removeItem(t)}catch{}}function Ft(e,t){try{let i=JSON.parse(e?.getItem(t)??"[]");return Array.isArray(i)&&i.every((n)=>!!n&&typeof n==="object"&&Ni.has(n.kind))?i:[]}catch{return[]}}function It(e,t){try{e?.removeItem(t)}catch{}}function ze(){try{return sessionStorage}catch{return}}var Di=(e,t)=>t.reduce((i,n)=>i?.[n],e),zt=(e)=>e?.message?String(e.message):String(e),Pi=/yaml|not supported/i;async function Ot(e,t,{card:i={},pathname:n=location.pathname}={}){if(!e.callWS)return{ok:!1,reason:"error",message:"Not connected to Home Assistant"};let a=Dt(n);try{let s=!1;if(a!==null)s=(await e.callWS({type:"lovelace/dashboards/list"})??[]).find((u)=>u.url_path===a)?.mode==="yaml";let d=await e.callWS({type:"lovelace/config",url_path:a}),l=$t(d),p=l.length===1?Di(d,l[0]):void 0,c=Je(p??i,t),h=Rt(c);if(s)return{ok:!1,reason:"yaml-mode",yaml:h};if(!l.length)return{ok:!1,reason:"not-found",yaml:h};if(l.length>1)return{ok:!1,reason:"several",yaml:h};try{await e.callWS({type:"lovelace/config/save",url_path:a,config:Xe(d,l[0],c)})}catch(o){let u=zt(o);return Pi.test(u)?{ok:!1,reason:"yaml-mode",yaml:h}:{ok:!1,reason:"error",message:u}}return{ok:!0}}catch(s){return{ok:!1,reason:"error",message:zt(s)}}}var oe="data-edit-chrome";function Bt(e,t,i){if(e.dataset.customising="",e.querySelector(".rail")?.setAttribute(oe,""),Ii(e),Oi(e),t.prepend(jt(i)),Gi(e,i),ji(t,i),i.session.roomSheet)e.append(Vt(e,i,i.session.roomSheet,!1));if(i.session.fallback)e.append(Yi(i.session.fallback,i.dismissFallback))}var Fi="main > .page-header, main > .activities, main > .service-error, .bento > *, .dock > .nav-item";function Ii(e){for(let t of e.querySelectorAll(Fi))t.inert=!0}function Oi(e){let t=(i)=>{if(i.composedPath().some((n)=>n instanceof Element&&n.hasAttribute(oe)))return;i.preventDefault(),i.stopPropagation()};for(let i of["click","pointerdown","input","change"])e.addEventListener(i,t,!0)}function et(e,t,i){let n=t.length===i.length&&t.every((a,s)=>a===i[s]);return{kind:e,order:n?[]:t}}function Bi(e,t){let i=new Set(t),n=0;return e.map((a)=>i.has(a)?t[n++]:a)}function Wt(e,t,i){let n=(a)=>a!=="none"&&i.includes(a)?a:"none";return{value:n(e??t),found:n(t)}}function Wi(e,t,i){return t===i?{kind:"place",card:e}:{kind:"place",card:e,room:t}}var Vi={weather:"Weather",rooms:"Rooms",media:"Listening",coffee:"Coffee",tv:"TV",lights:"Lights",dishwasher:"Dishwasher",tesla:"Car",vacuum:"Robot vacuum",printer:"3D printer",network:"Network",energy:"Energy"};function ji(e,t){let i=e.querySelector(".bento");if(!i)return;let n=r("div","edit-layer");n.setAttribute(oe,"");let a=[],s=[...i.querySelectorAll(":scope > [data-card]")].sort((o,u)=>Number(o.style.order)-Number(u.style.order)),d=s.map((o)=>o.dataset.card),l=new Set(t.overviewHidden),p=(o,u)=>t.edit([et("overviewOrder",Bi(t.overviewOrder,o),ae)],u),c=s.map((o,u)=>{let g=d[u],f=Vi[g],m=l.has(g),k=`.card-edit[data-id="${g}"]`,y=r("div","card-edit");y.dataset.id=g,y.classList.toggle("hidden-card",m),y.setAttribute("role","group"),y.setAttribute("aria-label",m?`${f} (hidden from the overview)`:f),y.title="Drag to reorder";let x=r("div","card-edit-bar"),v=r("span","card-grip");v.setAttribute("aria-hidden","true"),v.append(z("mdi:drag"));let w=(N,D,A)=>{let T=D==="earlier"?N>0:N<d.length-1,S=W(`Move ${f} ${D}`,A,()=>p($e(d,u,N),`${k} .card-move.${T?D:D==="earlier"?"later":"earlier"}`),`card-tool card-move ${D}`);return S.disabled=N<0||N>=d.length,S},C=W(`${m?"Show":"Hide"} ${f} on the overview`,m?"mdi:eye-off-outline":"mdi:eye-outline",()=>t.edit([{kind:"hide",list:"overview",id:g,hidden:!m}],`${k} .card-eye`),"card-tool card-eye"),L=r("div","card-tools");if(L.dataset.noDrag="",L.append(w(u-1,"earlier","mdi:chevron-left"),w(u+1,"later","mdi:chevron-right"),C),x.append(v,r("span","card-edit-name",f),L),y.append(x),Ct.includes(g))y.append(Ui(g,f,t,`${k} select`));return a.push([o,y]),y});if(n.append(...c),c.length>1)Qe(n,c,(o)=>p(o));let h=new Set(t.hiddenEntities);for(let o of i.querySelectorAll(".light-tile[data-entity], .speaker[data-entity]")){let u=o.dataset.entity,g=o.dataset.name||u,f=h.has(u),m=r("div",o.classList.contains("light-tile")?"entity-edit on-tile":"entity-edit"),k=W(`${f?"Show":"Hide"} ${g}`,f?"mdi:eye-off-outline":"mdi:eye-outline",()=>t.edit([{kind:"hide",list:"entities",id:u,hidden:!f}],`.entity-eye[data-id="${CSS.escape(u)}"]`),"card-tool entity-eye");k.dataset.id=u,k.classList.toggle("left-out",f),m.append(k),n.append(m),a.push([o,m])}if(!a.length)return;e.append(n),Ki(n,e,a)}function Ui(e,t,i,n){let{value:a,found:s}=i.placement(e),d=new Set(i.hiddenRooms),l=r("label","card-room");l.dataset.noDrag="";let p=r("select");p.setAttribute("aria-label",`Show ${t} in room`);for(let c of i.rooms)p.append(new Option(d.has(c.id)?`${c.name} (hidden)`:c.name,c.id));return p.append(new Option("Overview only","none")),p.value=a,p.addEventListener("change",()=>i.edit([Wi(e,p.value,s)],n)),l.append(r("span","","Show in room"),p),l}function Ki(e,t,i){let a=new ResizeObserver(()=>{if(!e.isConnected){a.disconnect();return}let s=e.getBoundingClientRect();for(let[d,l]of i){let p=d.getBoundingClientRect();l.style.display=p.width&&p.height?"":"none",Object.assign(l.style,{left:`${p.left-s.left}px`,top:`${p.top-s.top}px`,width:`${p.width}px`,height:`${p.height}px`})}});for(let s of t.children)a.observe(s);for(let[s]of i)a.observe(s)}function qi(e,t,i){let n=[],a=i.name.trim(),s=i.icon.trim();if(a!==e.name)n.push(!a||a===t?.name?{kind:"roomName",id:e.id}:{kind:"roomName",id:e.id,name:a});if(s!==e.icon)n.push(!s||s===t?.icon?{kind:"roomIcon",id:e.id}:{kind:"roomIcon",id:e.id,icon:s});if(i.hidden!==e.hidden)n.push({kind:"hide",list:"rooms",id:e.id,hidden:i.hidden});return n}var Ze=(e)=>`.room-edit[data-id="${CSS.escape(e)}"]`;function Gi(e,t){let i=e.querySelector(".dock");if(!i)return;i.setAttribute(oe,""),i.classList.add("editing");let n=new Set(t.hiddenRooms),a=r("span","room-edit fixed","Overview");a.title="Overview always comes first",i.append(a);let s=t.rooms.map((d)=>{let l=n.has(d.id),p=r("div","room-edit");p.dataset.id=d.id,p.classList.toggle("hidden-room",l),p.setAttribute("role","group"),p.setAttribute("aria-label",d.name);let c=r("button","room-edit-open");if(c.type="button",c.setAttribute("aria-label",`Edit ${d.name}${l?" (hidden)":""}`),c.title="Edit, or hold and drag to reorder",d.icon)c.append(z(d.icon));c.append(r("span","",d.name)),c.addEventListener("click",()=>{let o={id:d.id,name:d.name,icon:d.icon,hidden:l};t.session.roomSheet=o,e.append(Vt(e,t,o,!0))});let h=W(`${l?"Show":"Hide"} ${d.name}`,l?"mdi:eye-off-outline":"mdi:eye-outline",()=>t.edit([{kind:"hide",list:"rooms",id:d.id,hidden:!l}],`${Ze(d.id)} .room-eye`),"room-eye");return h.dataset.noDrag="",p.append(c,h),p});i.append(...s),Qe(i,s,(d)=>t.edit([et("roomOrder",d,t.areaRooms.map((l)=>l.id))]))}function Vt(e,t,i,n){let a=t.rooms.find((T)=>T.id===i.id),s=t.areaRooms.find((T)=>T.id===i.id),d={id:i.id,name:a?.name??i.name,icon:a?.icon??"",hidden:t.hiddenRooms.includes(i.id)},l=r("div","customise-scrim");l.setAttribute(oe,"");let p=r("form","customise-sheet room-sheet");p.setAttribute("role","dialog"),p.setAttribute("aria-modal","true"),p.setAttribute("aria-labelledby","room-sheet-title"),p.noValidate=!0;let c=r("h2","",d.name);c.id="room-sheet-title";let h=r("label","customise-field"),o=r("input");if(o.type="text",o.value=i.name,o.placeholder=s?.name??"",o.autocomplete="off",o.addEventListener("input",()=>{i.name=o.value}),h.append(r("span","","Name"),o),s?.name)h.append(r("small","",`Leave empty to use “${s.name}”.`));let u=r("label","customise-field"),g;if(customElements.get("ha-icon-picker")){let T=document.createElement("ha-icon-picker");T.hass=t.hass,T.value=i.icon,T.placeholder=s?.icon??"",T.addEventListener("value-changed",(S)=>{i.icon=String(S.detail?.value??"")}),u.append(r("span","","Icon"),T)}else g=r("input"),g.type="text",g.value=i.icon,g.placeholder=s?.icon||"mdi:sofa",g.pattern="[a-z0-9\\-]+:[a-z0-9\\-]+",g.autocomplete="off",g.spellcheck=!1,g.addEventListener("input",()=>{i.icon=g.value,g.setCustomValidity("")}),u.append(r("span","","Icon"),g,r("small","","A Material Design icon, like mdi:sofa. Leave empty for the area’s icon."));let f=r("label","customise-check"),m=r("input");m.type="checkbox",m.checked=!i.hidden,m.addEventListener("change",()=>{i.hidden=!m.checked}),f.append(m,r("span","","Show in the room bar"));let k=t.rooms.map((T)=>T.id),y=k.indexOf(i.id),x=r("div","customise-field room-position");x.setAttribute("role","group"),x.setAttribute("aria-label","Position in the room bar");let v=(T,S)=>{let P=S==="earlier"?T>0:T<k.length-1,R=re(`Move ${S}`,`customise-action room-move ${S}`,()=>t.edit([et("roomOrder",$e(k,y,T),t.areaRooms.map((M)=>M.id))],`.room-sheet .room-move.${P?S:S==="earlier"?"later":"earlier"}`));return R.disabled=y<0||T<0||T>=k.length,R},w=r("div","room-position-actions");w.append(v(y-1,"earlier"),v(y+1,"later")),x.append(r("span","",`Position: ${y+1} of ${k.length}`),w);let C=()=>e.querySelector(`${Ze(i.id)} .room-edit-open`)?.focus(),L=()=>{t.session.roomSheet=void 0,l.remove(),C()},N=()=>{if(g&&!g.checkValidity()){g.setCustomValidity("Use an icon name like mdi:sofa"),g.reportValidity();return}let T=qi(d,s,i);if(t.session.roomSheet=void 0,!T.length){L();return}t.edit(T,`${Ze(i.id)} .room-edit-open`)},D=re("Done","customise-action primary",()=>{});D.type="submit";let A=r("div","customise-sheet-actions");if(A.append(re("Cancel","customise-action",L),D),p.append(c,h,u,f,x,A),p.addEventListener("submit",(T)=>{T.preventDefault(),N()}),l.append(p),l.addEventListener("click",(T)=>{if(T.target===l)L()}),l.addEventListener("keydown",(T)=>{if(T.key!=="Escape"||T.defaultPrevented||T.composedPath().some((S)=>S instanceof Element&&S.localName==="ha-icon-picker"))return;T.stopPropagation(),L()}),n)requestAnimationFrame(()=>o.focus());return l}function re(e,t,i){let n=r("button",t,e);return n.type="button",n.addEventListener("click",i),n}function jt(e){let{session:t,cancel:i,done:n}=e,a=r("div","customise-bar");a.setAttribute(oe,""),a.setAttribute("role","toolbar"),a.setAttribute("aria-label","Customise");let s=(c)=>{let h=jt(e);a.replaceWith(h),h.querySelector(c)?.focus()};if(t.confirmingDiscard){let c=r("span","customise-status confirm","Discard changes?");c.setAttribute("role","status");let h=re("Keep editing","customise-action keep",()=>{t.confirmingDiscard=!1,s(".customise-action.cancel")}),o=re("Discard","customise-action danger",()=>{t.confirmingDiscard=!1,i()});return a.append(r("span","customise-title","Customising"),c,h,o),a}let d=r("span","customise-status",t.error?`Couldn't save: ${t.error}`:"");d.setAttribute("role","status"),d.classList.toggle("error",!!t.error);let l=re("Cancel","customise-action cancel",()=>{if(!t.edits.length){i();return}t.confirmingDiscard=!0,s(".customise-action.keep")}),p=re(t.saving?"Saving…":"Done","customise-action primary",n);return l.disabled=p.disabled=t.saving,a.append(r("span","customise-title","Customising"),d,l,p),a}var Nt={"yaml-mode":["This dashboard is kept in YAML","Home Assistant can't save it from here. Paste this into the Flatwhite card's YAML instead."],"not-found":["Couldn't find this card","The dashboard's saved config has no Flatwhite home card to change. Paste this into the card's YAML instead."],several:["More than one Flatwhite card","This dashboard has several Flatwhite home cards, so it isn't clear which to change. Paste this into the right card's YAML."]};function Yi(e,t){let[i,n]=Nt[e.reason]??Nt["not-found"],a=r("div","customise-scrim");a.setAttribute(oe,"");let s=r("div","customise-sheet");s.setAttribute("role","dialog"),s.setAttribute("aria-modal","true"),s.setAttribute("aria-labelledby","customise-sheet-title");let d=r("h2","",i);d.id="customise-sheet-title";let l=r("pre","customise-yaml");l.textContent=e.yaml??"";let p=re("Copy","customise-action primary",()=>{let h=()=>{Ji(l),p.textContent="Selected: copy it"},o=navigator.clipboard?.writeText(l.textContent??"");if(o)o.then(()=>{p.textContent="Copied"},h);else h()}),c=r("div","customise-sheet-actions");return c.append(re("Close","customise-action",t),p),s.append(d,r("p","",n),l,c),a.append(s),a.addEventListener("click",(h)=>{if(h.target===a)t()}),a.addEventListener("keydown",(h)=>{if(h.key==="Escape")t()}),requestAnimationFrame(()=>p.focus()),a}function Ji(e){let t=document.createRange();t.selectNodeContents(e);let i=getSelection();i?.removeAllRanges(),i?.addRange(t)}var Xi=0;function Qi(){let e=navigator.userAgentData?.brands;return(e?e.some((i)=>/Chromium/.test(i.brand)):/\bChrome\/\d/.test(navigator.userAgent))&&!matchMedia("(prefers-reduced-transparency: reduce)").matches}function Zi(e,t,i,n){let a=document.createElement("canvas");a.width=e,a.height=t;let s=a.getContext("2d"),d=s.createImageData(e,t),l=e/2,p=t/2,c=Math.min(i,l,p);for(let h=0;h<t;h++)for(let o=0;o<e;o++){let u=o+0.5-l,g=h+0.5-p,f=Math.abs(u)-(l-c),m=Math.abs(g)-(p-c),k=Math.max(f,0),y=Math.max(m,0),x=Math.hypot(k,y),v=c-x-Math.min(Math.max(f,m),0),w,C;if(x>0)w=k/x,C=y/x;else if(f>m)w=1,C=0;else w=0,C=1;w*=Math.sign(u)||1,C*=Math.sign(g)||1;let L=Math.max(0,1-v/n),N=L*L*(3-2*L),D=(h*e+o)*4;d.data[D]=128-w*N*127,d.data[D+1]=128-C*N*127,d.data[D+2]=128,d.data[D+3]=255}return s.putImageData(d,0,0),a.toDataURL("image/png")}function tt(e,t,i={}){if(!Qi()||/[?&]nolens/.test(location.search))return()=>{};let{bezel:n=16,scale:a=34,blur:s=10,saturate:d=1.7}=i,l=`fw-lens-${++Xi}`,p=document.createElementNS("http://www.w3.org/2000/svg","svg");p.setAttribute("width","0"),p.setAttribute("height","0"),p.setAttribute("aria-hidden","true"),p.style.cssText="position:absolute;width:0;height:0;overflow:hidden;pointer-events:none";let c=document.createElementNS("http://www.w3.org/2000/svg","filter");c.id=l,c.setAttribute("filterUnits","userSpaceOnUse"),c.setAttribute("primitiveUnits","userSpaceOnUse"),c.setAttribute("color-interpolation-filters","sRGB"),c.setAttribute("x","0"),c.setAttribute("y","0");let h=document.createElementNS("http://www.w3.org/2000/svg","feGaussianBlur");h.setAttribute("in","SourceGraphic"),h.setAttribute("stdDeviation",String(s)),h.setAttribute("result","frost");let o=document.createElementNS("http://www.w3.org/2000/svg","feImage");o.setAttribute("x","0"),o.setAttribute("y","0"),o.setAttribute("preserveAspectRatio","none"),o.setAttribute("result","map");let u=document.createElementNS("http://www.w3.org/2000/svg","feDisplacementMap");u.setAttribute("in","frost"),u.setAttribute("in2","map"),u.setAttribute("scale",String(a)),u.setAttribute("xChannelSelector","R"),u.setAttribute("yChannelSelector","G"),u.setAttribute("result","bent");let g=document.createElementNS("http://www.w3.org/2000/svg","feColorMatrix");g.setAttribute("in","bent"),g.setAttribute("type","saturate"),g.setAttribute("values",String(d)),c.append(h,o,u,g),p.append(c),t.append(p);let f="",m=()=>{let y=Math.round(e.offsetWidth),x=Math.round(e.offsetHeight);if(!y||!x||`${y}x${x}`===f)return;f=`${y}x${x}`;let v=parseFloat(getComputedStyle(e).borderTopLeftRadius)||0;for(let w of[c,o])w.setAttribute("width",String(y)),w.setAttribute("height",String(x));o.setAttribute("href",Zi(y,x,v,n)),e.style.setProperty("backdrop-filter",`url(#${l})`),e.style.setProperty("-webkit-backdrop-filter",`url(#${l})`),e.classList.add("lensed")},k=new ResizeObserver(()=>requestAnimationFrame(m));return k.observe(e),m(),()=>{k.disconnect(),p.remove(),e.classList.remove("lensed"),e.style.removeProperty("backdrop-filter"),e.style.removeProperty("-webkit-backdrop-filter")}}var Ut=`:host {
  display: block;
  height: 100%;
  container-type: inline-size;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif;
}
* { box-sizing: border-box; }
button { font: inherit; cursor: pointer; }
button:disabled { cursor: default; opacity: .45; }
button:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
ha-icon { --mdc-icon-size: 20px; }

.tesla.dark {
  --fg: #f3f6fc; --muted: #b0bdd0; --panel: #263951a8; --raised: #3c4c63b3; --well: #ffffff10;
  --border: #ffffff15; --active: #d8b674; --active-fg: #302717; --focus: #b7d3ff;
  --ok: #8bcb9a; --warn: #ffb5a3; --track: #ffffff1c; --wheel: #0f1216; --rim: #6d7680; --shadow: #00000066;
}

.tesla {
  height: 100%;
  min-height: 356px;
  display: grid;
  grid-template-rows: auto minmax(110px, 1fr) auto auto auto auto;
  gap: 14px;
  padding: 22px;
  color: var(--fg);
  background: var(--panel);
  backdrop-filter: blur(24px);
  border: 1px solid var(--border);
  border-radius: 28px;
  min-width: 0;
}

header { display: flex; align-items: flex-start; gap: 12px; }
.titles { flex: 1; min-width: 0; }
h2 { margin: 0; font-size: 22px; font-weight: 650; letter-spacing: -.02em; }
.status { margin: 4px 0 0; font-size: 13px; color: var(--muted); }
.chip {
  font-size: 12px; font-weight: 600; color: var(--muted);
  background: var(--well); border-radius: 999px; padding: 6px 11px; white-space: nowrap;
}

.stage { display: grid; place-items: center; min-height: 0; }
.car { position: relative; width: min(100%, 440px); transition: filter .4s ease, opacity .4s ease; }
.car img { display: block; width: 100%; height: auto; filter: drop-shadow(0 14px 10px rgba(0, 0, 0, .22)); }
.car.asleep { opacity: .86; filter: saturate(.8); }
.charging-badge {
  position: absolute; left: 6%; top: 8%;
  display: none; align-items: center; gap: 4px;
  font-size: 12px; font-weight: 650; color: #fff;
  background: var(--ok); border-radius: 999px; padding: 5px 10px 5px 7px;
}
.charging-badge ha-icon { --mdc-icon-size: 15px; }
.car.charging .charging-badge { display: inline-flex; }
@media (prefers-reduced-motion: no-preference) {
  .car.charging .charging-badge ha-icon { animation: pulse 1.6s ease-in-out infinite; }
}
@keyframes pulse { 50% { opacity: .35; } }

.battery { display: flex; align-items: center; gap: 22px; }
.gauge { position: relative; width: 128px; height: 128px; flex: none; --g: var(--fg); }
.gauge.charging { --g: #30d158; }
.gauge.low { --g: #ff453a; }
.gauge svg { width: 100%; height: 100%; overflow: visible; }
.g-track, .g-fill { fill: none; stroke-width: 9; stroke-linecap: round; transform: rotate(135deg); transform-origin: 60px 60px; }
.g-track { stroke: var(--track); stroke-dasharray: 270 360; }
.g-fill { stroke: var(--g); stroke-dasharray: 0 360; filter: drop-shadow(0 0 6px color-mix(in srgb, var(--g) 45%, transparent)); transition: stroke-dasharray .9s cubic-bezier(.16, 1, .3, 1), stroke .4s ease; }
.g-limit { stroke: var(--muted); stroke-width: 2.5; stroke-linecap: round; transform-origin: 60px 60px; }
.g-centre { position: absolute; inset: 0; display: grid; place-content: center; justify-items: center; gap: 2px; padding-top: 6px; }
.level { font-size: 36px; font-weight: 300; letter-spacing: -.04em; line-height: 1; font-variant-numeric: tabular-nums; }
.level::after { content: '%'; font-size: 13px; font-weight: 600; letter-spacing: 0; vertical-align: super; margin-left: 2px; color: var(--muted); }
.g-icon { color: var(--g); }
.g-icon ha-icon { --mdc-icon-size: 20px; }
.readout { display: grid; gap: 2px; min-width: 0; }
.r-label { font-size: 15px; font-weight: 600; color: var(--muted); }
.range { font-size: 40px; font-weight: 700; letter-spacing: -.035em; line-height: 1.05; font-variant-numeric: tabular-nums; }
.charge { margin: 4px 0 0; font-size: 14px; color: var(--muted); }
.charge:empty { display: none; }
.facts { display: flex; gap: 12px; font-size: 13px; color: var(--muted); margin-top: 2px; }
.facts:empty, .fact[hidden] { display: none; }
.divider { border: 0; height: 1px; margin: 2px 0; background: var(--rim-low); }

.actions { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 6px; }
.action { -webkit-appearance: none; appearance: none; display: grid; justify-items: center; gap: 6px; border: 0; background: none; padding: 0; color: var(--fg); }
.action .ring {
  width: 52px; height: 52px; display: grid; place-items: center; border-radius: 50%;
  background: var(--well); box-shadow: inset 0 1px 0 var(--rim-soft), inset 0 0 0 1px var(--rim-low);
  transition: background-color .25s ease, color .25s ease, box-shadow .35s ease;
}
.action .ring ha-icon { --mdc-icon-size: 22px; }
@media (hover: hover) { .action:hover:not(:disabled) .ring { background: var(--well-hover); } }
.action .label { font-size: 11.5px; font-weight: 600; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
.action.active .ring { background: var(--active); color: var(--active-fg); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .55), 0 8px 20px -8px var(--glow); }
.action.active .label { color: var(--fg); }
.action.armed .ring { background: #ff453a; color: #fff; box-shadow: 0 8px 20px -8px #ff453a; }
.action.armed .label { color: #ff453a; }
.action.busy { opacity: .6; }

.error { margin: 0; font-size: 13px; color: var(--warn); }

@container (max-width: 440px) {
  .actions { grid-template-columns: repeat(3, minmax(0, 1fr)); row-gap: 14px; }
  .gauge { width: 112px; height: 112px; }
  .level { font-size: 34px; }
  .range { font-size: 32px; }
  .battery { gap: 16px; }
}

/* Values served from history while the car sleeps. */
.tesla.stale .gauge, .tesla.stale .range { opacity: .6; }

/* Without a car photo: a large glyph on the stage. */
.car-fallback { display: grid; place-items: center; height: 150px; color: var(--muted); }
.car-fallback ha-icon { --mdc-icon-size: 96px; opacity: .55; }
.car-fallback[hidden], .car img[hidden] { display: none; }
`;var tn=4000;class ye extends HTMLElement{root=this.attachShadow({mode:"open"});config={prefix:""};data;nodes={};actionButtons={};armed="";armedTimer;busy="";static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.prefix)throw Error("Set the Tesla entity prefix, e.g. my_model_3.");this.config={...e},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update()}disconnectedCallback(){if(this.armedTimer)clearTimeout(this.armedTimer)}getCardSize(){return 6}getGridOptions(){return{columns:12,rows:5,min_columns:6,min_rows:4}}static getStubConfig(e){return{prefix:(Object.keys(e.states).find((i)=>i.startsWith("sensor.")&&i.endsWith("_battery_range"))||"sensor.tesla_battery_range").slice(7,-14),name:"Model 3"}}eid(e,t){return`${e}.${this.config.prefix}_${t}`}e(e,t){let i=this.eid(e,t),n=this.data?.states[i];if(n&&pe(n.state))return n;let a=this.lastKnown[i];if(!a)return n;return this.staleSince=Math.min(this.staleSince,a.t),{...n??{entity_id:i,attributes:{}},state:a.s}}lastKnown={};staleSince=1/0;historyAsked=!1;async loadHistory(){if(this.historyAsked||!this.data?.callWS)return;this.historyAsked=!0;let e=[["sensor","battery_level"],["sensor","battery_range"],["number","charge_limit"],["lock","lock"],["sensor","charging"],["switch","sentry_mode"],["device_tracker","location"]].map(([t,i])=>this.eid(t,i));try{let t=await this.data.callWS({type:"history/history_during_period",start_time:new Date(Date.now()-1814400000).toISOString(),entity_ids:e,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});for(let i of e){let n=t?.[i]??[];for(let a=n.length-1;a>=0;a--){let s=n[a].s??n[a].state;if(!pe(s))continue;let d=n[a].lu??n[a].lc;this.lastKnown[i]={s,t:d?d*1000:Date.parse(n[a].last_updated??"")||Date.now()};break}}this.update()}catch{}}num(e,t){let i=Number.parseFloat(this.e(e,t)?.state??"");return Number.isFinite(i)?i:void 0}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card||!this.config.prefix)return;let e=r("style");e.textContent=Ut+V;let t=r("article","tesla light");this.nodes.card=t;let i=r("header"),n=r("div","titles");this.nodes.name=r("h2"),this.nodes.status=r("p","status"),n.append(this.nodes.name,this.nodes.status),this.nodes.where=r("span","chip"),i.append(n,this.nodes.where);let a=r("div","stage");this.nodes.car=r("div","car");let s=r("img");Z(s,U("car.webp"),this.nodes.carFallback=r("span","car-fallback")),this.nodes.carFallback.append(z("mdi:car-electric-outline")),s.alt="",s.decoding="async";let d=r("span","charging-badge");d.append(z("mdi:lightning-bolt"),r("span","","Charging")),this.nodes.car.append(s,this.nodes.carFallback,d),a.append(this.nodes.car);let l=r("section","battery"),p=r("div","gauge");p.setAttribute("role","meter"),p.setAttribute("aria-label","Battery"),p.setAttribute("aria-valuemin","0"),p.setAttribute("aria-valuemax","100"),this.nodes.bar=p,p.innerHTML=`<svg viewBox="0 0 120 120" aria-hidden="true">
      <circle class="g-track" cx="60" cy="60" r="50" pathLength="360" />
      <circle class="g-fill" cx="60" cy="60" r="50" pathLength="360" />
      <line class="g-limit" x1="60" y1="4" x2="60" y2="18" />
    </svg>`;let c=r("div","g-centre");this.nodes.level=r("span","level"),this.nodes.gaugeIcon=r("span","g-icon"),c.append(this.nodes.level,this.nodes.gaugeIcon),p.append(c),this.nodes.fill=p.querySelector(".g-fill"),this.nodes.limit=p.querySelector(".g-limit");let h=r("div","readout");this.nodes.range=r("span","range"),this.nodes.charge=r("p","charge");let o=r("div","facts");this.nodes.cabin=r("span","fact"),this.nodes.outside=r("span","fact"),o.append(this.nodes.cabin,this.nodes.outside),h.append(r("span","r-label","Range"),this.nodes.range,this.nodes.charge,o),l.append(p,h);let u=r("div","actions");this.nodes.actions=u,this.nodes.error=r("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0,t.append(i,a,l,r("hr","divider"),u,this.nodes.error),this.root.replaceChildren(e,t),this.applyAppearance()}actions(){let e=this.e("lock","lock")?.state,t=e==="locked",i=pe(e),n=this.e("climate","climate")?.state,a=pe(n)&&n!=="off",s=this.e("switch","sentry_mode")?.state==="on",d=this.e("cover","charge_port_door")?.state==="open",l=(p,c,h,o={})=>()=>this.data.callService(p,c,{entity_id:h,...o});return[{id:"lock",label:!i?"Lock":t?"Locked":"Unlocked",glyph:!i?"mdi:lock-question":t?"mdi:lock":"mdi:lock-open-variant",active:t,run:l("lock",t?"unlock":"lock",this.eid("lock","lock")),confirm:t?"Tap again to unlock":void 0},{id:"climate",label:a?"Climate on":"Climate",glyph:"mdi:fan",active:a,run:l("climate",a?"turn_off":"turn_on",this.eid("climate","climate"))},{id:"sentry",label:"Sentry",glyph:"mdi:shield-car",active:s,run:l("switch",s?"turn_off":"turn_on",this.eid("switch","sentry_mode"))},{id:"port",label:d?"Port open":"Charge port",glyph:"mdi:ev-plug-type2",active:d,run:l("cover",d?"close_cover":"open_cover",this.eid("cover","charge_port_door"))},{id:"frunk",label:"Frunk",glyph:"mdi:car-select",run:l("cover","open_cover",this.eid("cover","frunk")),confirm:"Tap again to open the frunk"},this.data?.states[this.eid("binary_sensor","status")]?.state==="on"?{id:"utility",label:"Flash",glyph:"mdi:car-light-high",run:l("button","press",this.eid("button","flash_lights"))}:{id:"utility",label:"Wake",glyph:"mdi:power-sleep",run:l("button","press",this.eid("button","wake"))}]}async press(e){if(this.busy)return;if(e.confirm&&this.armed!==e.id){if(this.armed=e.id,this.armedTimer)clearTimeout(this.armedTimer);this.armedTimer=setTimeout(()=>{this.armed="",this.update()},tn),this.update();return}this.armed="",this.busy=e.id,this.setError(""),this.update();try{await e.run()}catch(t){let i=`${e.label} didn't go through: ${t?.message||"the car may be asleep"}`;this.setError(i),ie(this,i)}finally{this.busy="",this.update()}}setError(e){if(!this.nodes.error)return;E(this.nodes.error,e),this.nodes.error.hidden=!e}renderActions(){let e=this.actions(),t=this.nodes.actions;for(let i of e){let n=this.actionButtons[i.id];if(!n){n=r("button","action"),n.type="button";let d=r("span","ring");d.append(z(i.glyph)),n.append(d,r("span","label")),t.append(n),this.actionButtons[i.id]=n}n.onclick=()=>void this.press(i);let a=this.armed===i.id;n.classList.toggle("active",!!i.active),n.classList.toggle("armed",a),n.querySelector("ha-icon")?.setAttribute("icon",i.glyph);let s=a&&i.confirm?"Confirm":i.label;E(n.querySelector(".label"),s),n.setAttribute("aria-label",a&&i.confirm?i.confirm:i.label),n.setAttribute("aria-pressed",String(!!i.active)),n.disabled=!O(this.data)||!!this.busy&&this.busy!==i.id,n.classList.toggle("busy",this.busy===i.id)}}update(){if(!this.nodes.card||!this.data)return;let e=this.nodes;if(!pe(this.data.states[this.eid("sensor","battery_level")]?.state))this.loadHistory();this.staleSince=1/0;let t=this.num("sensor","battery_level"),i=this.num("number","charge_limit"),n=this.e("sensor","battery_range"),a=this.num("sensor","battery_range"),s=n?.attributes.unit_of_measurement||"km",d=(this.e("sensor","charging")?.state??"").toLowerCase(),l=d==="charging"||d==="starting",p=this.e("binary_sensor","status")?.state,c=p==="on",h=this.e("lock","lock")?.state,o=h==="locked",u=this.e("switch","sentry_mode")?.state==="on",g=this.e("device_tracker","location")?.state;E(e.name,this.config.name||"Tesla");let f=[c?"Awake":p==="off"||this.staleSince<1/0?"Asleep":"Not reporting"];if(f.push(!pe(h)?"Lock state unknown":o?"Locked":"Unlocked"),u)f.push("Sentry on");if(this.staleSince<1/0){let v=new Date(this.staleSince),w=v.toDateString()===new Date().toDateString();f.push(`as of ${new Intl.DateTimeFormat(this.data.locale?.language||void 0,w?{hour:"2-digit",minute:"2-digit"}:{weekday:"short",hour:"2-digit",minute:"2-digit"}).format(v)}`)}E(e.status,f.join(" · ")),e.card.classList.toggle("stale",this.staleSince<1/0),E(e.where,g==="home"?"Home":g==="not_home"?"Away":g?g.replace(/_/g," "):""),e.where.hidden=!g||g==="unknown"||g==="unavailable",e.car.classList.toggle("charging",l),e.car.classList.toggle("asleep",!c);let m=Math.max(0,Math.min(100,t??0));E(e.level,t!==void 0?String(Math.round(t)):"–"),E(e.range,a!==void 0?`${Math.round(a)} ${s}`:"–"),e.fill.style.strokeDasharray=`${m/100*270} 360`,e.bar.classList.toggle("low",t!==void 0&&t<=20),e.bar.classList.toggle("charging",l);let k=l?"mdi:lightning-bolt":t!==void 0&&t<=20?"mdi:battery-alert-variant-outline":"mdi:battery-high";if(B(e.gaugeIcon,k,()=>[z(k)]),e.limit.style.display=i===void 0?"none":"",i!==void 0)e.limit.style.transform=`rotate(${-135+Math.max(0,Math.min(100,i))/100*270}deg)`;e.bar.setAttribute("aria-valuenow",String(Math.round(t??0))),e.bar.setAttribute("aria-valuetext",t!==void 0?`${Math.round(t)}%${i!==void 0?`, limit ${Math.round(i)}%`:""}`:"Unknown"),E(e.charge,this.chargeLine(d,i));let y=this.num("sensor","inside_temperature"),x=this.num("sensor","outside_temperature");E(e.cabin,y!==void 0?`Cabin ${Math.round(y)}°`:""),E(e.outside,x!==void 0?`Outside ${Math.round(x)}°`:""),e.cabin.hidden=y===void 0,e.outside.hidden=x===void 0,this.renderActions()}chargeLine(e,t){let i=t!==void 0?` · limit ${Math.round(t)}%`:"";if(e==="charging"||e==="starting"){let n=this.num("sensor","charger_power"),a=this.e("sensor","time_to_full_charge")?.state,s=a&&!Number.isNaN(Date.parse(a))?new Date(a).toLocaleTimeString(this.data?.locale?.language||void 0,{hour:"2-digit",minute:"2-digit"}):"";return["Charging",n?`${n} kW`:"",s?`full at ${s}`:""].filter(Boolean).join(" · ")}if(e==="complete")return`Charged${i}`;if(e==="stopped")return`Plugged in, not charging${i}`;if(e==="disconnected"||e==="no_power")return`Not plugged in${i}`;return i?`Charge limit ${Math.round(t)}%`:""}}function pe(e){return!!e&&e!=="unknown"&&e!=="unavailable"}var Kt=`:host {
  display: block;
  height: 100%;
  container-type: inline-size;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif;
}
* { box-sizing: border-box; }
button { font: inherit; cursor: pointer; }
button:disabled { cursor: default; opacity: .45; }
button:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
ha-icon { --mdc-icon-size: 18px; }

.vacuum.dark {
  --fg: #f3f6fc; --muted: #b0bdd0; --panel: #263951a8; --raised: #3c4c63b3; --well: #ffffff10;
  --border: #ffffff15; --active: #d8b674; --active-fg: #302717; --focus: #b7d3ff;
  --primary: #f3f6fc; --primary-fg: #192536; --warn: #ffb5a3; --map: #ffffff0d;
}

.vacuum {
  height: 100%;
  min-height: 356px;
  display: grid;
  grid-template-rows: auto minmax(280px, 1fr) auto auto auto auto auto;
  gap: 12px;
  padding: 22px;
  color: var(--fg);
  background: var(--panel);
  backdrop-filter: blur(24px);
  border: 1px solid var(--border);
  border-radius: 28px;
  min-width: 0;
}

header { display: flex; align-items: center; gap: 12px; }
.titles { flex: 1; min-width: 0; }
h2 { margin: 0; font-size: 22px; font-weight: 650; letter-spacing: -.02em; }
h3 { margin: 0; font-size: 14px; font-weight: 650; }
.status { margin: 4px 0 0; font-size: 13px; color: var(--muted); }
.chip {
  font-size: 12px; font-weight: 600; color: var(--muted);
  background: var(--well); border-radius: 999px; padding: 6px 11px; white-space: nowrap;
}
.product { height: 84px; margin: -8px 0; width: auto; display: block; filter: drop-shadow(0 6px 8px rgba(0, 0, 0, .18)); }
.product[hidden] { display: none; }

.map {
  position: relative; min-height: 300px; height: 100%; max-height: 420px; border-radius: 22px; overflow: hidden;
  background: var(--map); display: grid; place-items: center; cursor: pointer;
  box-shadow: inset 0 0 0 1px var(--rim-low);
}
.map img { position: absolute; display: block; max-width: none; }
.pins { position: absolute; inset: 0; pointer-events: none; }
.pin {
  -webkit-appearance: none; appearance: none; position: absolute; transform: translate(-50%, -50%); pointer-events: auto;
  border: 0; background: none; padding: 0; width: 40px; height: 40px; display: grid; place-items: center; cursor: pointer;
}
.pin-dot {
  width: 16px; height: 16px; border-radius: 50%; display: grid; place-items: center; color: transparent;
  background: rgba(255, 255, 255, .35); box-shadow: 0 0 0 1.5px rgba(255, 255, 255, .9), 0 2px 6px rgba(0, 0, 0, .25);
  -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px);
  transition: transform .35s cubic-bezier(.3, 1.4, .5, 1), background-color .2s ease;
}
.pin-dot svg { width: 11px; height: 11px; display: block; }
@media (hover: hover) { .pin:hover .pin-dot { transform: scale(1.15); } }
.pin.selected .pin-dot { background: var(--active); color: var(--active-fg); transform: scale(1.45); box-shadow: 0 0 0 2px #fff, 0 0 0 6px color-mix(in srgb, var(--active) 35%, transparent), 0 4px 12px var(--glow); }
.pin-label {
  position: absolute; bottom: calc(100% - 4px); left: 50%; transform: translateX(-50%); white-space: nowrap;
  font-size: 11.5px; font-weight: 700; color: var(--active-fg); background: var(--active); padding: 3px 8px; border-radius: 999px;
  box-shadow: 0 4px 10px -4px var(--glow); opacity: 0; pointer-events: none; transition: opacity .2s ease;
}
.pin.selected .pin-label, .pin:focus-visible .pin-label { opacity: 1; }
@media (hover: hover) { .pin:hover .pin-label { opacity: 1; } }
@media (hover: hover) { .pin:not(.selected):hover .pin-label { color: var(--fg); background: var(--raised); } }
.pin:disabled { cursor: default; opacity: .5; }
.clear { -webkit-appearance: none; appearance: none; border: 0; background: var(--well); color: var(--fg); font-size: 12px; font-weight: 650; padding: 5px 11px; border-radius: 999px; cursor: pointer; }
.map img[hidden] { display: none; }
.map-empty { display: grid; justify-items: center; gap: 6px; color: var(--muted); font-size: 13px; }
.map-empty[hidden] { display: none; }
.map-empty ha-icon { --mdc-icon-size: 26px; }
.progress {
  position: absolute; left: 10px; bottom: 10px; font-size: 12px; font-weight: 600;
  background: var(--raised); border-radius: 999px; padding: 5px 10px;
}
.progress[hidden] { display: none; }

.rooms-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; min-height: 26px; }
.hint { font-size: 13px; font-weight: 600; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.rooms { display: flex; flex-wrap: wrap; gap: 7px; }
.room {
  display: inline-flex; align-items: center; gap: 6px;
  border: 1px solid transparent; border-radius: 999px; padding: 7px 12px 7px 9px;
  font-size: 12.5px; font-weight: 600; color: var(--fg); background: var(--well);
  transition: background-color .2s ease, color .2s ease;
}
.room.selected { background: var(--active); color: var(--active-fg); }
.room.here { border-color: var(--active); }
.room ha-icon { --mdc-icon-size: 16px; }

.modes { display: flex; gap: 6px; background: var(--well); border-radius: 14px; padding: 4px; }
.mode {
  flex: 1; display: inline-flex; align-items: center; justify-content: center; gap: 5px;
  border: 0; border-radius: 10px; padding: 7px 6px; font-size: 12px; font-weight: 600;
  color: var(--muted); background: transparent; white-space: nowrap; min-width: 0;
}
.mode span { overflow: hidden; text-overflow: ellipsis; }
.mode.selected { background: var(--raised); color: var(--fg); }
.mode[hidden] { display: none; }

.actions { display: grid; grid-template-columns: 2fr 1fr; gap: 8px; }
.primary, .secondary {
  display: inline-flex; align-items: center; justify-content: center; gap: 7px;
  border: 0; border-radius: 16px; padding: 12px; font-weight: 650; font-size: 14px;
}
.primary { background: var(--primary); color: var(--primary-fg); }
.secondary { background: var(--well); color: var(--fg); }

.error { margin: 0; font-size: 13px; color: var(--warn); }

@container (max-width: 420px) {
  .mode span { display: none; }
}

/* Intensity: suction, water, route. */
.settings { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 6px; }
.setting {
  -webkit-appearance: none; appearance: none; border: 0; cursor: pointer; text-align: left; min-width: 0;
  display: grid; gap: 2px; padding: 9px 12px 10px; border-radius: 18px; color: var(--fg);
  background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low);
  transition: background-color .2s ease, transform .2s;
}
@media (hover: hover) { .setting:hover:not(:disabled) { background: var(--well-hover); } }
.setting:active:not(:disabled) { transform: scale(.97); }
.setting-top { display: flex; align-items: center; gap: 5px; font-size: 11.5px; font-weight: 600; color: var(--muted); }
.setting-top ha-icon { --mdc-icon-size: 14px; }
.setting-value { font-size: 14px; font-weight: 650; letter-spacing: -.01em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.bars { display: flex; gap: 3px; margin-top: 4px; }
.bars i { flex: 1; height: 4px; border-radius: 999px; background: var(--track); transition: background-color .25s ease; }
.bars i.on { background: var(--active); box-shadow: 0 0 6px -1px var(--glow); }
.settings[hidden], .setting[hidden] { display: none; }
`;var qt=[{key:"suction_level",label:"Suction",glyph:"mdi:fan",names:{quiet:"Quiet",standard:"Standard",strong:"Strong",turbo:"Turbo"}},{key:"mop_pad_humidity",label:"Water",glyph:"mdi:water-outline",names:{slightly_dry:"Slightly dry",moist:"Moist",wet:"Wet"}},{key:"cleaning_route",label:"Route",glyph:"mdi:vector-polyline",names:{quick:"Quick",standard:"Standard",intensive:"Intensive",deep:"Deep"}}],Gt=[{value:"sweeping",label:"Vacuum",glyph:"mdi:broom"},{value:"mopping",label:"Mop",glyph:"mdi:water"},{value:"sweeping_and_mopping",label:"Both",glyph:"mdi:broom"},{value:"mopping_after_sweeping",label:"Then mop",glyph:"mdi:water-plus"}],an={docked:"Docked",cleaning:"Cleaning",paused:"Paused",returning:"Heading home",idle:"Idle",error:"Needs attention",unavailable:"Unavailable"};function rn(e){let t=e;if(typeof e==="string")try{t=JSON.parse(e.replace(/'/g,'"').replace(/\bTrue\b/g,"true").replace(/\bFalse\b/g,"false").replace(/\bNone\b/g,"null"))}catch{return[]}if(!t||typeof t!=="object")return[];return(Array.isArray(t)?t:Object.values(t)[0]??[]).filter((n)=>n&&typeof n.id==="number"&&typeof n.name==="string").map((n)=>({id:n.id,name:n.name,icon:n.icon}))}class xe extends HTMLElement{root=this.attachShadow({mode:"open"});config={entity:""};data;nodes={};roomChips=new Map;modeButtons=new Map;selected=new Set;busy=!1;mapSrc="";static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.entity?.startsWith("vacuum."))throw Error("Select a vacuum entity.");this.config={...e},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update()}getCardSize(){return 6}getGridOptions(){return{columns:12,rows:5,min_columns:6,min_rows:4}}static getStubConfig(e){return{entity:Object.keys(e.states).find((t)=>t.startsWith("vacuum."))||"vacuum.robot"}}get object(){return this.config.entity.split(".")[1]??""}e(e,t=""){return this.data?.states[t?`${e}.${this.object}_${t}`:this.config.entity]}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card||!this.config.entity)return;let e=r("style");e.textContent=Kt+V;let t=r("article","vacuum light");this.nodes.card=t;let i=r("header"),n=r("div","titles");this.nodes.name=r("h2"),this.nodes.status=r("p","status"),n.append(this.nodes.name,this.nodes.status),this.nodes.battery=r("span","chip");let a=r("img","product");a.alt="",Z(a,U("vacuum.webp")),i.append(n,this.nodes.battery,a);let s=r("div","map"),d=r("img");d.alt="Cleaning map",d.decoding="async",this.nodes.map=d,this.nodes.mapEmpty=r("div","map-empty"),this.nodes.mapEmpty.append(z("mdi:map-outline"),r("span","","Map not available yet")),this.nodes.progress=r("div","progress"),this.nodes.rooms=r("div","pins"),this.nodes.rooms.setAttribute("role","group"),this.nodes.rooms.setAttribute("aria-label","Rooms to clean"),s.append(d,this.nodes.rooms,this.nodes.mapEmpty,this.nodes.progress),this.nodes.mapBox=s,d.addEventListener("load",()=>this.layoutMap()),s.addEventListener("click",(o)=>{if(o.target.closest(".pin"))return;this.pickAt(o)}),this.resize=new ResizeObserver(()=>this.layoutMap()),this.resize.observe(s);let l=r("div","rooms-head");this.nodes.roomsHint=r("span","hint"),this.nodes.clear=r("button","clear","Clear"),this.nodes.clear.type="button",this.nodes.clear.addEventListener("click",()=>{this.selected.clear(),this.update()}),l.append(this.nodes.roomsHint,this.nodes.clear);let p=r("div","modes");p.setAttribute("role","radiogroup"),p.setAttribute("aria-label","Cleaning mode");for(let o of Gt){let u=r("button","mode");u.type="button",u.setAttribute("role","radio"),u.append(z(o.glyph),r("span","",o.label)),u.addEventListener("click",()=>void this.setMode(o.value)),p.append(u),this.modeButtons.set(o.value,u)}this.nodes.modes=p;let c=r("div","settings");for(let o of qt){let u=r("button","setting");u.type="button";let g=r("span","setting-top");g.append(z(o.glyph),r("span","setting-label",o.label));let f=r("span","bars");f.setAttribute("aria-hidden","true"),u.append(g,r("span","setting-value"),f),u.addEventListener("click",()=>void this.stepSetting(o.key)),c.append(u),this.settingButtons.set(o.key,u)}this.nodes.settings=c;let h=r("div","actions");this.nodes.primary=r("button","primary"),this.nodes.primary.type="button",this.nodes.primary.addEventListener("click",()=>void this.primary()),this.nodes.dock=r("button","secondary"),this.nodes.dock.type="button",this.nodes.dock.append(z("mdi:home-import-outline"),r("span","","Dock")),this.nodes.dock.addEventListener("click",()=>void this.call("vacuum","return_to_base",{entity_id:this.config.entity})),h.append(this.nodes.primary,this.nodes.dock),this.nodes.error=r("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0,t.append(i,s,l,p,c,h,this.nodes.error),this.root.replaceChildren(e,t),this.applyAppearance()}async call(e,t,i){if(this.busy||!this.data)return;this.busy=!0,this.setError(""),this.update();try{if(await this.data.callService(e,t,i),e==="dreame_vacuum")this.selected.clear()}catch(n){let a=`The vacuum didn't respond: ${n?.message||"try again"}`;this.setError(a),ie(this,a)}finally{this.busy=!1,this.update()}}primary(){let e=this.e("vacuum")?.state;if(e==="cleaning")return this.call("vacuum","pause",{entity_id:this.config.entity});if(e==="paused")return this.call("vacuum","start",{entity_id:this.config.entity});if(this.selected.size)return this.call("dreame_vacuum","vacuum_clean_segment",{entity_id:this.config.entity,segments:[...this.selected]});return this.call("vacuum","start",{entity_id:this.config.entity})}settingButtons=new Map;stepSetting(e){let t=this.e("select",e),i=(t?.attributes.options??[]).filter((a)=>a!=="unavailable");if(!t||!i.length)return;let n=i[(i.indexOf(t.state)+1)%i.length];return this.call("select","select_option",{entity_id:`select.${this.object}_${e}`,option:n})}setMode(e){return this.call("select","select_option",{entity_id:`select.${this.object}_cleaning_mode`,option:e})}setError(e){if(!this.nodes.error)return;E(this.nodes.error,e),this.nodes.error.hidden=!e}resize;mapRooms=[];calib;readMapRooms(e){let t=this.data?.states[`camera.${this.object}_map`],i=t?.attributes.rooms;this.calib=sn(t?.attributes.calibration_points);let n=new Map(e.map((a)=>[a.id,a]));this.mapRooms=i?Object.values(i).filter((a)=>Number.isFinite(a.x)).map((a)=>({id:a.room_id,name:n.get(a.room_id)?.name??a.name??`Room ${a.room_id}`,icon:n.get(a.room_id)?.icon??a.icon??"mdi:floor-plan",x:a.x,y:a.y,x0:Math.min(a.x0,a.x1),x1:Math.max(a.x0,a.x1),y0:Math.min(a.y0,a.y1),y1:Math.max(a.y0,a.y1)})):[]}layoutMap(){let e=this.nodes.mapBox,t=this.nodes.map;if(!e||!t.naturalWidth)return;let{clientWidth:i,clientHeight:n}=e,a=0,s=0,{naturalWidth:d,naturalHeight:l}=t;if(this.calib&&this.mapRooms.length){let o=this.mapRooms.flatMap((m)=>[this.calib.toImage(m.x0,m.y0),this.calib.toImage(m.x1,m.y1)]),u=o.map((m)=>m.x),g=o.map((m)=>m.y),f=18;a=Math.max(0,Math.min(...u)-18),s=Math.max(0,Math.min(...g)-18),d=Math.min(t.naturalWidth,Math.max(...u)+18)-a,l=Math.min(t.naturalHeight,Math.max(...g)+18)-s}let p=Math.min(i/d,n/l),c=(i-d*p)/2-a*p,h=(n-l*p)/2-s*p;Object.assign(t.style,{width:`${t.naturalWidth*p}px`,height:`${t.naturalHeight*p}px`,left:`${c}px`,top:`${h}px`}),this.mapScale={k:p,ox:c,oy:h};for(let o of this.mapRooms){let u=this.roomChips.get(o.id);if(!u||!this.calib)continue;let g=this.calib.toImage(o.x,o.y);u.style.left=`${c+g.x*p}px`,u.style.top=`${h+g.y*p}px`}}mapScale;pickAt(e){if(!this.calib||!this.mapScale||this.nodes.card.classList.contains("locked"))return;let t=this.nodes.mapBox.getBoundingClientRect(),i=(e.clientX-t.left-this.mapScale.ox)/this.mapScale.k,n=(e.clientY-t.top-this.mapScale.oy)/this.mapScale.k,a=this.calib.toVacuum(i,n),s=this.mapRooms.filter((d)=>a.x>=d.x0&&a.x<=d.x1&&a.y>=d.y0&&a.y<=d.y1).sort((d,l)=>(d.x1-d.x0)*(d.y1-d.y0)-(l.x1-l.x0)*(l.y1-l.y0))[0];if(!s)return;this.toggleRoom(s.id)}toggleRoom(e){if(this.selected.has(e))this.selected.delete(e);else this.selected.add(e);this.update()}renderRooms(e,t,i){this.readMapRooms(e);let n=this.mapRooms.length&&this.calib?this.mapRooms:[],a=new Set(n.map((s)=>s.id));for(let[s,d]of this.roomChips)if(!a.has(s))d.remove(),this.roomChips.delete(s);for(let s of[...this.selected])if(!e.some((d)=>d.id===s))this.selected.delete(s);for(let s of n){let d=this.roomChips.get(s.id);if(!d){d=r("button","pin"),d.type="button";let p=r("span","pin-dot");p.innerHTML='<svg viewBox="3 3 18 18" aria-hidden="true"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z" fill="currentColor"/></svg>',d.append(p,r("span","pin-label",s.name)),d.addEventListener("click",()=>this.toggleRoom(s.id)),this.nodes.rooms.append(d),this.roomChips.set(s.id,d)}let l=this.selected.has(s.id);d.classList.toggle("selected",l),d.classList.toggle("here",!!t&&t===s.name),d.setAttribute("aria-pressed",String(l)),d.setAttribute("aria-label",`${s.name}${l?", selected":""}`),d.disabled=i}this.nodes.card.classList.toggle("locked",i),this.layoutMap()}update(){if(!this.nodes.card||!this.data)return;let e=this.nodes,t=this.e("vacuum"),i=t?.state??"unavailable",n=Number.parseFloat(this.e("sensor","battery_level")?.state??t?.attributes.battery_level??""),a=this.e("binary_sensor","charging_state")?.state==="on",s=this.e("sensor","current_room")?.state??"",d=i==="cleaning"||i==="returning",l=i==="paused";E(e.name,this.config.name||"Robot vacuum");let p=i==="cleaning"&&s&&s!=="unknown"?` · ${s}`:"";E(e.status,(an[i]??se(i))+p),E(e.battery,Number.isFinite(n)?`${Math.round(n)}%${a?" ⚡":""}`:""),e.battery.hidden=!Number.isFinite(n);let c=this.data.states[`camera.${this.object}_map`],h=c?.attributes.entity_picture??"",o=!h?"":h.startsWith("data:")?h:`${h}${h.includes("?")?"&":"?"}t=${encodeURIComponent(c.state)}`;if(o!==this.mapSrc)this.mapSrc=o,e.map.src=o||"";e.map.hidden=!o,e.mapEmpty.hidden=!!o;let u=this.e("sensor","cleaned_area")?.state,g=this.e("sensor","cleaning_time")?.state,f=d||l?[u&&u!=="unknown"?`${u} m²`:"",g&&g!=="unknown"?`${g} min`:""].filter(Boolean):[];E(e.progress,f.join(" · ")),e.progress.hidden=!f.length;let m=rn(t?.attributes.rooms);this.renderRooms(m,s,d||this.busy);let k=m.filter((A)=>this.selected.has(A.id)).map((A)=>A.name);E(e.roomsHint,k.length?k.join(", "):this.mapRooms.length?"Tap rooms on the map to clean just those":""),e.clear.hidden=!k.length;let y=this.e("select","cleaning_mode")?.state??"",x=this.e("select","cleaning_mode")?.attributes.options??Gt.map((A)=>A.value);for(let[A,T]of this.modeButtons)T.hidden=!x.includes(A),T.classList.toggle("selected",y===A),T.setAttribute("aria-checked",String(y===A)),T.disabled=d||this.busy||!O(this.data);let v=y!=="mopping",w=y!=="sweeping";for(let A of qt){let T=this.settingButtons.get(A.key),S=this.e("select",A.key),P=(S?.attributes.options??[]).filter((H)=>H!=="unavailable"),R=P.indexOf(S?.state??""),M=A.key==="suction_level"?v:A.key==="mop_pad_humidity"?w:!0;T.hidden=!S||!P.length||!M;let F=R>=0?A.names[P[R]]??P[R].replace(/_/g," "):"–";E(T.querySelector(".setting-value"),F);let b=T.querySelector(".bars");if(b.childElementCount!==P.length)b.replaceChildren(...P.map(()=>r("i")));[...b.children].forEach((H,I)=>H.classList.toggle("on",I<=R));let _=P.length?P[(R+1)%P.length]:"";T.setAttribute("aria-label",`${A.label}: ${F}. Change to ${A.names[_]??_.replace(/_/g," ")}`),T.disabled=this.busy||!O(this.data)||S?.state==="unavailable"}e.settings.hidden=[...this.settingButtons.values()].every((A)=>A.hidden);let C=e.primary,L=i==="cleaning"?"Pause":l?"Resume":this.selected.size?`Clean ${this.selected.size} room${this.selected.size>1?"s":""}`:"Clean all",N=i==="cleaning"?"mdi:pause":"mdi:play";B(C,`${N} ${L}`,()=>[z(N),r("span","",L)]),C.disabled=this.busy||!O(this.data)||i==="unavailable"||i==="returning",e.dock.disabled=this.busy||!O(this.data)||i==="docked"||i==="returning";let D=this.e("sensor","error")?.state;if(!this.busy&&D&&!/^no.?error$/i.test(D)&&D!=="unknown"&&D!=="unavailable")this.setError(se(D));else if(!this.busy&&e.error.textContent&&!e.error.textContent.startsWith("The vacuum didn't"))this.setError("")}}function sn(e){if(!Array.isArray(e)||e.length<3)return;let[t,i,n]=e,a=i.vacuum.x-t.vacuum.x,s=n.vacuum.y-t.vacuum.y;if(!a||!s)return;let d=(i.map.x-t.map.x)/a,l=(i.map.y-t.map.y)/a,p=(n.map.x-t.map.x)/s,c=(n.map.y-t.map.y)/s,h=d*c-p*l;return{toImage:(o,u)=>({x:t.map.x+d*(o-t.vacuum.x)+p*(u-t.vacuum.y),y:t.map.y+l*(o-t.vacuum.x)+c*(u-t.vacuum.y)}),toVacuum:(o,u)=>{let g=o-t.map.x,f=u-t.map.y;return{x:t.vacuum.x+(c*g-p*f)/h,y:t.vacuum.y+(-l*g+d*f)/h}}}}var Yt=`:host {
  display: block;
  height: 100%;
  container-type: inline-size;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif;
}
* { box-sizing: border-box; }
button, select { font: inherit; cursor: pointer; }
button:disabled, select:disabled, input:disabled { cursor: default; opacity: .45; }
button:focus-visible, select:focus-visible, input:focus-visible, a:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
ha-icon { --mdc-icon-size: 18px; }

.tv.dark {
  --fg: #f3f6fc; --muted: #b0bdd0; --panel: #263951a8; --raised: #3c4c63b3; --well: #ffffff10;
  --border: #ffffff15; --active: #d8b674; --active-fg: #302717; --focus: #b7d3ff; --warn: #ffb5a3;
}

.tv {
  height: 100%;
  display: grid;
  grid-template-rows: auto 1fr;
  gap: 12px;
  padding: 22px;
  color: var(--fg);
  background: var(--panel);
  backdrop-filter: blur(24px);
  border: 1px solid var(--border);
  border-radius: 28px;
  min-width: 0;
}

header { display: flex; align-items: center; gap: 12px; }
.titles { flex: 1; min-width: 0; }
h2 { margin: 0; font-size: 22px; font-weight: 650; letter-spacing: -.02em; }
.status { margin: 4px 0 0; font-size: 13px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.power {
  width: 42px; height: 42px; border-radius: 50%; border: 0;
  display: grid; place-items: center; background: var(--well); color: var(--fg);
  transition: background-color .2s ease, color .2s ease;
}
.power.active { background: var(--active); color: var(--active-fg); }

.set { display: grid; justify-items: center; align-content: center; gap: 8px; min-height: 0; }
.frame { position: relative; width: min(100%, 440px); }
.photo { display: block; width: 100%; height: auto; filter: drop-shadow(0 14px 12px rgba(0, 0, 0, .22)); }
.screen { position: absolute; overflow: hidden; border-radius: 2px; background: #050506; }
.art {
  width: 100%; height: 100%; object-fit: cover; display: block;
  opacity: .35; filter: saturate(.6) brightness(.7);
  transition: opacity .5s ease, filter .5s ease;
}
.art[hidden] { display: none; }
.tv.on .art { opacity: 1; filter: none; }
.caption {
  font-size: 12px; font-weight: 600; color: var(--muted); text-decoration: none;
  max-width: 100%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
@media (hover: hover) { .caption:hover { color: var(--fg); } }

.controls { display: flex; align-items: center; gap: 10px; }
.round {
  width: 38px; height: 38px; flex: none; border-radius: 50%; border: 0;
  display: grid; place-items: center; background: var(--well); color: var(--fg);
}
.volume { flex: 1; min-width: 0; --h: 10px; }
.volume-label { width: 38px; font-size: 12px; font-weight: 600; color: var(--muted); text-align: right; font-variant-numeric: tabular-nums; }

.source {
  width: 100%; border: 0; border-radius: 14px; padding: 10px 12px;
  background: var(--well); color: var(--fg); font-size: 13px; font-weight: 600;
}
.source[hidden] { display: none; }

.error { margin: 0; font-size: 13px; color: var(--warn); }
.error[hidden] { display: none; }

.apps { display: flex; flex-wrap: wrap; gap: 7px; }
.app {
  border: 0; border-radius: 999px; padding: 8px 13px;
  font-size: 12.5px; font-weight: 600; color: var(--fg); background: var(--well);
  transition: background-color .2s ease, color .2s ease;
}
.app.selected { background: var(--active); color: var(--active-fg); }
.apps[hidden] { display: none; }

/* No TV photo: a drawn panel on a slim stand. */
.frame.drawn { aspect-ratio: 16 / 9.4; padding: 1.2%; border-radius: 10px; background: linear-gradient(160deg, #2a2d33, #0d0e10); box-shadow: 0 18px 26px -16px rgba(0, 0, 0, .45), inset 0 0 0 1px rgba(255, 255, 255, .08); margin-bottom: 14px; }
.frame.drawn::after { content: ''; position: absolute; left: 38%; right: 38%; bottom: -12px; height: 8px; border-radius: 0 0 6px 6px; background: linear-gradient(#3a3d44, #1c1e22); }
.frame.drawn .screen { inset: 1.2%; border-radius: 4px; }
.photo[hidden] { display: none; }
`;var dn={left:0.833,top:1.689,width:98.333,height:90.203},ln=[["Netflix","Netflix"],["YouTube AdFree","YouTube"],["YouTube","YouTube"],["Prime Video","Prime"],["Disney+","Disney+"],["Apple TV","Apple TV"],["NOW","NOW"],["Live TV","Live TV"]],cn=new Set(["a","an","and","of","the","in","on","at","to","for","with","by","or"]);function pn(e){return e.replace(/\.webp$/i,"").replace(/^\d+-/,"").split("-").map((t,i)=>i>0&&cn.has(t)?t:t.charAt(0).toUpperCase()+t.slice(1)).join(" ")}class we extends HTMLElement{root=this.attachShadow({mode:"open"});config={entity:""};data;nodes={};busy=!1;dailyDay="";setVolume=be((e)=>void this.call("volume_set",{volume_level:e/100}));static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.entity?.startsWith("media_player."))throw Error("Select the TV media player.");this.config={...e},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update()}getCardSize(){return 6}getGridOptions(){return{columns:12,rows:5,min_columns:6,min_rows:4}}get tv(){return this.data?.states[this.config.entity]}get site(){return(this.config.daily||"").replace(/\/$/,"")}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card||!this.config.entity)return;let e=r("style");e.textContent=Yt+V;let t=r("article","tv light");this.nodes.card=t;let i=r("header"),n=r("div","titles");this.nodes.name=r("h2"),this.nodes.status=r("p","status"),n.append(this.nodes.name,this.nodes.status),this.nodes.power=r("button","power"),this.nodes.power.type="button",this.nodes.power.append(z("mdi:power")),this.nodes.power.addEventListener("click",()=>void this.togglePower()),i.append(n,this.nodes.power);let a=r("div","set"),s=r("div","frame drawn"),d=r("img","photo");d.alt="",d.hidden=!0;let l=r("div","screen"),p=U("tv.webp"),c=(m)=>{let k=this.config.screen??dn;if(m&&d.getAttribute("src")!==p)d.src=p;if(!m)d.removeAttribute("src");d.hidden=!m,s.classList.toggle("drawn",!m),l.style.left=m?`${k.left}%`:"",l.style.top=m?`${k.top}%`:"",l.style.width=m?`${k.width}%`:"",l.style.height=m?`${k.height}%`:""},h=Pe(p);if(h)Fe(d,h),c(!0);ce(p).then((m)=>{if(m||h)c(m)});let o=r("img","art");o.alt="",o.decoding="async",o.addEventListener("error",()=>{o.hidden=!0}),o.addEventListener("load",()=>{o.hidden=!1}),this.nodes.art=o,l.append(o),s.append(d,l),a.append(s),this.nodes.caption=r("a","caption"),this.nodes.caption.href=this.site,this.nodes.caption.target="_blank",this.nodes.caption.rel="noopener",a.append(this.nodes.caption);let u=r("div","controls");this.nodes.mute=r("button","round"),this.nodes.mute.type="button",this.nodes.mute.addEventListener("click",()=>void this.call("volume_mute",{is_volume_muted:!this.tv?.attributes.is_volume_muted}));let g=r("input","volume");g.type="range",g.min="0",g.max="100",g.setAttribute("aria-label","Volume"),g.addEventListener("input",()=>{this.nodes.volumeLabel.textContent=`${g.value}%`,fe(g),this.setVolume(Number(g.value))}),g.addEventListener("change",()=>this.setVolume(Number(g.value),!0)),this.nodes.volume=g,this.nodes.volumeLabel=r("span","volume-label"),this.nodes.play=r("button","round"),this.nodes.play.type="button",this.nodes.play.addEventListener("click",()=>void this.call("media_play_pause")),u.append(this.nodes.mute,g,this.nodes.volumeLabel,this.nodes.play);let f=r("select","source");f.setAttribute("aria-label","Source"),f.addEventListener("change",()=>{if(f.value)this.call("select_source",{source:f.value})}),this.nodes.source=f,this.nodes.apps=r("div","apps"),this.nodes.error=r("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0,t.append(i,a,u,this.nodes.apps,f,this.nodes.error),this.root.replaceChildren(e,t),this.applyAppearance(),this.loadDaily()}async loadDaily(){let e=new Date().toISOString().slice(0,10);if(e===this.dailyDay)return;if(!this.site){this.nodes.caption.hidden=!0,this.nodes.art.hidden=!0,this.dailyDay=e;return}this.dailyDay=e,this.nodes.art.src=`${this.site}/latest.webp?d=${e}`,this.nodes.caption.textContent="Two of a Kind";try{let i=await(await fetch(`${this.site}/history.json?d=${e}`,{cache:"no-store"})).json(),n=i[i.length-1];if(n?.file)this.nodes.caption.textContent=`Two of a Kind · ${pn(n.file)}`}catch{}}async call(e,t={}){if(this.busy||!this.data)return;this.busy=!0,this.setError(""),this.update();try{await this.data.callService("media_player",e,{entity_id:this.config.entity,...t})}catch(i){let n=`The TV didn't respond: ${i?.message||"try again"}`;this.setError(n),ie(this,n)}finally{this.busy=!1,this.update()}}togglePower(){return this.call(this.tv?.state==="off"||this.tv?.state==="unavailable"?"turn_on":"turn_off")}setError(e){if(!this.nodes.error)return;E(this.nodes.error,e),this.nodes.error.hidden=!e}update(){if(!this.nodes.card||!this.data)return;this.loadDaily();let e=this.nodes,t=this.tv,i=t?.state??"unavailable",n=i!=="off"&&i!=="unavailable"&&i!=="standby",a=t?.attributes??{};E(e.name,this.config.name||"TV");let s=a.media_title||a.app_name||a.source;E(e.status,n?["On",s].filter(Boolean).join(" · "):i==="unavailable"?"Unavailable":"Off"),e.card.classList.toggle("on",n),e.power.classList.toggle("active",n),e.power.setAttribute("aria-label",n?"Turn the TV off":"Turn the TV on"),e.power.setAttribute("aria-pressed",String(n)),e.power.disabled=this.busy||!O(this.data)||i==="unavailable";let d=Math.round(Number(a.volume_level??0)*100),l=e.volume,p=this.root.activeElement===l||l.matches(":active");if(!p)l.value=String(d);E(e.volumeLabel,`${p?l.value:d}%`),l.disabled=!n||!O(this.data);let c=!!a.is_volume_muted;B(e.mute,String(c),()=>[z(c?"mdi:volume-off":"mdi:volume-high")]),e.mute.setAttribute("aria-label",c?"Unmute":"Mute"),e.mute.disabled=!n||this.busy;let h=i==="playing";B(e.play,String(h),()=>[z(h?"mdi:pause":"mdi:play")]),e.play.setAttribute("aria-label",h?"Pause":"Play"),e.play.disabled=!n||this.busy;let o=a.source_list??[],u=e.source,g=o.join("|");if(u.dataset.sig!==g){u.dataset.sig=g;let x=r("option","","More sources");x.value="",x.disabled=!0,u.replaceChildren(x,...o.map((v)=>{let w=r("option","",v);return w.value=v,w}))}u.hidden=!o.length;let f=ln.filter(([x])=>o.includes(x)),m=new Set,k=f.filter(([,x])=>m.has(x)?!1:(m.add(x),!0)),y=k.map(([x])=>x).join("|");if(e.apps.dataset.sig!==y)e.apps.dataset.sig=y,e.apps.replaceChildren(...k.map(([x,v])=>{let w=r("button","app",v);return w.type="button",w.dataset.source=x,w.addEventListener("click",()=>void this.call("select_source",{source:x})),w}));for(let x of e.apps.querySelectorAll(".app"))x.classList.toggle("selected",x.dataset.source===a.source),x.disabled=!n||this.busy;e.apps.hidden=!k.length,Te(this.root),u.value=a.source&&o.includes(a.source)&&!k.some(([x])=>x===a.source)?a.source:"",u.disabled=!n||this.busy}}var Jt=`:host {
  display: block;
  height: 100%;
  container-type: inline-size;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif;
}
* { box-sizing: border-box; }
button { font: inherit; cursor: pointer; }
button:disabled { cursor: default; opacity: .45; }
button:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
ha-icon { --mdc-icon-size: 18px; }
[hidden] { display: none !important; }

.dishwasher.dark {
  --fg: #f3f6fc; --muted: #b0bdd0; --panel: #263951a8; --raised: #3c4c63b3; --well: #ffffff10;
  --border: #ffffff15; --active: #d8b674; --active-fg: #302717; --focus: #b7d3ff;
  --primary: #f3f6fc; --primary-fg: #192536; --warn: #ffb5a3; --track: #ffffff14; --water: #8dbcf0;
}

.dishwasher {
  height: 100%;
  display: grid;
  grid-template-rows: auto minmax(96px, 1fr) auto auto auto auto;
  gap: 14px;
  padding: 22px;
  color: var(--fg);
  background: var(--panel);
  backdrop-filter: blur(24px);
  border: 1px solid var(--border);
  border-radius: 28px;
  min-width: 0;
}

header { display: flex; align-items: center; gap: 14px; }
.titles { flex: 1; min-width: 0; }
h2 { margin: 0; font-size: 22px; font-weight: 650; letter-spacing: -.02em; }
.status { margin: 4px 0 0; font-size: 13px; font-weight: 600; color: var(--fg); }
.detail { margin: 2px 0 0; font-size: 12.5px; color: var(--muted); }
.chip {
  font-size: 12px; font-weight: 600; color: var(--muted); align-self: flex-start;
  background: var(--well); border-radius: 999px; padding: 6px 11px; white-space: nowrap;
}
.chip.warn { color: var(--warn); }
.stage { display: grid; place-items: center; min-height: 0; }
.product { height: clamp(150px, 46cqi, 230px); width: auto; display: block; filter: drop-shadow(0 16px 14px rgba(0, 0, 0, .22)); }

.ring {
  --p: 0;
  width: 64px; height: 64px; flex: none; border-radius: 50%; position: relative;
  display: grid; place-items: center;
  background: conic-gradient(var(--water) calc(var(--p) * 1%), var(--track) 0);
  transition: background .6s ease;
}
.ring::after { content: ''; position: absolute; inset: 6px; border-radius: 50%; background: var(--raised); }
.ring-icon, .ring-percent { position: relative; z-index: 1; }
.ring-icon ha-icon { --mdc-icon-size: 26px; color: var(--muted); }
.ring-percent { display: none; font-size: 15px; font-weight: 700; font-variant-numeric: tabular-nums; }
.ring.show-percent .ring-icon { display: none; }
.ring.show-percent .ring-percent { display: block; }
.dishwasher[data-state="finished"] .ring-icon ha-icon { color: var(--water); }

.programs { display: flex; flex-wrap: wrap; gap: 7px; }
.program {
  border: 0; border-radius: 999px; padding: 8px 13px;
  font-size: 12.5px; font-weight: 600; color: var(--fg); background: var(--well);
  transition: background-color .2s ease, color .2s ease;
}
.program.selected { background: var(--active); color: var(--active-fg); }
.program.selected:disabled { opacity: 1; }

.options { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; background: var(--well); border-radius: 14px; padding: 4px; }
.option {
  display: inline-flex; align-items: center; justify-content: center; gap: 5px; min-width: 0;
  border: 0; border-radius: 10px; padding: 8px 6px; font-size: 12px; font-weight: 600;
  color: var(--muted); background: transparent; white-space: nowrap;
}
.option span { overflow: hidden; text-overflow: ellipsis; }
.option.selected { background: var(--raised); color: var(--fg); }

.actions { display: grid; grid-template-columns: 2fr 1fr; gap: 8px; }
.primary, .secondary {
  display: inline-flex; align-items: center; justify-content: center; gap: 7px;
  border: 0; border-radius: 16px; padding: 12px; font-weight: 650; font-size: 14px;
}
.primary { background: var(--primary); color: var(--primary-fg); }
.secondary { background: var(--well); color: var(--fg); }
.secondary.confirm { background: var(--warn); color: var(--primary-fg); }

.error { margin: 0; font-size: 13px; color: var(--warn); }

@container (max-width: 440px) {
  .options { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

.product-fallback { color: var(--muted); opacity: .5; }
.product-fallback ha-icon { --mdc-icon-size: 88px; }
.product[hidden], .product-fallback[hidden] { display: none; }
`;var un={intensiv_70:"Intensive 70°",auto_2:"Auto",eco_50:"Eco 50°",pre_rinse:"Pre-rinse",quick_65:"Quick 65°",quick_45:"Quick 45°",machine_care:"Machine care",glas_40:"Glass 40°",night_wash:"Silence"},gn=[["extra_dry","Extra dry","mdi:weather-sunny"],["vario_speed","Speed+","mdi:fast-forward"],["intensive_zone","Intensive zone","mdi:arrow-collapse-down"],["hygiene","Hygiene+","mdi:shield-check-outline"]],Xt={inactive:"Off",ready:"Ready",delayedstart:"Delayed start",run:"Washing",pause:"Paused",actionrequired:"Needs attention",finished:"Finished",error:"Error",aborting:"Stopping"},it=4000;function Qt(e){let t=e.replace(/^.*_program_/,"");return un[t]??t.replace(/_/g," ").replace(/^./,(i)=>i.toUpperCase())}class ke extends HTMLElement{root=this.attachShadow({mode:"open"});config={prefix:""};data;nodes={};optionButtons=[];busy=!1;confirmStop=0;confirmTimer;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.prefix)throw Error('Set the dishwasher entity prefix, e.g. "dishwasher".');this.config={...e},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update()}disconnectedCallback(){if(this.confirmTimer)clearTimeout(this.confirmTimer)}getCardSize(){return 5}getGridOptions(){return{columns:12,rows:4,min_columns:6,min_rows:3}}eid(e,t){return`${e}.${this.config.prefix}_${t}`}e(e,t){return this.data?.states[this.eid(e,t)]}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card||!this.config.prefix)return;let e=r("style");e.textContent=Jt+V;let t=r("article","dishwasher light");this.nodes.card=t;let i=r("header"),n=r("div","ring");n.setAttribute("role","img"),this.nodes.ring=n;let a=r("span","ring-icon");a.append(z("mdi:dishwasher")),this.nodes.percent=r("span","ring-percent"),n.append(a,this.nodes.percent);let s=r("div","titles");this.nodes.name=r("h2"),this.nodes.status=r("p","status"),this.nodes.detail=r("p","detail"),s.append(this.nodes.name,this.nodes.status,this.nodes.detail),this.nodes.door=r("span","chip");let d=r("img","product"),l=r("span","product-fallback");l.append(z("mdi:dishwasher")),Z(d,U("dishwasher.webp"),l),d.alt="",i.append(n,s,this.nodes.door);let p=r("div","stage");p.append(d,l),this.nodes.programs=r("div","programs"),this.nodes.programs.setAttribute("role","radiogroup"),this.nodes.programs.setAttribute("aria-label","Program");let c=r("div","options");for(let[o,u,g]of gn){let f=r("button","option");f.type="button",f.append(z(g),r("span","",u)),f.addEventListener("click",()=>{let m=this.e("switch",o)?.state==="on";this.call("switch",m?"turn_off":"turn_on",{entity_id:this.eid("switch",o)})}),this.optionButtons.push({key:o,button:f}),c.append(f)}this.nodes.options=c;let h=r("div","actions");this.nodes.start=r("button","primary"),this.nodes.start.type="button",this.nodes.start.addEventListener("click",()=>void this.start()),this.nodes.stop=r("button","secondary"),this.nodes.stop.type="button",this.nodes.stop.addEventListener("click",()=>void this.stop()),h.append(this.nodes.start,this.nodes.stop),this.nodes.error=r("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0,t.append(i,p,this.nodes.programs,c,h,this.nodes.error),this.root.replaceChildren(e,t),this.applyAppearance()}async call(e,t,i){if(this.busy||!this.data)return;this.busy=!0,this.setError(""),this.update();try{await this.data.callService(e,t,i)}catch(n){let a=`The dishwasher didn't respond: ${n?.message||"try again"}`;this.setError(a),ie(this,a)}finally{this.busy=!1,this.update()}}selected(){return this.e("select","selected_program")?.state??""}start(){let e=this.selected();if(!e||e==="unknown"){this.setError("Pick a program first.");return}return this.call("select","select_option",{entity_id:this.eid("select","active_program"),option:e})}stop(){if(Date.now()-this.confirmStop>it){if(this.confirmStop=Date.now(),this.confirmTimer)clearTimeout(this.confirmTimer);this.confirmTimer=setTimeout(()=>{this.confirmStop=0,this.update()},it),this.update();return}return this.confirmStop=0,this.call("button","press",{entity_id:this.eid("button","stop_program")})}setError(e){if(!this.nodes.error)return;E(this.nodes.error,e),this.nodes.error.hidden=!e}update(){if(!this.nodes.card||!this.data)return;let e=this.nodes,t=O(this.data),i=this.e("sensor","operation_state")?.state??"unavailable",n=i==="run"||i==="pause"||i==="delayedstart"||i==="aborting",a=Number(this.e("sensor","program_progress")?.state),s=Number.isFinite(a)?Math.max(0,Math.min(100,a)):n?0:i==="finished"?100:NaN,d=new Date(this.e("sensor","program_finish_time")?.state??""),l=this.e("sensor","door")?.state,p=this.e("binary_sensor","remote_start")?.state==="on",c=this.e("select","active_program")?.state;E(e.name,this.config.name||"Dishwasher"),e.card.dataset.state=i,E(e.status,[Xt[i]??(i==="unavailable"?"Unavailable":i),n&&c&&c!=="unknown"?Qt(c):""].filter(Boolean).join(" · "));let h="";if(n&&!Number.isNaN(d.getTime())){let C=Math.max(0,Math.round((d.getTime()-Date.now())/60000)),L=new Intl.DateTimeFormat(this.data.locale?.language||navigator.language,{hour:"2-digit",minute:"2-digit"}).format(d);h=`${C>=60?`${Math.floor(C/60)}h ${C%60}m`:`${C} min`} left · done at ${L}`}else if(i==="finished")h="Ready to unload";else if(!n&&!p&&i!=="unavailable")h="Turn on Remote Start on the dishwasher to start it from here";E(e.detail,h),e.detail.hidden=!h;let o=Number.isNaN(s)?0:s;e.ring.style.setProperty("--p",String(o)),e.ring.classList.toggle("show-percent",n&&!Number.isNaN(s)),e.ring.hidden=!n&&i!=="finished",E(e.percent,`${Math.round(o)}%`),e.ring.setAttribute("aria-label",n?`${Math.round(o)}% done`:Xt[i]??i),E(e.door,l==="open"?"Door open":l==="locked"?"Locked":l==="closed"?"Door closed":""),e.door.hidden=!e.door.textContent,e.door.classList.toggle("warn",l==="open");let u=this.e("select","selected_program"),g=u?.attributes.options??[],f=g.join("|");if(e.programs.dataset.sig!==f)e.programs.dataset.sig=f,e.programs.replaceChildren(...g.map((C)=>{let L=r("button","program",Qt(C));return L.type="button",L.dataset.option=C,L.setAttribute("role","radio"),L.addEventListener("click",()=>void this.call("select","select_option",{entity_id:this.eid("select","selected_program"),option:C})),L}));let m=n&&c&&c!=="unknown"?c:u?.state;for(let C of e.programs.querySelectorAll(".program")){let L=C.dataset.option===m;C.classList.toggle("selected",L),C.setAttribute("aria-checked",String(L)),C.disabled=n||this.busy||!t}e.programs.hidden=!g.length;for(let{key:C,button:L}of this.optionButtons){let N=this.e("switch",C);L.hidden=!N;let D=N?.state==="on";L.classList.toggle("selected",D),L.setAttribute("aria-pressed",String(D)),L.disabled=n||this.busy||!t||!N||N.state==="unavailable"}let k=e.start,y=n?i==="pause"?"Paused":"Running":"Start";B(k,y,()=>[z(n?"mdi:progress-clock":"mdi:play"),r("span","",y)]),k.disabled=n||this.busy||!t||!p||l==="open"||i==="unavailable";let x=Date.now()-this.confirmStop<it,v=e.stop,w=x?"Tap to stop":"Stop";B(v,w,()=>[z("mdi:stop"),r("span","",w)]),v.classList.toggle("confirm",x),v.disabled=!n||this.busy||!t}}var Zt=`:host {
  display: block;
  height: 100%;
  container-type: inline-size;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
}
* { box-sizing: border-box; }
button { font: inherit; color: inherit; cursor: pointer; }
button:disabled { cursor: default; }
button:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
ha-icon { --mdc-icon-size: 18px; }
[hidden] { display: none !important; }

.printer {
  height: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: auto minmax(0, 1fr) auto auto;
  gap: 16px;
  padding: 22px;
  color: var(--fg);
  border-radius: 28px;
  min-width: 0;
}

header { display: flex; align-items: flex-start; gap: 14px; }
.product[hidden] { display: none; }
.titles { flex: 1; min-width: 0; }
h2 { margin: 0; font-size: 22px; font-weight: 650; letter-spacing: -.02em; }
.status { margin: 4px 0 0; font-size: 13px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.detail { margin: 2px 0 0; font-size: 12.5px; color: var(--muted); }
.chip { font-size: 12px; font-weight: 600; color: var(--muted); background: var(--well); border-radius: 999px; padding: 6px 11px; white-space: nowrap; }
.chip.warn { color: var(--warn); }

/* Body: stage over the details; side by side once the card is wide (the overview strip). */
.body { display: grid; gap: 16px; min-height: 0; grid-template-columns: minmax(0, 1fr); grid-template-rows: auto auto; align-content: start; }
.side { display: grid; gap: 14px; align-content: start; min-width: 0; }

.stage {
  -webkit-appearance: none; appearance: none; border: 0; padding: 0;
  position: relative; display: block; height: clamp(170px, 46cqi, 250px); overflow: hidden;
  border-radius: 20px; background: transparent;
}
.stage:disabled { cursor: default; }
.view { position: absolute; inset: 0; width: 100%; height: 100%; }
.view { object-fit: contain; padding: 10px; filter: drop-shadow(0 12px 16px rgba(0, 0, 0, .22)); }
.stage.camera { background: #0d0d0f; box-shadow: inset 0 0 0 1px var(--rim-low); }
.stage.camera .view { object-fit: cover; padding: 0; filter: none; }
.product { height: 84px; margin: -8px 0; width: auto; display: block; flex: none; object-fit: contain; filter: drop-shadow(0 16px 14px rgba(0, 0, 0, .22)); }
.badge {
  position: absolute; top: 10px; left: 10px; font-size: 11.5px; font-weight: 700; letter-spacing: .02em;
  padding: 4px 9px; border-radius: 999px; color: #fff; background: rgba(0, 0, 0, .45);
  -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px);
}
.stage.camera .badge::before { content: ''; display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: #ff453a; margin-right: 6px; vertical-align: 1px; }

.progress { display: grid; gap: 8px; }
.meta { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }
.pct { font-size: 30px; font-weight: 300; letter-spacing: -.04em; line-height: 1; font-variant-numeric: tabular-nums; }
.layers { font-size: 12.5px; font-weight: 600; color: var(--muted); font-variant-numeric: tabular-nums; }
.bar { height: 10px; border-radius: 999px; background: var(--track); overflow: hidden; }
.fill { height: 100%; border-radius: 999px; background: var(--active); box-shadow: 0 0 12px -2px var(--glow); transition: width .6s cubic-bezier(.16, 1, .3, 1); }
.printer[data-state="finish"] .fill { background: #30d158; box-shadow: none; }

.temps { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.temp { display: grid; gap: 4px; padding: 10px 12px; border-radius: 16px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); }
.temp-label { display: flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 600; color: var(--muted); }
.temp-label ha-icon { --mdc-icon-size: 15px; }
.temp-reading { display: flex; align-items: baseline; gap: 6px; font-variant-numeric: tabular-nums; }
.temp-value { font-size: 18px; font-weight: 650; letter-spacing: -.02em; }
.temp-target { font-size: 12.5px; font-weight: 600; color: var(--muted); }
.temp.heating .temp-value { color: #f08c00; }

.ams { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
.slot { display: grid; justify-items: start; gap: 6px; padding: 10px; border-radius: 16px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); min-width: 0; }
.swatch {
  width: 24px; height: 24px; border-radius: 50%;
  background: var(--c, transparent);
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, .18), inset 0 2px 3px rgba(255, 255, 255, .5), 0 3px 6px -2px rgba(0, 0, 0, .3);
}
.slot.empty .swatch { box-shadow: none; border: 1.5px dashed var(--muted); opacity: .6; }
.slot-name { font-size: 12.5px; font-weight: 650; max-width: 100%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.slot-meta { font-size: 12px; font-weight: 600; color: var(--muted); }
.slot.empty .slot-name { color: var(--muted); }
.slot.active { box-shadow: inset 0 0 0 2px var(--active); }

.actions { display: flex; gap: 18px; }
.action { display: grid; justify-items: center; gap: 6px; }
.round {
  -webkit-appearance: none; appearance: none; border: 0;
  width: 52px; height: 52px; display: grid; place-items: center; border-radius: 50%;
  background: var(--well); color: var(--fg); box-shadow: inset 0 1px 0 var(--rim-soft), inset 0 0 0 1px var(--rim-low);
  transition: background-color .25s ease, color .25s ease, box-shadow .35s ease;
}
.round ha-icon { --mdc-icon-size: 22px; }
.round:disabled { opacity: .45; }
@media (hover: hover) { .round:hover:not(:disabled) { background: var(--well-hover); } }
.round.lit { background: var(--active); color: var(--active-fg); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .55), 0 8px 20px -8px var(--glow); }
.round.confirm { background: #ff453a; color: #fff; }
.action-label { font-size: 12px; font-weight: 600; color: var(--muted); }

.error { margin: 0; font-size: 13px; color: var(--warn); }

/* Wide (the overview strip): stage on the left, details on the right, actions under them. */
@container (min-width: 760px) {
  .printer { grid-template-columns: minmax(0, 1fr) auto; grid-template-rows: auto auto auto; }
  .printer > header { grid-column: 1; }
  .printer > .actions { grid-column: 2; grid-row: 1; align-self: start; gap: 14px; }
  .printer > .body, .printer > .error { grid-column: 1 / -1; }
  .round { width: 44px; height: 44px; }
  .body { grid-template-columns: minmax(220px, 300px) minmax(0, 1fr); grid-template-rows: none; align-items: stretch; }
  .side { grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr); grid-template-rows: auto auto; column-gap: 20px; align-content: center; }
  .progress { grid-column: 1 / -1; }
  .stage { height: 200px; }
}
@container (max-width: 380px) {
  .ams { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

`;var fn={running:"Printing",pause:"Paused",finish:"Finished",failed:"Failed",idle:"Idle",prepare:"Preparing",slicing:"Slicing",init:"Starting",offline:"Offline",unknown:"Unknown"},bn=new Set(["running","pause","prepare","slicing","init"]),nt=4000,vn=1e4;function at(e){return e.replace(/_/g," ").replace(/^./,(t)=>t.toUpperCase())}function yn(e){return e&&/^#[0-9a-f]{6}/i.test(e)&&!/^#[0-9a-f]{6}00$/i.test(e)?e.slice(0,7):""}class _e extends HTMLElement{root=this.attachShadow({mode:"open"});config={prefix:""};data;nodes={};busy=!1;confirmStop=0;confirmTimer;cameraTimer;showModel=!1;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.prefix)throw Error('Set the printer entity prefix, e.g. "p1s_01p00a3b0800406".');this.config={...e},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update(),this.cameraTimer=setInterval(()=>this.refreshCamera(),vn)}disconnectedCallback(){if(this.confirmTimer)clearTimeout(this.confirmTimer);if(this.cameraTimer)clearInterval(this.cameraTimer)}getCardSize(){return 5}getGridOptions(){return{columns:12,rows:4,min_columns:6,min_rows:3}}eid(e,t){return`${e}.${this.config.prefix}_${t}`}e(e,t){return this.data?.states[this.eid(e,t)]}st(e){return this.e("sensor",e)?.state}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card||!this.config.prefix)return;let e=r("style");e.textContent=Zt+V;let t=r("article","printer light");this.nodes.card=t;let i=r("header"),n=r("div","titles");this.nodes.name=r("h2"),this.nodes.status=r("p","status"),this.nodes.detail=r("p","detail"),n.append(this.nodes.name,this.nodes.status,this.nodes.detail),this.nodes.chip=r("span","chip");let a=r("img","product");a.alt="",Z(a,U("printer.webp")),i.append(n,this.nodes.chip,a);let s=r("button","stage");s.type="button",s.addEventListener("click",()=>{this.showModel=!this.showModel,this.update()}),this.nodes.stage=s,this.nodes.view=r("img","view"),this.nodes.view.alt="",this.nodes.badge=r("span","badge"),s.append(this.nodes.view,this.nodes.badge);let d=r("div","progress"),l=r("div","bar");this.nodes.fill=r("div","fill"),l.append(this.nodes.fill);let p=r("div","meta");this.nodes.pct=r("span","pct"),this.nodes.layers=r("span","layers"),p.append(this.nodes.pct,this.nodes.layers),d.append(p,l),this.nodes.progress=d;let c=r("div","temps");for(let[f,m,k]of[["nozzle","Nozzle","mdi:printer-3d-nozzle-heat-outline"],["bed","Bed","mdi:radiator"]]){let y=r("div","temp"),x=r("span","temp-label");x.append(z(k),r("span","",m)),this.nodes[`${f}Value`]=r("span","temp-value"),this.nodes[`${f}Target`]=r("span","temp-target");let v=r("span","temp-reading");v.append(this.nodes[`${f}Value`],this.nodes[`${f}Target`]),y.append(x,v),c.append(y)}this.nodes.ams=r("div","ams"),this.nodes.ams.setAttribute("aria-label","Filament");let h=r("div","actions"),o=(f,m,k,y)=>{let x=r("button",`round ${f}`);x.type="button",x.setAttribute("aria-label",k),x.title=k,x.append(z(m)),x.addEventListener("click",y);let v=r("div","action");return v.append(x,r("span","action-label",k)),h.append(v),x};this.nodes.light=o("light-btn","mdi:lightbulb-outline","Light",()=>{let f=this.e("light","chamber_light")?.state==="on";this.call("light",f?"turn_off":"turn_on",{entity_id:this.eid("light","chamber_light")})}),this.nodes.camera=o("camera-btn","mdi:cctv","Camera",()=>J(this,this.eid("camera","camera"))),this.nodes.pause=o("pause-btn","mdi:pause","Pause",()=>{let f=this.st("print_status")==="pause";this.call("button","press",{entity_id:this.eid("button",f?"resume_printing":"pause_printing")})}),this.nodes.stop=o("stop-btn","mdi:stop","Stop",()=>void this.stop()),this.nodes.error=r("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0;let u=r("div","body"),g=r("div","side");g.append(d,c,this.nodes.ams),u.append(s,g),t.append(i,u,h,this.nodes.error),this.root.replaceChildren(e,t),this.applyAppearance()}async call(e,t,i){if(this.busy||!this.data)return;this.busy=!0,this.setError(""),this.update();try{await this.data.callService(e,t,i)}catch(n){let a=`The printer didn't respond: ${n?.message||"try again"}`;this.setError(a),ie(this,a)}finally{this.busy=!1,this.update()}}stop(){if(Date.now()-this.confirmStop>nt){if(this.confirmStop=Date.now(),this.confirmTimer)clearTimeout(this.confirmTimer);this.confirmTimer=setTimeout(()=>{this.confirmStop=0,this.update()},nt),this.update();return}return this.confirmStop=0,this.call("button","press",{entity_id:this.eid("button","stop_printing")})}setError(e){if(!this.nodes.error)return;E(this.nodes.error,e),this.nodes.error.hidden=!e}refreshCamera(){let e=this.nodes.view;if(!e||e.dataset.kind!=="camera"||document.hidden)return;let t=this.e("camera","camera")?.attributes.entity_picture;if(t)e.src=`${t}${t.includes("?")?"&":"?"}t=${Date.now()}`}update(){if(!this.nodes.card||!this.data)return;let e=this.nodes,t=O(this.data),i=this.st("print_status")??"unavailable",n=this.e("binary_sensor","online")?.state!=="off"&&i!=="offline"&&i!=="unavailable",a=bn.has(i),s=this.st("current_stage")??"idle",d=this.st("task_name"),l=!!d&&!["unknown","unavailable",""].includes(d),p=Math.max(0,Math.min(100,Number(this.st("print_progress"))||0)),c=Number(this.st("current_layer")),h=Number(this.st("total_layer_count")),o=new Date(this.st("end_time")??""),u=Number(this.st("remaining_time")),g=this.data.locale?.language||navigator.language;e.card.dataset.state=i,E(e.name,this.config.name||this.st("printer_name")||"Printer");let f=fn[i]??at(i);E(e.status,[n?f:"Offline",l&&i!=="idle"?d:""].filter(Boolean).join(" · "));let m="";if(a&&i!=="pause"){let _=Number.isFinite(u)?Math.round(u*60):NaN,H=!Number.isNaN(o.getTime())?new Intl.DateTimeFormat(g,{hour:"2-digit",minute:"2-digit"}).format(o):"";if(i==="running"&&Number.isFinite(_)&&_>0)m=`${_>=60?`${Math.floor(_/60)}h ${_%60}m`:`${_} min`} left${H?` · done at ${H}`:""}`;else if(s!=="idle")m=at(s)}else if(i==="pause")m=s.startsWith("paused_")?at(s.replace(/^paused_/,"")):"Paused";else if(i==="finish"&&!Number.isNaN(o.getTime()))m=`Finished at ${new Intl.DateTimeFormat(g,{hour:"2-digit",minute:"2-digit"}).format(o)}`;else if(i==="finish")m="Ready for the next print";else if(n)m="Ready to print";E(e.detail,m),e.detail.hidden=!m;let k=this.e("binary_sensor","hms_errors")?.state==="on"||this.e("binary_sensor","print_error")?.state==="on";E(e.chip,k?"Needs attention":n?"":"Offline"),e.chip.hidden=!e.chip.textContent,e.chip.classList.toggle("warn",k);let y=this.e("camera","camera"),x=this.e("image","cover_image"),v=a&&!!y&&y.state!=="unavailable"&&!this.showModel,w=l?x?.attributes.entity_picture:void 0,C=v?y?.attributes.entity_picture:w,L=e.view,N=v?"camera":"model";if(C){if(L.dataset.kind!==N||N==="model"&&L.dataset.src!==C)L.dataset.kind=N,L.dataset.src=C,L.src=N==="camera"?`${C}${C.includes("?")?"&":"?"}t=${Date.now()}`:C}else L.removeAttribute("src"),delete L.dataset.kind,delete L.dataset.src;L.hidden=!C,e.stage.classList.toggle("camera",v),e.stage.hidden=!C,E(e.badge,v?"Live":C&&a?"Model":""),e.badge.hidden=!e.badge.textContent,e.stage.setAttribute("aria-label",v?"Camera. Tap to show the model":"Model preview"),e.stage.disabled=!a;let D=a||i==="finish";e.progress.hidden=!D,e.fill.style.width=`${i==="finish"?100:p}%`,E(e.pct,`${Math.round(i==="finish"?100:p)}%`),E(e.layers,Number.isFinite(c)&&Number.isFinite(h)&&h>0?`Layer ${c} of ${h}`:"");for(let _ of["nozzle","bed"]){let H=Number(this.st(`${_}_temperature`)),I=Number(this.st(`${_}_target_temperature`));E(e[`${_}Value`],Number.isFinite(H)?`${Math.round(H)}°`:"–"),E(e[`${_}Target`],Number.isFinite(I)&&I>0?`→ ${Math.round(I)}°`:""),e[`${_}Value`].parentElement.parentElement.classList.toggle("heating",Number.isFinite(I)&&I>0)}let A=[1,2,3,4].map((_)=>this.e("sensor",`ams_1_tray_${_}`)).filter(Boolean),T=this.e("sensor","externalspool_external_spool"),S=A.length?A:T?[T]:[],P=S.map((_)=>`${_.state}|${_.attributes.color}|${_.attributes.active}|${_.attributes.remain}`).join(";");if(e.ams.dataset.sig!==P)e.ams.dataset.sig=P,e.ams.replaceChildren(...S.map((_,H)=>{let I=_.attributes,K=I.empty===!0||_.state==="Empty",Q=r("div",`slot${K?" empty":""}${I.active?" active":""}`),ue=r("span","swatch"),le=yn(I.color);if(le)ue.style.setProperty("--c",le);let q=K?"Empty":String(I.name||_.state).replace(/^Bambu\s+/,""),te=Number(I.remain);return Q.append(ue,r("span","slot-name",q),r("span","slot-meta",K?`Slot ${I.slot??H+1}`:te>=0?`${te}%`:String(I.type||""))),Q.title=K?`Slot ${I.slot??H+1}: empty`:`${I.name||_.state}${te>=0?`, ${te}% left`:""}`,Q}));e.ams.hidden=!S.length;let R=this.e("light","chamber_light");e.light.parentElement.hidden=!R,e.light.classList.toggle("lit",R?.state==="on"),e.light.setAttribute("aria-pressed",String(R?.state==="on")),e.light.disabled=!t||this.busy||!R||R.state==="unavailable",e.camera.parentElement.hidden=!y;let M=!!this.e("button","pause_printing")||!!this.e("button","resume_printing");e.pause.parentElement.hidden=!M||!a;let F=i==="pause";B(e.pause,String(F),()=>[z(F?"mdi:play":"mdi:pause")]),E(e.pause.parentElement.querySelector(".action-label"),F?"Resume":"Pause"),e.pause.disabled=!t||this.busy;let b=Date.now()-this.confirmStop<nt;e.stop.parentElement.hidden=!this.e("button","stop_printing")||!a,e.stop.classList.toggle("confirm",b),E(e.stop.parentElement.querySelector(".action-label"),b?"Tap again":"Stop"),e.stop.disabled=!t||this.busy}}function ei(e,t){let i=Number(t);if(t===void 0||t===""||!Number.isFinite(i))return"–";if(e==="ping")return i>=60000?"–":String(Math.round(i));return i>=100?String(Math.round(i)):i.toFixed(1)}var ti=`:host {
  display: block;
  height: 100%;
  container-type: inline-size;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
}
* { box-sizing: border-box; }
button { font: inherit; color: inherit; cursor: pointer; -webkit-appearance: none; appearance: none; border: 0; background: none; padding: 0; text-align: left; }
button:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
ha-icon { --mdc-icon-size: 18px; }
[hidden] { display: none !important; }

.network { height: 100%; display: grid; grid-template-rows: auto auto 1fr; align-content: start; gap: 12px; padding: 22px; color: var(--fg); border-radius: 28px; min-width: 0; }

header { display: flex; align-items: flex-start; gap: 14px; }
.titles { flex: 1; min-width: 0; }
h2 { margin: 0; font-size: 22px; font-weight: 650; letter-spacing: -.02em; }
.status { display: inline-flex; align-items: center; gap: 7px; margin-top: 4px; font-size: 13px; font-weight: 600; border-radius: 8px; }
.glyph { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; background: var(--well); color: var(--muted); box-shadow: inset 0 0 0 1px var(--rim-low); }
.glyph ha-icon { --mdc-icon-size: 22px; }

.dot { width: 8px; height: 8px; border-radius: 50%; flex: none; background: var(--muted); opacity: .5; }
.network[data-internet="up"] .status .dot { background: #30d158; opacity: 1; box-shadow: 0 0 0 3px rgba(48, 209, 88, .18); }
.network[data-internet="down"] .status .dot { background: #ff453a; opacity: 1; box-shadow: 0 0 0 3px rgba(255, 69, 58, .2); }
.network[data-internet="down"] .status { color: #ff453a; }

.speeds { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
.reading { display: grid; gap: 2px; padding: 8px 12px; border-radius: 16px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); min-width: 0; }
.reading-label { display: flex; align-items: center; gap: 5px; font-size: 12px; font-weight: 600; color: var(--muted); }
.reading-label ha-icon { --mdc-icon-size: 15px; }
.reading-line { display: flex; align-items: baseline; gap: 4px; font-variant-numeric: tabular-nums; white-space: nowrap; }
.reading-value { font-size: 20px; font-weight: 600; letter-spacing: -.03em; }
.reading-unit { font-size: 12px; font-weight: 600; color: var(--muted); }
.caption-row { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; margin: 6px 2px 0; }
.caption { font-size: 12px; font-weight: 600; color: var(--muted); }
.link { font-size: 12px; font-weight: 650; color: var(--fg); padding: 2px 4px; border-radius: 6px; }
.link:disabled { color: var(--muted); cursor: default; }
@media (hover: hover) { .link:hover:not(:disabled) { text-decoration: underline; } }

.dns { display: flex; align-items: center; gap: 10px; padding: 8px 10px 8px 8px; border-radius: 16px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); }
.dns-icon { width: 34px; height: 34px; flex: none; border-radius: 50%; display: grid; place-items: center; background: rgba(48, 209, 88, .16); color: #1f9d48; }
.dns.off .dns-icon { background: var(--well); color: var(--muted); }
.dns-text { display: grid; flex: 1; min-width: 0; }
.dns-title { font-size: 14px; font-weight: 650; }
.dns-sub { font-size: 12px; font-weight: 500; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.pill { flex: none; font-size: 12px; font-weight: 650; padding: 7px 11px; border-radius: 999px; background: var(--raised, rgba(255,255,255,.7)); box-shadow: inset 0 0 0 1px var(--rim-low); white-space: nowrap; }
.pill:disabled { opacity: .5; }
.toggle { flex: none; width: 44px; height: 26px; border-radius: 999px; padding: 3px; background: var(--track); transition: background-color .25s ease; }
.toggle .knob { display: block; width: 20px; height: 20px; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0, 0, 0, .3); transition: transform .25s cubic-bezier(.2, .8, .2, 1); }
.toggle.on { background: #30d158; }
.toggle.on .knob { transform: translateX(18px); }
.toggle:disabled { opacity: .5; }

.section-head { display: flex; justify-content: space-between; align-items: baseline; font-size: 13px; font-weight: 650; margin: 0 2px 6px; }
.muted { color: var(--muted); font-weight: 600; font-size: 12px; }
.devices { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }
.device { display: flex; align-items: center; gap: 10px; padding: 6px 10px; min-width: 0; border-radius: 14px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); }
.device-icon { width: 30px; height: 30px; flex: none; border-radius: 50%; display: grid; place-items: center; background: var(--well); color: var(--muted); }
.device.on .device-icon { color: var(--fg); }
.device-text { display: grid; min-width: 0; flex: 1; }
.device-name { font-size: 14px; font-weight: 650; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.device-sub { font-size: 12px; font-weight: 500; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.device.on .dot { background: #30d158; opacity: 1; }
.device.warn .device-sub { color: var(--warn); }

/* Wide (a full-width strip): speed on the left, devices on the right. */
@container (min-width: 760px) {
  .network { grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr); grid-template-rows: auto auto 1fr; column-gap: 28px; }
  header { grid-column: 1 / -1; }
  .speed { align-self: start; }
  .dns { grid-column: 1; grid-row: 3; align-self: start; }
  .tailscale { grid-column: 2; grid-row: 2 / span 2; }
}
@container (max-width: 360px) { .devices { grid-template-columns: minmax(0, 1fr); } }
`;var wn=300000,kn=14;function _n(e){let t=Math.round(e/60000);if(t<60)return`${t} min ago`;let i=Math.round(t/60);if(i<48)return`${i}h ago`;return`${Math.round(i/24)} days ago`}class Ee extends HTMLElement{root=this.attachShadow({mode:"open"});config={};data;nodes={};rows=[];tick;testing=0;busy=!1;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){this.config={...e},this.nodes={},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update(),this.tick=setInterval(()=>this.update(),60000)}disconnectedCallback(){if(this.tick)clearInterval(this.tick)}getCardSize(){return 4}getGridOptions(){return{columns:6,rows:4,min_columns:4,min_rows:3}}s(e){return e?this.data?.states[e]:void 0}pingBase(){return this.config.ping?.replace(/^binary_sensor\./,"")??""}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card)return;let e=r("style");e.textContent=ti+V;let t=r("article","network light");this.nodes.card=t;let i=r("header"),n=r("div","titles");this.nodes.name=r("h2");let a=r("button","status");a.type="button",a.addEventListener("click",()=>J(this,this.config.ping??"")),this.nodes.dot=r("span","dot"),this.nodes.statusText=r("span"),a.append(this.nodes.dot,this.nodes.statusText),this.nodes.status=a,n.append(this.nodes.name,a);let s=r("span","glyph");s.append(z("mdi:router-wireless")),i.append(n,s);let d=r("section","speed"),l=r("div","speeds");for(let[m,k,y,x]of[["download","Download","mdi:arrow-down","Mb/s"],["upload","Upload","mdi:arrow-up","Mb/s"],["ping","Ping","mdi:timer-outline","ms"]]){let v=r("button","reading");v.type="button",v.addEventListener("click",()=>J(this,`sensor.${this.config.speedtest}_${m}`));let w=r("span","reading-label");w.append(z(y),r("span","",k)),this.nodes[`${m}Value`]=r("span","reading-value");let C=r("span","reading-line");C.append(this.nodes[`${m}Value`],r("span","reading-unit",x)),v.append(w,C),l.append(v)}let p=r("div","caption-row");this.nodes.speedWhen=r("span","caption"),this.nodes.run=r("button","link"),this.nodes.run.type="button",this.nodes.run.textContent="Run test",this.nodes.run.addEventListener("click",()=>void this.runTest()),p.append(this.nodes.speedWhen,this.nodes.run),d.append(l,p),this.nodes.speed=d;let c=r("section","dns"),h=r("span","dns-icon");h.append(z("mdi:shield-check-outline"));let o=r("div","dns-text");this.nodes.dnsTitle=r("span","dns-title"),this.nodes.dnsSub=r("span","dns-sub"),o.append(this.nodes.dnsTitle,this.nodes.dnsSub),this.nodes.pause=r("button","pill"),this.nodes.pause.type="button",this.nodes.pause.textContent="Pause 5 min",this.nodes.pause.addEventListener("click",()=>void this.call("button","press",{entity_id:`button.${this.config.dns}_disable_ad_blocking_for_5_minutes`})),this.nodes.toggle=r("button","toggle"),this.nodes.toggle.type="button",this.nodes.toggle.setAttribute("role","switch"),this.nodes.toggle.setAttribute("aria-label","Ad blocking"),this.nodes.toggle.append(r("span","knob")),this.nodes.toggle.addEventListener("click",()=>{let m=this.s(`switch.${this.config.dns}_enable_ad_blocking`)?.state==="on";this.call("switch",m?"turn_off":"turn_on",{entity_id:`switch.${this.config.dns}_enable_ad_blocking`})}),c.append(h,o,this.nodes.pause,this.nodes.toggle),this.nodes.dns=c;let u=r("section","tailscale"),g=r("div","section-head");g.append(r("span","","Tailscale")),this.nodes.tsSummary=r("span","muted"),g.append(this.nodes.tsSummary);let f=r("ul","devices");this.rows=(this.config.devices??[]).map((m)=>{let k=r("li","device"),y=r("span","device-icon");y.append(z(m.icon||"mdi:devices"));let x=r("span","device-text"),v=r("span","device-sub");x.append(r("span","device-name",m.name||m.prefix),v);let w=r("span","dot");return k.append(y,x,w),f.append(k),{device:m,row:k,sub:v,dot:w}}),u.append(g,f),this.nodes.tailscale=u,t.append(i,d,c,u),this.root.replaceChildren(e,t),this.applyAppearance()}async call(e,t,i){if(this.busy||!this.data)return;this.busy=!0,this.update();try{await this.data.callService(e,t,i)}catch{}finally{this.busy=!1,this.update()}}async runTest(){if(!this.data||this.testing)return;this.testing=Date.now(),this.update();try{await this.data.callService("homeassistant","update_entity",{entity_id:`sensor.${this.config.speedtest}_download`})}catch{}setTimeout(()=>{this.testing=0,this.update()},60000)}update(){if(!this.nodes.card||!this.data)return;let e=this.nodes,t=this.data.locale?.language||navigator.language;E(e.name,this.config.name||"Network");let i=this.s(this.config.ping),n=this.pingBase(),a=Number(this.s(`sensor.${n}_round_trip_time_average`)?.state),s=Number(this.s(`sensor.${n}_packet_loss`)?.state),d=i?.state==="on",l=!!i&&!["unavailable","unknown"].includes(i.state);e.status.hidden=!i,e.card.dataset.internet=l?d?"up":"down":"unknown",E(e.statusText,!l?"Checking…":d?["Online",Number.isFinite(a)?`${Math.round(a)} ms`:"",Number.isFinite(s)&&s>0?`${Math.round(s)}% loss`:""].filter(Boolean).join(" · "):"Internet down");let p=this.config.speedtest,c=this.s(p?`sensor.${p}_download`:void 0);e.speed.hidden=!c;let h=0;for(let m of["download","upload","ping"]){let k=this.s(`sensor.${p}_${m}`);E(e[`${m}Value`],ei(m,k?.state));let y=new Date(k?.last_changed??"").getTime();if(Number.isFinite(y))h=Math.max(h,y)}if(this.testing&&h>this.testing)this.testing=0;E(e.run,this.testing?"Testing…":"Run test"),e.run.disabled=!!this.testing,E(e.speedWhen,h?`Speed test · ${new Intl.DateTimeFormat(t,{hour:"2-digit",minute:"2-digit"}).format(new Date(h))}`:"Speed test · waiting for the first run");let o=this.config.dns,u=this.s(o?`switch.${o}_enable_ad_blocking`:void 0);if(e.dns.hidden=!u,u){let m=u.state==="on",k=Number(this.s(`sensor.${o}_total_queries`)?.state),y=Number(this.s(`sensor.${o}_blocked_queries`)?.state),x=new Intl.NumberFormat(t);E(e.dnsTitle,m?"Ad blocking on":u.state==="off"?"Ad blocking paused":"Ad blocking"),E(e.dnsSub,Number.isFinite(y)&&Number.isFinite(k)&&k>0?`${x.format(y)} blocked in 24h · ${Math.round(y/k*100)}%`:"Technitium"),e.dns.classList.toggle("off",!m),e.toggle.classList.toggle("on",m),e.toggle.setAttribute("aria-checked",String(m)),e.toggle.disabled=this.busy||u.state==="unavailable",e.pause.hidden=!m||!this.s(`button.${o}_disable_ad_blocking_for_5_minutes`),e.pause.disabled=this.busy}let g=0,f=0;for(let m of this.rows){let k=this.s(`sensor.${m.device.prefix}_last_seen`);if(m.row.hidden=!k,!k)continue;f++;let y=new Date(k.state).getTime(),x=!Number.isFinite(y),v=!x&&Date.now()-y<wn;if(v)g++;let w=new Date(this.s(`sensor.${m.device.prefix}_expires`)?.state??"").getTime(),C=this.s(`binary_sensor.${m.device.prefix}_key_expiry_disabled`)?.state==="on",L=Number.isFinite(w)?Math.ceil((w-Date.now())/86400000):NaN,N=this.s(`binary_sensor.${m.device.prefix}_client`)?.state==="on",D=x?"Unavailable":v?m.device.role||"Online":`Last seen ${_n(Date.now()-y)}`,A=!1;if(!C&&Number.isFinite(L)&&L<=0)D="Key expired",A=!0;else if(!C&&Number.isFinite(L)&&L<=kn)D+=` · key expires in ${L} day${L===1?"":"s"}`,A=!0;else if(N&&v)D="Update available";E(m.sub,D),m.row.classList.toggle("on",v),m.row.classList.toggle("warn",A),m.dot.title=v?"Online":"Offline"}e.tailscale.hidden=!f,E(e.tsSummary,f?`${g} of ${f} online`:"")}}var ii=`:host { display: block; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Segoe UI", sans-serif; -webkit-font-smoothing: antialiased; }
* { box-sizing: border-box; }
button, input, select { font: inherit; color: inherit; }
button { cursor: pointer; }
button:disabled, input:disabled { cursor: default; opacity: .42; }
ha-icon { --mdc-icon-size: 22px; }
button:focus-visible, input:focus-visible, select:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
[hidden] { display: none !important; }

/* ---------- Page and backdrop ---------- */
.home {
  position: relative;
  isolation: isolate;
  min-height: calc(100dvh - 56px);
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 28px;
  padding: 28px 32px 28px 22px;
  color: var(--fg);
  --ha-card-border-width: 0;
}
.backdrop { position: absolute; inset: 0; z-index: -1; background: #8d8a86; }
.backdrop-view { position: sticky; top: 0; height: min(100dvh, 100%); overflow: hidden; }
.backdrop-view > * { position: absolute; inset: 0; opacity: 0; }
.home.bd-sky .bd-sky-layer, .home.bd-stone .bd-stone-layer, .home.bd-coffee .bd-coffee-layer { opacity: 1; }
.bd-sky-layer {
  background:
    radial-gradient(58% 64% at 12% 14%, var(--c1) 0%, transparent 70%),
    radial-gradient(52% 60% at 88% 10%, var(--c2) 0%, transparent 70%),
    radial-gradient(64% 70% at 84% 92%, var(--c3) 0%, transparent 72%),
    radial-gradient(56% 60% at 8% 96%, var(--c4) 0%, transparent 70%),
    var(--c0);
}
.bd-stone-layer { background: radial-gradient(90% 70% at 30% 0%, #f4f1ec 0%, transparent 60%), radial-gradient(80% 80% at 100% 100%, #a39d94 0%, transparent 70%), linear-gradient(160deg, #dcd7cf, #b9b3aa); }
.dark .bd-stone-layer { background: radial-gradient(90% 70% at 30% 0%, #4d443d 0%, transparent 60%), radial-gradient(80% 80% at 100% 100%, #110d0b 0%, transparent 70%), linear-gradient(160deg, #2e2824, #191512); }
/* Coffee: latte by day, espresso with a crema glow by night. */
.bd-coffee-layer { background: radial-gradient(75% 60% at 18% 0%, #fbf1e4 0%, transparent 62%), radial-gradient(60% 55% at 92% 100%, #b98a62 0%, transparent 70%), linear-gradient(165deg, #e6d3bc, #c9a585); }
.dark .bd-coffee-layer { background: radial-gradient(70% 55% at 20% 0%, rgba(201, 142, 84, .42) 0%, transparent 62%), radial-gradient(65% 60% at 95% 100%, #4a2a1b 0%, transparent 70%), radial-gradient(50% 45% at 70% 35%, rgba(120, 70, 40, .35) 0%, transparent 70%), linear-gradient(165deg, #2d1e16, #130c08); }
.scrim { opacity: 1 !important; background: linear-gradient(180deg, rgba(250, 248, 244, .34) 0%, rgba(250, 248, 244, .08) 34%, rgba(250, 248, 244, 0) 100%); }
.dark .scrim { background: linear-gradient(180deg, rgba(14, 9, 6, .5) 0%, rgba(14, 9, 6, .28) 40%, rgba(14, 9, 6, .38) 100%); }

/* ---------- Shared glass for shell elements (same recipe as glass.css) ---------- */
.rail, .dock, .media-card, .rooms-card, .light-tile, .glance, .empty-room, .weather-compact {
  position: relative;
  isolation: isolate;
  background: var(--glass);
  -webkit-backdrop-filter: blur(26px) saturate(190%) brightness(1.04);
  backdrop-filter: blur(26px) saturate(190%) brightness(1.04);
  border: 0;
  box-shadow:
    inset 0 0 0 1px var(--rim-low),
    inset calc(var(--sx, 0) * 2.5px) calc(var(--sy, 1) * 2.5px) 2px -1px var(--bevel-hi),
    inset calc(var(--sx, 0) * -3px) calc(var(--sy, 1) * -3px) 6px -2px var(--bevel-lo),
    inset 0 0 26px var(--thick),
    calc(var(--sx, 0) * 4px) calc(var(--sy, 1) * 4px + 3px) 8px -2px var(--contact),
    calc(var(--sx, 0) * 16px) calc(var(--sy, 1) * 16px + 12px) 26px -10px var(--contact),
    calc(var(--sx, 0) * 34px) calc(var(--sy, 1) * 34px + 30px) 70px -20px var(--drop);
}
.rail::before, .dock::before, .media-card::before, .rooms-card::before, .light-tile::before, .glance::before, .empty-room::before, .weather-compact::before {
  content: ''; position: absolute; inset: 0; border-radius: inherit; padding: 1.6px; pointer-events: none; z-index: 3;
  background: conic-gradient(from calc(var(--ang, 315deg) - 90deg),
    var(--rim-low) 0deg, var(--rim) 62deg, var(--rim) 118deg, var(--rim-low) 175deg,
    transparent 215deg, var(--rim-low) 290deg, var(--rim-soft) 330deg, var(--rim-low) 360deg);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude;
}
.rail::after, .dock::after, .media-card::after, .rooms-card::after, .light-tile::after, .glance::after, .empty-room::after, .weather-compact::after {
  content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: 0;
  background: radial-gradient(360px circle at var(--px, 20%) var(--py, -30%), var(--spec) 0%, transparent 60%), linear-gradient(180deg, var(--sheen) 0%, transparent 34%);
  mix-blend-mode: normal;
}
.rail > *, .dock > *, .media-card > *, .rooms-card > *, .light-tile > *, .glance > *, .empty-room > *, .weather-compact > * { position: relative; z-index: 1; }

/* Depth: panels are slabs that lean toward the pointer and sink when pressed. */
.tiltable { transform: translateZ(0) scale(var(--press, 1)); }
.tiltable.pressed { --press: .978; }
.dock, .rail { box-shadow: inset 0 0 0 1px var(--rim-low), inset 0 0 22px var(--thick), calc(var(--sx, 0) * 4px) calc(var(--sy, 1) * 4px + 3px) 8px -2px var(--contact), calc(var(--sx, 0) * 30px) calc(var(--sy, 1) * 30px + 26px) 60px -16px var(--drop); }

/* ---------- Rail (appearance + backdrop) ---------- */
.rail { position: sticky; top: 24px; align-self: start; display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 9px; border-radius: 999px; }
.rail-divider { width: 22px; height: 1px; background: var(--rim-low); margin: 2px 0; }
.theme-button {
  width: 44px; height: 44px; border-radius: 50%; border: 0; display: grid; place-items: center;
  background: var(--well); box-shadow: inset 0 1px 0 var(--rim-soft), inset 0 0 0 1px var(--rim-low);
}
@media (hover: hover) { .theme-button:hover { background: var(--well-hover); } }
.swatch {
  width: 34px; height: 34px; border-radius: 50%; border: 0; padding: 0; background-size: cover; background-position: center;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .45), 0 2px 6px rgba(0, 0, 0, .18);
}
.swatch.selected { box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .5), 0 0 0 2.5px var(--glass-strong), 0 0 0 4.5px var(--fg); }
.swatch-sky { background: radial-gradient(70% 70% at 20% 20%, #9be7ff, transparent 70%), radial-gradient(70% 70% at 90% 90%, #ff8fb1, transparent 70%), #7b5cff; }
.swatch-stone { background: linear-gradient(160deg, #e7e3dc, #a8a299); }
.dark .swatch-stone { background: linear-gradient(160deg, #5a514a, #1f1a16); }
.swatch-coffee { background: radial-gradient(70% 70% at 30% 20%, #fbf1e4, transparent 70%), linear-gradient(160deg, #d8bfa2, #a87d58); }
.dark .swatch-coffee { background: radial-gradient(70% 70% at 30% 20%, rgba(214, 156, 96, .8), transparent 70%), linear-gradient(160deg, #4a2f20, #160d09); }

/* ---------- Main and header ---------- */
main { min-width: 0; width: 100%; max-width: 1480px; display: flex; flex-direction: column; container-type: inline-size; }
.page-header { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; margin: 4px 4px 26px; }
.date { font-size: 15px; font-weight: 600; color: var(--muted); margin-bottom: 6px; }
h1 { font-size: 40px; font-weight: 700; letter-spacing: -.035em; line-height: 1.05; margin: 0; text-wrap: balance; }
.summary { color: var(--muted); font-size: 15px; margin-top: 8px; }
.header-right { display: flex; align-items: flex-end; gap: 14px; }
.clock { font-size: 64px; line-height: .9; font-weight: 300; letter-spacing: -.045em; font-variant-numeric: tabular-nums; margin-right: 4px; }
.weather-compact {
  display: grid; grid-template-columns: auto auto; align-items: center; gap: 0 8px; text-align: left;
  padding: 10px 16px 10px 12px; border-radius: 22px; color: var(--fg);
}
@media (hover: hover) { .weather-compact:hover:not(:disabled) { background: var(--glass-strong); } }
.weather-compact ha-icon { --mdc-icon-size: 26px; color: var(--active); filter: drop-shadow(0 2px 6px var(--glow)); }
.weather-temperature { font-size: 22px; font-weight: 600; letter-spacing: -.03em; white-space: nowrap; font-variant-numeric: tabular-nums; }
.weather-description { grid-column: 1 / -1; color: var(--muted); font-size: 12px; margin-top: 2px; white-space: nowrap; }

/* ---------- Bento ---------- */
.bento { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 20px; align-items: stretch; }
.bento > * { grid-column: span 4; min-width: 0; }
/* With a saved order (or while customising), later cards fill gaps the reordering leaves. */
.bento[data-ordered] { grid-auto-flow: dense; }
.bento > .lights-section, .bento > .glances, .bento > .empty-room { grid-column: 1 / -1; }
flatwhite-coffee-card, .media-card { min-height: 380px; }
/* Overview composition: weather wide beside the rooms; listening, coffee and TV; lights; dishwasher, car, vacuum. */
.bento > flatwhite-weather-card { order: 1; grid-column: span 8; }
.bento > .rooms-card { order: 2; }
.bento > .media-card { order: 3; } .bento > flatwhite-coffee-card { order: 4; } .bento > flatwhite-tv-card { order: 5; }
.bento > .lights-section { order: 6; }
.bento > flatwhite-dishwasher-card { order: 7; } .bento > flatwhite-tesla-card { order: 8; } .bento > flatwhite-vacuum-card { order: 9; }
.bento > flatwhite-energy-card { order: 10; grid-column: 1 / -1; }
.bento > .glances { order: 11; }
/* The printer is a fourth appliance. With four, the appliance row is four across on a wide screen and
 * two-by-two otherwise (dishwasher + car, vacuum + printer), so no card is ever left alone on a row. */
.bento > flatwhite-printer-card { order: 9; }
.bento:not(.room-page):has(> flatwhite-printer-card) > :is(flatwhite-dishwasher-card, flatwhite-tesla-card, flatwhite-vacuum-card, flatwhite-printer-card) { grid-column: span 6; }
@container (min-width: 1360px) { .bento:not(.room-page):has(> flatwhite-printer-card) > :is(flatwhite-dishwasher-card, flatwhite-tesla-card, flatwhite-vacuum-card, flatwhite-printer-card) { grid-column: span 3; } }
.bento.room-page > flatwhite-printer-card { grid-column: span 6; }
/* Network: beside the lights on the overview, spanning from the Lights heading to the bottom of the tiles
 * (the tiles stretch to meet it); a full-width strip when the overview drops to two columns. */
.bento > flatwhite-network-card { order: 6; }
.bento:not(.room-page):has(> flatwhite-network-card) > .lights-section { grid-column: span 8; display: flex; flex-direction: column; }
.bento:not(.room-page):has(> flatwhite-network-card) > .lights-section > .lights-grid { flex: 1; grid-auto-rows: 1fr; }
@container (max-width: 1060px) {
  .bento:not(.room-page):has(> flatwhite-network-card) > .lights-section { grid-column: 1 / -1; }
  .bento:not(.room-page) > flatwhite-network-card { grid-column: 1 / -1; }
}
.bento.room-page > * { grid-column: span 6; }
.bento.room-page > .lights-section, .bento.room-page > .glances, .bento.room-page > .empty-room, .bento.room-page > :only-child { grid-column: 1 / -1; }
.bento.room-page > .lights-section { order: 9; }

/* ---------- Listening ---------- */
.media-card { border-radius: 34px; padding: 24px; display: flex; flex-direction: column; min-width: 0; }
.media-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
h2 { font-size: 20px; letter-spacing: -.022em; font-weight: 650; margin: 0; }
/* legacy select kept for reference */
.media-selector {
  max-width: 170px; border: 0; color: var(--fg); background: var(--well); font-size: 13px; font-weight: 600;
  padding: 8px 12px; border-radius: 999px; text-overflow: ellipsis; box-shadow: inset 0 0 0 1px var(--rim-low);
}
.media-selector option { background: #fff; color: #12161d; }
.media-display { display: flex; align-items: center; gap: 18px; margin: 26px 0 20px; min-width: 0; }
.album { flex: 0 0 96px; height: 96px; display: grid; place-items: center; background: var(--well); border-radius: 22px; overflow: hidden; box-shadow: 0 14px 28px -14px var(--drop), inset 0 0 0 1px var(--rim-low); }
.album img { width: 100%; height: 100%; object-fit: cover; }
.album-fallback { color: var(--muted); display: grid; place-items: center; }
.album-fallback ha-icon { --mdc-icon-size: 38px; }
.track { min-width: 0; }
.track-title { font-size: 21px; letter-spacing: -.025em; font-weight: 650; line-height: 1.22; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.track-artist { color: var(--muted); font-size: 14px; margin-top: 6px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.transport { display: flex; align-items: center; justify-content: center; gap: 22px; margin: auto 0 18px; }
.transport .icon-button { width: 48px; height: 48px; border-radius: 50%; border: 0; background: transparent; display: grid; place-items: center; }
@media (hover: hover) { .transport .icon-button:hover:not(:disabled) { background: var(--well); } }
.transport ha-icon { --mdc-icon-size: 28px; }
.play-button {
  width: 64px; height: 64px; border-radius: 50%; border: 0; display: grid; place-items: center;
  background: var(--raised); color: var(--fg);
  box-shadow: inset 0 1px 0 var(--rim), inset 0 0 0 1px var(--rim-low), 0 12px 26px -12px var(--drop);
}
.play-button ha-icon { --mdc-icon-size: 30px; }
.volume { display: flex; align-items: center; gap: 12px; color: var(--muted); }
.volume input { flex: 1; min-width: 0; --h: 10px; }
.volume-value { font-size: 12px; font-weight: 600; min-width: 34px; text-align: right; font-variant-numeric: tabular-nums; }
.open-player { align-self: center; margin-top: 14px; font-size: 12px; font-weight: 600; border: 0; background: none; color: var(--muted); padding: 6px 10px; border-radius: 999px; }
@media (hover: hover) { .open-player:hover { background: var(--well); color: var(--fg); } }

/* ---------- Lights ---------- */
.lights-section { margin-top: 6px; }
.section-heading { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; margin: 0 6px 14px; }
.section-heading h2 { font-size: 22px; }
.section-heading > span { font-size: 14px; font-weight: 600; color: var(--muted); font-variant-numeric: tabular-nums; }
.lights-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(176px, 1fr)); gap: 16px; }
.light-tile { border-radius: 30px; padding: 16px; min-height: 172px; display: flex; flex-direction: column; overflow: hidden; }
.tile-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; margin-bottom: 14px; }
.power-toggle {
  width: 50px; height: 50px; border-radius: 50%; border: 0; display: grid; place-items: center; color: var(--fg);
  background: var(--well); box-shadow: inset 0 1px 0 var(--rim-soft), inset 0 0 0 1px var(--rim-low);
}
.power-toggle ha-icon { --mdc-icon-size: 24px; }
@media (hover: hover) { .power-toggle:hover:not(:disabled) { background: var(--well-hover); } }
.device-state { font-size: 13px; font-weight: 600; color: var(--muted); padding-top: 6px; font-variant-numeric: tabular-nums; }
.device-name { color: var(--fg); font-size: 16px; line-height: 1.22; font-weight: 650; letter-spacing: -.018em; text-align: left; border: 0; background: transparent; padding: 0; }
@media (hover: hover) { .device-name:hover { text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1px; } }
.brightness { display: flex; align-items: center; margin-top: auto; padding-top: 14px; min-width: 0; }
.brightness input { width: 100%; min-width: 0; --fill: var(--track); }
.level { display: none; }
.plug-caption { font-size: 12px; color: var(--muted); padding-top: 14px; margin-top: auto; }
.light-tile.on { background: linear-gradient(165deg, rgba(255, 200, 120, .5) 0%, rgba(255, 200, 120, .12) 58%, transparent 100%), var(--glass-strong); }
.dark .light-tile.on { background: linear-gradient(165deg, rgba(255, 178, 80, .34) 0%, rgba(255, 178, 80, .08) 58%, transparent 100%), var(--glass-strong); }
.light-tile.on .power-toggle { background: var(--active); color: var(--active-fg); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .6), 0 0 0 1px rgba(255, 255, 255, .2), 0 10px 26px -6px var(--glow); }
.light-tile.on .brightness input { --fill: var(--active); }
.light-tile.on {
  box-shadow: inset 0 0 0 1px var(--rim-low), inset 0 0 22px var(--thick),
    calc(var(--sx, 0) * 3px) calc(var(--sy, 1) * 3px + 2px) 6px -2px var(--contact),
    0 22px 60px -16px var(--glow), 0 6px 22px -10px var(--glow);
}
.light-tile.on::after {
  background: radial-gradient(160px circle at 41px 41px, rgba(255, 196, 110, .9), transparent 70%), radial-gradient(360px circle at var(--px, 20%) var(--py, -30%), var(--spec) 0%, transparent 60%);
}
.light-tile.on .device-state { color: var(--fg); }

/* ---------- Glances, empty, errors ---------- */
.glances { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 16px; }
.glance { display: flex; align-items: center; gap: 12px; text-align: left; color: var(--fg); padding: 16px 18px; border-radius: 26px; min-width: 0; }
.glance-icon { color: var(--muted); }
.glance-name { font-size: 12px; color: var(--muted); display: block; }
.glance-state { font-size: 15px; font-weight: 650; margin-top: 3px; }
.glance-detail { margin-left: auto; font-size: 12px; color: var(--muted); max-width: 35%; overflow-wrap: anywhere; }
.empty-room { padding: 72px 20px; text-align: center; color: var(--muted); border-radius: 34px; }
.empty-room ha-icon { --mdc-icon-size: 44px; margin-bottom: 16px; }
.empty-room h2 { color: var(--fg); }
.empty-room p { font-size: 15px; }
.service-error { margin-top: 18px; padding: 14px 18px; border-radius: 20px; background: #a3321f; color: #fff; font-size: 14px; font-weight: 600; }

/* ---------- Room dock ---------- */
.dock {
  position: sticky; bottom: 28px; z-index: 5; align-self: center; margin-top: 30px;
  display: flex; gap: 4px; padding: 6px; border-radius: 999px; max-width: 100%; overflow-x: auto; scrollbar-width: none;
}
/* Short pages (a room with one or two cards): the page column fills the screen and the dock sits at its foot,
 * so it stays at the bottom everywhere instead of riding up under the last card. */
main { align-self: stretch; }
main > .dock { margin-top: auto; }
main > :has(+ .dock) { margin-bottom: 30px; }
/* The dock floats over scrolling content: denser frost so cards passing underneath don't show as dark patches behind the names. */
.dock { background: var(--glass-strong); -webkit-backdrop-filter: blur(40px) saturate(160%); backdrop-filter: blur(40px) saturate(160%); }
.dock::-webkit-scrollbar { display: none; }
.nav-item {
  -webkit-appearance: none; appearance: none; box-shadow: none; -webkit-tap-highlight-color: transparent;
  flex-shrink: 0; border: 0; background: transparent; color: var(--fg); min-height: 44px; padding: 0 18px;
  border-radius: 999px; display: inline-flex; align-items: center; gap: 7px; font-size: 14px; font-weight: 600; letter-spacing: -.01em; white-space: nowrap;
}
@media (hover: hover) { .nav-item:hover:not(.active) { background: var(--well); } }
.nav-item.active { background: transparent; }
.dock > .dock-pill {
  position: absolute; z-index: 0; top: 6px; height: 44px; left: 0; width: 0; border-radius: 999px; pointer-events: none;
  background: var(--raised);
  box-shadow: inset 0 1px 0 var(--rim), inset 0 0 0 1px var(--rim-low), inset 0 -6px 12px -8px rgba(255, 255, 255, .5), 0 8px 18px -8px var(--drop), 0 1px 3px var(--contact);
}
.dock > .nav-item { z-index: 1; }
.room-count {
  min-width: 18px; height: 18px; border-radius: 999px; padding: 0 5px; display: inline-grid; place-items: center;
  font-size: 11px; font-weight: 700; background: var(--active); color: var(--active-fg); font-variant-numeric: tabular-nums;
}
.room-count:empty { display: none; }

/* ---------- Customise mode ---------- */
.customise-bar {
  position: sticky; top: 12px; z-index: 20; display: flex; align-items: center; gap: 10px; margin: 0 4px 22px; padding: 7px 7px 7px 20px; border-radius: 999px;
  background: var(--glass-strong); -webkit-backdrop-filter: blur(40px) saturate(160%); backdrop-filter: blur(40px) saturate(160%);
  box-shadow: inset 0 0 0 1px var(--rim-low), 0 18px 40px -18px var(--drop);
}
.customise-title { font-size: 16px; font-weight: 700; }
.customise-status { flex: 1; min-width: 0; font-size: 14px; color: var(--muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.customise-status.error { color: var(--danger); font-weight: 600; white-space: normal; }
.customise-action { min-height: 40px; padding: 0 18px; border: 0; border-radius: 999px; font-size: 15px; font-weight: 600; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); }
.customise-action.primary { background: var(--primary); color: var(--primary-fg); box-shadow: none; }
/* Cancel with edits made: the bar asks "Discard changes?" with Keep editing / Discard. */
.customise-status.confirm { color: var(--fg); font-weight: 600; }
.customise-action.danger { background: var(--danger); color: #fff; box-shadow: none; }
@media (hover: hover) { .customise-action:hover:not(:disabled) { filter: brightness(1.06); } }
.customise-scrim { position: fixed; inset: 0; z-index: 40; display: grid; place-items: center; padding: 16px; background: rgba(0, 0, 0, .35); }
.customise-sheet {
  width: min(560px, 100%); max-height: calc(100dvh - 32px); overflow: auto; padding: 22px; border-radius: 28px; color: var(--fg);
  background: var(--glass-strong); -webkit-backdrop-filter: blur(40px) saturate(160%); backdrop-filter: blur(40px) saturate(160%);
  box-shadow: inset 0 0 0 1px var(--rim-low), 0 30px 80px -20px var(--drop);
}
.customise-sheet h2 { margin: 0 0 8px; font-size: 20px; }
.customise-sheet p { margin: 0 0 14px; color: var(--muted); font-size: 15px; line-height: 1.4; }
.customise-yaml { margin: 0 0 16px; padding: 14px 16px; border-radius: 16px; background: var(--well); font: 13px/1.5 ui-monospace, SFMono-Regular, Menlo, monospace; white-space: pre; overflow: auto; max-height: 40dvh; user-select: text; }
.customise-sheet-actions { display: flex; justify-content: flex-end; gap: 10px; }
/* Room sheet: name, icon, shown or hidden. */
.customise-field { display: grid; gap: 6px; margin: 0 0 16px; font-size: 14px; font-weight: 600; color: var(--muted); }
.customise-field input { min-height: 44px; padding: 0 14px; border: 0; border-radius: 14px; background: var(--well); color: var(--fg); font: inherit; font-size: 16px; font-weight: 500; box-shadow: inset 0 0 0 1px var(--rim-low); }
.customise-field input:user-invalid { box-shadow: inset 0 0 0 2px var(--danger); }
.customise-field small { font-size: 13px; font-weight: 500; }
.customise-field ha-icon-picker { display: block; }
.customise-check { display: flex; align-items: center; gap: 10px; margin: 0 0 20px; font-size: 15px; font-weight: 600; }
.customise-check input { width: 20px; height: 20px; margin: 0; accent-color: var(--primary); }
.room-position-actions { display: flex; gap: 10px; }
.room-position-actions .customise-action { flex: 1; color: var(--fg); }
.room-position-actions .customise-action:disabled { opacity: .4; }

/* Room bar while customising: every room, hidden ones faded. A tap opens the sheet; a mouse drags straight away,
 * a finger holds first (so a swipe still scrolls the bar) and the pill lifts when the drag arms. */
.dock.editing { -webkit-user-select: none; user-select: none; }
.room-edit { flex-shrink: 0; display: inline-flex; align-items: center; min-height: 44px; padding-right: 4px; border-radius: 999px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); }
.room-edit.fixed { padding: 0 18px; background: transparent; box-shadow: none; font-size: 14px; font-weight: 600; color: var(--muted); white-space: nowrap; }
.room-edit-open {
  -webkit-appearance: none; appearance: none; -webkit-tap-highlight-color: transparent; border: 0; background: transparent; color: var(--fg); cursor: grab;
  min-height: 44px; padding: 0 4px 0 16px; border-radius: 999px; display: inline-flex; align-items: center; gap: 7px; font-size: 14px; font-weight: 600; letter-spacing: -.01em; white-space: nowrap;
}
.room-edit-open ha-icon, .room-eye ha-icon { --mdc-icon-size: 18px; }
.room-eye { -webkit-appearance: none; appearance: none; border: 0; width: 36px; height: 36px; padding: 0; border-radius: 999px; display: grid; place-items: center; background: transparent; color: var(--muted); }
@media (hover: hover) { .room-eye:hover { background: var(--well-hover); } }
/* Hidden: the name and icon fade and the pill loses its fill; the eye stays clear so it can be shown again. */
.room-edit.hidden-room { background: transparent; }
.room-edit.hidden-room .room-edit-open { opacity: .4; }
.room-edit.dragging { z-index: 3; cursor: grabbing; scale: 1.06; background: var(--raised); box-shadow: inset 0 1px 0 var(--rim), inset 0 0 0 1px var(--rim-low), 0 10px 24px -8px var(--drop); }
@media (prefers-reduced-motion: no-preference) { .room-edit { transition: scale .2s cubic-bezier(.2, .8, .2, 1); } }
.room-edit.dragging .room-edit-open { cursor: grabbing; }
/* Where the dragged room will land. */
.room-edit[data-drop]::after { content: ''; position: absolute; top: 8px; bottom: 8px; width: 3px; border-radius: 2px; background: var(--focus); }
.room-edit[data-drop="before"]::after { left: -3.5px; }
.room-edit[data-drop="after"]::after { right: -3.5px; }

/* Cards while customising: the edit chrome lives in a layer over \`main\` (the cards are inert). Each card gets an
 * outline with a bar (grip, name, Move earlier / later, eye) and appliances a Show in room menu; the whole outline
 * drags. Hidden cards and left-out lights and speakers fade; their eyes stay clear so they can be brought back. */
.home[data-customising] main { position: relative; }
.edit-layer { position: absolute; inset: 0; z-index: 4; pointer-events: none; -webkit-user-select: none; user-select: none; }
.card-edit, .entity-edit { position: absolute; box-sizing: border-box; }
.card-edit { pointer-events: auto; cursor: grab; border-radius: 30px; box-shadow: inset 0 0 0 2px var(--focus); display: flex; flex-direction: column; align-items: stretch; gap: 8px; padding: 8px; }
.card-edit-bar, .card-room { display: flex; align-items: center; gap: 4px; padding: 4px 4px 4px 10px; border-radius: 999px; background: var(--glass-strong); -webkit-backdrop-filter: blur(30px) saturate(160%); backdrop-filter: blur(30px) saturate(160%); box-shadow: inset 0 0 0 1px var(--rim-low), 0 8px 20px -10px var(--drop); }
.card-grip { display: grid; place-items: center; color: var(--muted); }
.card-grip ha-icon, .card-tool ha-icon { --mdc-icon-size: 20px; }
.card-edit-name { flex: 1; min-width: 0; font-size: 14px; font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.card-tools { display: flex; gap: 2px; cursor: default; }
.card-tool { -webkit-appearance: none; appearance: none; border: 0; width: 36px; height: 36px; padding: 0; border-radius: 999px; display: grid; place-items: center; background: transparent; color: var(--fg); pointer-events: auto; }
.card-tool:disabled { opacity: .35; }
@media (hover: hover) { .card-tool:hover:not(:disabled) { background: var(--well-hover); } }
.card-room { align-self: flex-start; max-width: 100%; cursor: default; font-size: 13px; font-weight: 600; color: var(--muted); }
.card-room select { min-height: 32px; max-width: 100%; min-width: 0; border: 0; border-radius: 999px; padding: 0 10px; background: var(--well); color: var(--fg); font: inherit; font-size: 14px; }
.card-edit.hidden-card { box-shadow: inset 0 0 0 2px var(--rim-low); }
.card-edit.hidden-card .card-edit-name { color: var(--muted); }
.bento > [data-overview-hidden], .light-tile.left-out, .speaker.left-out { opacity: .35; }
.card-edit.dragging { z-index: 2; cursor: grabbing; background: color-mix(in srgb, var(--glass-strong) 70%, transparent); box-shadow: inset 0 0 0 2px var(--focus), 0 18px 40px -14px var(--drop); }
.card-edit[data-drop]::after { content: ''; position: absolute; left: 12px; right: 12px; height: 4px; border-radius: 2px; background: var(--focus); }
.card-edit[data-drop="before"]::after { top: -12px; }
.card-edit[data-drop="after"]::after { bottom: -12px; }
.entity-edit { z-index: 1; }
.entity-eye { position: absolute; top: 6px; right: 6px; background: var(--glass-strong); box-shadow: inset 0 0 0 1px var(--rim-low); }
/* On a light tile the top corner holds the state ("62%", "Unavailable"), so the eye sits at the end of the
 * brightness row instead, and the (inert) slider stops short of it: nothing on the tile is covered. */
.entity-edit.on-tile .entity-eye { top: auto; bottom: 13px; right: 10px; }
.home[data-customising] .light-tile .brightness { margin-right: 34px; }
@media (pointer: coarse) {
  /* Touch targets: at least 44px for the card tools and eyes, the room eyes and Show in room. */
  .card-tool, .room-eye { width: 44px; height: 44px; }
  .card-room select { min-height: 44px; }
  .entity-edit.on-tile .entity-eye { bottom: 9px; right: 8px; }
  .home[data-customising] .light-tile .brightness { margin-right: 40px; }
}
.entity-eye.left-out { color: var(--muted); }

/* ---------- Responsive (by available width, not device) ---------- */
@container (max-width: 1060px) {
  .bento > * { grid-column: span 6; }
  .bento > flatwhite-weather-card { grid-column: 1 / -1; }
  .clock { font-size: 52px; }
}
@container (max-width: 680px) {
  .bento.bento > *, .bento.room-page > * { grid-column: 1 / -1; }
  /* The four-appliance pairing rule above is more specific than \`.bento.bento > *\`; one column here too. */
  .bento:not(.room-page):has(> flatwhite-printer-card) > :is(flatwhite-dishwasher-card, flatwhite-tesla-card, flatwhite-vacuum-card, flatwhite-printer-card), .bento.room-page > flatwhite-printer-card { grid-column: 1 / -1; }
  h1 { font-size: 30px; }
  .clock { display: none; }
  .page-header { flex-wrap: wrap; align-items: flex-start; }
}
@media (max-width: 760px) {
  .home { grid-template-columns: minmax(0, 1fr); padding: 16px 14px; gap: 12px; }
  .rail { position: static; flex-direction: row; justify-self: end; padding: 6px; }
  .rail-divider { width: 1px; height: 22px; margin: 0 2px; }
  .theme-button { width: 38px; height: 38px; }
  .swatch { width: 30px; height: 30px; }
  .customise-bar { top: 8px; padding-left: 16px; gap: 8px; flex-wrap: wrap; border-radius: 26px; }
  .customise-status:empty { display: none; }
  .customise-title { flex: 1; }
  .customise-status { order: 1; flex-basis: 100%; }
  .lights-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
  .dock { bottom: 16px; }
}

@media (prefers-reduced-motion: no-preference) {
  .backdrop-view > * { transition: opacity .9s cubic-bezier(.2, .8, .2, 1); }
  .tiltable { transition: transform .65s cubic-bezier(.16, 1, .3, 1), background .45s cubic-bezier(.2, .8, .2, 1), box-shadow .6s cubic-bezier(.16, 1, .3, 1); }
  .tiltable.pressed { transition-duration: .12s; }
  .power-toggle, .nav-item, .theme-button, .swatch, .weather-compact, .open-player, .transport .icon-button, .play-button {
    transition: background-color .25s cubic-bezier(.2, .8, .2, 1), color .25s, box-shadow .35s cubic-bezier(.2, .8, .2, 1), transform .2s;
  }
  button:active:not(:disabled) { transform: scale(.95); }
}

/* ---------- Speaker picker and now-playing glow ---------- */
.media-card { overflow: hidden; }
.media-card > .media-glow {
  position: absolute; inset: -20%; width: 140%; height: 140%; object-fit: cover; z-index: 0; pointer-events: none;
  /* A tint from the cover, never a wash: brightened, and fading out down the card so the glass keeps its colour. */
  filter: blur(54px) saturate(1.8) brightness(1.45); opacity: .32;
  -webkit-mask-image: linear-gradient(180deg, #000 0%, rgba(0, 0, 0, .5) 40%, transparent 72%); mask-image: linear-gradient(180deg, #000 0%, rgba(0, 0, 0, .5) 40%, transparent 72%);
}
.dark .media-card > .media-glow { filter: blur(54px) saturate(1.6) brightness(1); opacity: .3; }
@media (prefers-reduced-motion: no-preference) { .media-card > .media-glow { transition: opacity .6s ease; } }
.speakers { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 4px; padding: 4px; margin-top: 16px; border-radius: 22px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); }
.speaker {
  -webkit-appearance: none; appearance: none; border: 0; background: transparent; color: var(--muted);
  display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 10px 6px 8px; border-radius: 18px; min-width: 0; font-size: 12px; font-weight: 600;
}
.speaker-photo { height: 40px; width: 56px; object-fit: contain; flex: none; filter: drop-shadow(0 4px 5px rgba(0, 0, 0, .24)); }
.speaker-name { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
@media (hover: hover) { .speaker:hover:not(.selected) { background: var(--well-hover); } }
.speaker.selected { background: var(--raised); color: var(--fg); box-shadow: inset 0 1px 0 var(--rim), 0 6px 16px -8px var(--drop); }
.speaker.playing .speaker-name::after { content: ''; display: inline-block; width: 6px; height: 6px; margin-left: 6px; border-radius: 50%; background: var(--active); vertical-align: middle; box-shadow: 0 0 8px var(--glow); }
.media-display { margin: 20px 0 18px; }

/* ---------- Live activities ---------- */
.activities { display: flex; gap: 10px; margin: -8px 0 24px; overflow-x: auto; padding: 4px 4px 12px; scrollbar-width: none; }
.activities::-webkit-scrollbar { display: none; }
.activity {
  position: relative; isolation: isolate; flex: none; display: flex; align-items: center; gap: 4px; padding: 6px; border-radius: 999px;
  background: var(--glass); -webkit-backdrop-filter: blur(26px) saturate(190%); backdrop-filter: blur(26px) saturate(190%);
  box-shadow: inset 0 0 0 1px var(--rim-low), inset 0 1px 0 var(--rim-soft), 0 2px 4px -1px var(--contact), 0 14px 30px -14px var(--drop);
}
.activity-main { -webkit-appearance: none; appearance: none; border: 0; background: none; display: flex; align-items: center; gap: 12px; padding: 0 12px 0 0; text-align: left; max-width: 280px; }
.activity-icon { width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center; flex: none; color: #fff; background: var(--tone); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .45), 0 6px 16px -6px var(--tone); }
.activity-icon ha-icon { --mdc-icon-size: 24px; }
.activity-icon.art { background: var(--well); overflow: hidden; }
.activity-icon.art img { width: 100%; height: 100%; object-fit: cover; }
.activity-text { display: grid; min-width: 0; }
.activity-title { font-size: 15px; font-weight: 650; letter-spacing: -.015em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-variant-numeric: tabular-nums; }
.activity-detail { font-size: 12.5px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.activity-control { -webkit-appearance: none; appearance: none; width: 42px; height: 42px; border-radius: 50%; border: 0; display: grid; place-items: center; background: var(--well); color: var(--fg); box-shadow: inset 0 0 0 1px var(--rim-low); margin-right: 2px; }
@media (hover: hover) { .activity-control:hover { background: var(--well-hover); } }
.tone-amber { --tone: #ff9f0a; } .tone-blue { --tone: #0a84ff; } .tone-teal { --tone: #30b0c7; } .tone-green { --tone: #30d158; }
.tone-red { --tone: #ff453a; } .tone-indigo { --tone: #5e5ce6; } .tone-crema { --tone: #b9814a; } .tone-media { --tone: rgba(0, 0, 0, .3); }

/* ---------- Rooms overview ---------- */
.rooms-card { border-radius: 34px; padding: 22px 16px 14px 22px; display: flex; flex-direction: column; min-width: 0; }
.rooms-head { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; padding-right: 8px; margin-bottom: 8px; }
.rooms-summary { font-size: 13px; font-weight: 600; color: var(--muted); }
.rooms-list { display: grid; align-content: start; flex: 1; overflow-y: auto; scrollbar-width: none; margin-right: -6px; padding-right: 6px; }
.rooms-list::-webkit-scrollbar { display: none; }
.room-row { display: flex; align-items: center; gap: 8px; padding: 5px 0; }
.room-row + .room-row { border-top: 1px solid var(--rim-low); }
.room-open { -webkit-appearance: none; appearance: none; flex: 1; min-width: 0; border: 0; background: none; display: flex; align-items: center; gap: 12px; padding: 4px 6px 4px 0; text-align: left; border-radius: 14px; }
@media (hover: hover) { .room-open:hover .room-name { text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1px; } }
.room-icon {
  width: 34px; height: 34px; flex: none; border-radius: 11px; display: grid; place-items: center; color: #fff;
  background: linear-gradient(160deg, color-mix(in srgb, var(--room) 82%, #fff), var(--room));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .45), 0 4px 10px -4px var(--room);
}
.room-icon ha-icon { --mdc-icon-size: 19px; }
.room-row:not(.lit):not(.busy) .room-icon { filter: saturate(.35) brightness(1.05); opacity: .8; }
.room-text { display: grid; min-width: 0; }
.room-name { font-size: 15px; font-weight: 650; letter-spacing: -.015em; }
.room-detail { font-size: 12.5px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.room-lights {
  min-width: 26px; height: 22px; padding: 0 7px; border-radius: 999px; display: inline-grid; place-items: center; flex: none;
  font-size: 12px; font-weight: 700; color: var(--active-fg); background: var(--active); box-shadow: 0 4px 12px -4px var(--glow); font-variant-numeric: tabular-nums;
}
.room-toggle {
  -webkit-appearance: none; appearance: none; width: 36px; height: 36px; flex: none; border-radius: 50%; border: 0; display: grid; place-items: center;
  color: var(--muted); background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low);
}
.room-toggle ha-icon { --mdc-icon-size: 19px; }
@media (hover: hover) { .room-toggle:hover:not(:disabled) { background: var(--well-hover); color: var(--fg); } }
.room-toggle.on { color: var(--active-fg); background: var(--active); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .55), 0 6px 16px -6px var(--glow); }

.speaker-glyph { height: 40px; display: grid; place-items: center; color: var(--muted); }
.speaker-glyph ha-icon { --mdc-icon-size: 30px; }
.speaker-photo[hidden], .speaker-glyph[hidden] { display: none; }

/* Rooms sits beside the weather: let the weather set the row's height and scroll the room list inside it. */
.bento > .rooms-card { height: 0; min-height: 100%; }
.rooms-list { min-height: 0; }
@container (max-width: 680px) { .bento > .rooms-card { height: auto; min-height: 0; } }

@media (prefers-reduced-transparency: reduce) {
  .rail, .dock, .media-card, .rooms-card, .light-tile, .glance, .empty-room, .weather-compact, .activity { -webkit-backdrop-filter: none; backdrop-filter: none; }
}

/* Lensed glass (Chromium; see lens.ts): the backdrop is bent at the rim, so the material can be
 * clearer than the frosted fallback and still read as a solid slab. */
/* Same density as the frosted fallback: cards scrolling underneath must never read as shapes behind the names. */
.dock.lensed { background: var(--glass-strong); }

/* ---------- Polish pass ---------- */
/* Lights fill whole rows (8 lights → 4 + 4, never 6 + an orphan 2). Narrow screens keep their own columns. */
@container (min-width: 900px) { .lights-grid { grid-template-columns: repeat(var(--cols, 6), minmax(0, 1fr)); } }
/* An off light's empty track reads as a disabled bar; keep it, but quieter. */
.light-tile:not(.on) .brightness { opacity: .5; }
/* Every card title the same size as the appliance cards. */
.media-card h2 { font-size: 22px; letter-spacing: -.02em; }
/* Listening: the track sits in the middle of the space instead of leaving a hole above the controls. */
.media-display { margin: auto 0; }
.album { flex-basis: 112px; height: 112px; border-radius: 24px; }
.transport { margin: 0 0 18px; }
/* The live strip fades out at the edge instead of chopping a capsule in half. */
.activities { -webkit-mask-image: linear-gradient(90deg, #000 calc(100% - 56px), transparent); mask-image: linear-gradient(90deg, #000 calc(100% - 56px), transparent); padding-right: 56px; }
.room-count { font-size: 12px; }

/* Door sensor on a light tile (e.g. a wardrobe whose light follows its door). */
.door-chip { align-self: flex-start; margin-top: 6px; font-size: 12px; font-weight: 600; color: var(--muted); display: inline-flex; align-items: center; gap: 5px; }
.door-chip::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: currentColor; opacity: .55; }
.door-chip.open { color: #c46f00; }
.door-chip.open::before { background: #ff9f0a; opacity: 1; box-shadow: 0 0 0 3px rgba(255, 159, 10, .2); }
`;class rt{host;panels=[];rects=new Map;light={x:0,y:0};target={x:0,y:0};raf=0;dirty=!0;pointerInside=!1;release;canHover=matchMedia("(hover: hover) and (pointer: fine)").matches;still=matchMedia("(prefers-reduced-motion: reduce)").matches;constructor(e){this.host=e;let t=this.restPoint();this.light={...t},this.target={...t},e.addEventListener("pointermove",this.onMove,{passive:!0}),e.addEventListener("pointerleave",this.onLeave,{passive:!0}),e.addEventListener("pointerdown",this.onDown,{passive:!0}),document.addEventListener("scroll",this.invalidate,{passive:!0,capture:!0}),window.addEventListener("resize",this.invalidate,{passive:!0})}destroy(){cancelAnimationFrame(this.raf),this.host.removeEventListener("pointermove",this.onMove),this.host.removeEventListener("pointerleave",this.onLeave),this.host.removeEventListener("pointerdown",this.onDown),document.removeEventListener("scroll",this.invalidate,{capture:!0}),window.removeEventListener("resize",this.invalidate)}setPanels(e){this.panels=e,this.invalidate()}rest(){if(this.release)return;if(this.canHover&&this.pointerInside)return;this.target=this.restPoint(),this.kick()}restPoint(){let e=new Date,t=Math.max(0,Math.min(1,(e.getHours()+e.getMinutes()/60-7)/13));return{x:innerWidth*(0.08+0.84*t),y:-innerHeight*(0.12+0.3*Math.sin(Math.PI*t))}}invalidate=()=>{this.dirty=!0,this.kick(!0)};onMove=(e)=>{if(e.pointerType==="mouse"&&this.canHover)this.pointerInside=!0,this.target={x:e.clientX,y:e.clientY-120},this.kick()};onLeave=()=>{this.pointerInside=!1,this.target=this.restPoint(),this.kick()};onDown=(e)=>{if(e.pointerType==="mouse")return;if(this.target={x:e.clientX,y:e.clientY-60},this.release)clearTimeout(this.release);this.release=setTimeout(()=>{this.release=void 0,this.target=this.restPoint(),this.kick()},1400),this.kick()};rect(e){let t=this.rects.get(e);if(!t||this.dirty){if(this.dirty)this.rects.clear(),this.dirty=!1;t=e.getBoundingClientRect(),this.rects.set(e,t)}return t}kick(e=!1){if(this.raf)return;this.raf=requestAnimationFrame(()=>this.frame(e))}frame(e){this.raf=0;let t=this.still?1:0.16;this.light.x+=(this.target.x-this.light.x)*t,this.light.y+=(this.target.y-this.light.y)*t;for(let n of this.panels){if(!n.isConnected)continue;let a=this.rect(n);if(a.bottom<-200||a.top>innerHeight+200)continue;let s=a.left+a.width/2,d=a.top+a.height/2,l=s-this.light.x,p=d-this.light.y,c=Math.hypot(l,p)||1,h=n.style;h.setProperty("--px",`${(this.light.x-a.left).toFixed(1)}px`),h.setProperty("--py",`${(this.light.y-a.top).toFixed(1)}px`),h.setProperty("--ang",`${(Math.atan2(-p,-l)*180/Math.PI+90).toFixed(1)}deg`),h.setProperty("--sx",(l/c).toFixed(3)),h.setProperty("--sy",(p/c).toFixed(3))}if(Math.abs(this.target.x-this.light.x)+Math.abs(this.target.y-this.light.y)>0.6&&!e)this.kick()}}var ni=`:host { display: block; height: 100%; container-type: inline-size; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Segoe UI", sans-serif; -webkit-font-smoothing: antialiased; }
* { box-sizing: border-box; }
button { font: inherit; color: inherit; cursor: pointer; }
button:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
[hidden] { display: none !important; }

.weather {
  height: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  gap: 22px 28px;
  padding: 24px 26px;
  min-width: 0;
}
.left { display: flex; flex-direction: column; gap: 16px; min-width: 0; }

/* Now */
.now { -webkit-appearance: none; appearance: none; border: 0; background: none; padding: 0; text-align: left; display: flex; align-items: center; gap: 18px; border-radius: 22px; }
.glyph { width: 84px; height: 84px; flex: none; display: grid; place-items: center; color: var(--tint); filter: drop-shadow(0 8px 18px color-mix(in srgb, var(--tint) 55%, transparent)); }
.glyph ha-icon { --mdc-icon-size: 76px; }
.reading { display: grid; min-width: 0; }
.temp { font-size: 64px; line-height: .95; font-weight: 300; letter-spacing: -.05em; font-variant-numeric: tabular-nums; }
.cond { font-size: 18px; font-weight: 650; letter-spacing: -.02em; margin-top: 6px; }
.range { font-size: 14px; font-weight: 600; color: var(--muted); margin-top: 2px; white-space: pre; font-variant-numeric: tabular-nums; }

.facts { display: flex; flex-wrap: wrap; gap: 8px; }
.fact { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 600; padding: 7px 12px 7px 9px; border-radius: 999px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); font-variant-numeric: tabular-nums; }
.fact ha-icon { --mdc-icon-size: 17px; color: var(--muted); transition: transform .6s cubic-bezier(.16, 1, .3, 1); }

/* Hours */
.hours { margin-top: auto; display: grid; grid-auto-flow: column; grid-auto-columns: minmax(46px, 1fr); gap: 2px; overflow-x: auto; scrollbar-width: none; padding: 12px 6px; border-radius: 22px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); }
.hours::-webkit-scrollbar { display: none; }
.hour { display: grid; justify-items: center; gap: 4px; font-variant-numeric: tabular-nums; }
.htime { font-size: 12px; font-weight: 600; color: var(--muted); }
.hour:first-child .htime { color: var(--fg); }
.hglyph { color: var(--tint); }
.hglyph ha-icon { --mdc-icon-size: 24px; }
.rain { font-size: 11.5px; font-weight: 700; color: var(--water); min-height: 13px; }
.htemp { font-size: 15px; font-weight: 650; }

/* Days */
.days { display: grid; align-content: center; gap: 4px; min-width: 0; }
.day { display: grid; grid-template-columns: 52px 30px 44px 30px minmax(60px, 1fr) 30px; align-items: center; gap: 8px; padding: 8px 4px; font-variant-numeric: tabular-nums; }
.day + .day { border-top: 1px solid var(--rim-low); }
.dname { font-size: 15px; font-weight: 650; }
.dglyph { color: var(--tint); display: grid; place-items: center; }
.dglyph ha-icon { --mdc-icon-size: 24px; }
.drain { font-size: 12px; font-weight: 700; color: var(--water); }
.dlow { font-size: 15px; font-weight: 600; color: var(--muted); text-align: right; }
.dhigh { font-size: 15px; font-weight: 650; }
.bar { position: relative; height: 6px; border-radius: 999px; background: var(--track); }
.fill { position: absolute; top: 0; bottom: 0; border-radius: 999px; box-shadow: 0 0 10px -2px rgba(255, 255, 255, .5); }
.dot { position: absolute; top: 50%; width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 50%; background: #fff; box-shadow: 0 0 0 2px var(--glass-strong), 0 1px 4px rgba(0, 0, 0, .3); }

@container (max-width: 640px) {
  .weather { grid-template-columns: 1fr; }
  .hours { margin-top: 0; }
}
@container (max-width: 380px) {
  .temp { font-size: 52px; }
  .glyph { width: 64px; height: 64px; }
  .glyph ha-icon { --mdc-icon-size: 58px; }
  .day { grid-template-columns: 44px 26px 36px 26px minmax(40px, 1fr) 26px; gap: 6px; }
}
`;var Mn={sunny:["mdi:weather-sunny","mdi:weather-night","#ffb340"],"clear-night":["mdi:weather-night","mdi:weather-night","#b7c4ff"],partlycloudy:["mdi:weather-partly-cloudy","mdi:weather-night-partly-cloudy","#ffb340"],cloudy:["mdi:weather-cloudy","mdi:weather-cloudy","#9aa7b9"],fog:["mdi:weather-fog","mdi:weather-fog","#9aa7b9"],rainy:["mdi:weather-rainy","mdi:weather-rainy","#3d9bff"],pouring:["mdi:weather-pouring","mdi:weather-pouring","#2f7fe0"],lightning:["mdi:weather-lightning","mdi:weather-lightning","#ffcc00"],"lightning-rainy":["mdi:weather-lightning-rainy","mdi:weather-lightning-rainy","#ffcc00"],snowy:["mdi:weather-snowy","mdi:weather-snowy","#9fd4ff"],"snowy-rainy":["mdi:weather-snowy-rainy","mdi:weather-snowy-rainy","#9fd4ff"],hail:["mdi:weather-hail","mdi:weather-hail","#9fd4ff"],windy:["mdi:weather-windy","mdi:weather-windy","#7fd1c7"],"windy-variant":["mdi:weather-windy-variant","mdi:weather-windy-variant","#7fd1c7"],exceptional:["mdi:alert-circle-outline","mdi:alert-circle-outline","#ff6b5a"]},Cn={sunny:"Sunny","clear-night":"Clear",partlycloudy:"Partly cloudy",cloudy:"Cloudy",fog:"Fog",rainy:"Rain",pouring:"Heavy rain",lightning:"Thunder","lightning-rainy":"Thunderstorms",snowy:"Snow","snowy-rainy":"Sleet",hail:"Hail",windy:"Windy","windy-variant":"Windy",exceptional:"Severe weather"};function ai(e){let t=[[-5,[94,92,230]],[3,[90,200,250]],[10,[52,199,89]],[16,[255,214,10]],[22,[255,159,10]],[30,[255,69,58]]];if(e<=t[0][0])return`rgb(${t[0][1]})`;for(let i=1;i<t.length;i++){let[n,a]=t[i],[s,d]=t[i-1];if(e<=n){let l=(e-s)/(n-s);return`rgb(${d.map((p,c)=>Math.round(p+(a[c]-p)*l)).join(",")})`}}return`rgb(${t[t.length-1][1]})`}function Ln(e){let t=e.getHours();return t<7||t>=19}class Se extends HTMLElement{root=this.attachShadow({mode:"open"});config={entity:""};data;nodes={};daily=[];hourly=[];fetchedFor="";fetchedAt=0;timer;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.entity?.startsWith("weather."))throw Error("Select a weather entity.");this.config={...e},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){if(this.build(),this.update(),!this.timer)this.timer=setInterval(()=>{this.fetchedAt=0,this.update()},1800000)}disconnectedCallback(){if(this.timer)clearInterval(this.timer);this.timer=void 0}getCardSize(){return 5}get entity(){return this.data?.states[this.config.entity]}get locale(){return this.data?.locale?.language||navigator.language}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card||!this.config.entity)return;let e=r("style");e.textContent=ni+V;let t=r("article","weather light");this.nodes.card=t;let i=r("button","now");i.type="button",i.setAttribute("aria-label","Open weather details"),i.addEventListener("click",()=>J(this,this.config.entity)),this.nodes.glyph=r("span","glyph");let n=r("div","reading");this.nodes.temp=r("span","temp"),this.nodes.cond=r("span","cond"),this.nodes.range=r("span","range"),n.append(this.nodes.temp,this.nodes.cond,this.nodes.range),i.append(this.nodes.glyph,n),this.nodes.facts=r("div","facts"),this.nodes.hours=r("div","hours"),this.nodes.hours.setAttribute("aria-label","Next hours");let a=r("div","left");a.append(i,this.nodes.facts,this.nodes.hours),this.nodes.days=r("div","days"),this.nodes.days.setAttribute("aria-label","Next days"),t.append(a,this.nodes.days),this.root.replaceChildren(e,t),this.applyAppearance()}async fetchForecasts(){let e=this.entity;if(!e||!this.data?.callWS)return;let t=`${this.config.entity}|${e.last_changed??""}`;if(this.fetchedFor===t&&Date.now()-this.fetchedAt<1800000)return;this.fetchedFor=t,this.fetchedAt=Date.now();let i=async(n)=>{try{return(await this.data.callWS({type:"call_service",domain:"weather",service:"get_forecasts",service_data:{type:n},target:{entity_id:this.config.entity},return_response:!0}))?.response?.[this.config.entity]?.forecast??[]}catch{return[]}};[this.daily,this.hourly]=await Promise.all([i("daily"),i("hourly")]),this.render()}update(){if(!this.nodes.card||!this.data)return;this.fetchForecasts(),this.render()}look(e="",t=new Date){let[i,n,a]=Mn[e]??["mdi:weather-cloudy","mdi:weather-cloudy","#9aa7b9"];return{glyph:Ln(t)?n:i,tint:a}}render(){let e=this.nodes,t=this.entity;if(!e.card||!t)return;let i=t.attributes,n=i.temperature_unit||"°C",a=new Date,s=t.state,d=this.look(s,a);B(e.glyph,d.glyph,()=>[z(d.glyph)]),ee(e.glyph,"--tint",d.tint),E(e.temp,Number.isFinite(Number(i.temperature))?`${Math.round(Number(i.temperature))}°`:"–"),E(e.cond,Cn[s]??s.replace(/-/g," "));let l=this.daily[0];E(e.range,l?`H ${Math.round(l.temperature??0)}°  L ${Math.round(l.templow??0)}°`:"");let p=JSON.stringify([i.wind_speed,i.wind_bearing,i.wind_speed_unit,i.humidity,i.uv_index]);B(e.facts,p,()=>{let w=[];if(Number.isFinite(Number(i.wind_speed))){let C=r("span","fact"),L=z("mdi:navigation");L.style.transform=`rotate(${(Number(i.wind_bearing)||0)+180}deg)`,C.append(L,r("span","",`${Math.round(Number(i.wind_speed))} ${i.wind_speed_unit||"km/h"}`)),C.title="Wind",w.push(C)}if(Number.isFinite(Number(i.humidity))){let C=r("span","fact");C.append(z("mdi:water-percent"),r("span","",`${Math.round(Number(i.humidity))}%`)),C.title="Humidity",w.push(C)}if(Number.isFinite(Number(i.uv_index))){let C=r("span","fact");C.append(z("mdi:sun-wireless-outline"),r("span","",`UV ${Math.round(Number(i.uv_index))}`)),C.title="UV index",w.push(C)}return w});let c=new Intl.DateTimeFormat(this.locale,{hour:"2-digit"}),h=this.hourly.filter((w)=>new Date(w.datetime).getTime()>a.getTime()-1800000).slice(0,10),o=JSON.stringify([this.locale,h.map((w)=>[w.datetime,this.look(w.condition,new Date(w.datetime)),w.precipitation,w.temperature])]);B(e.hours,o,()=>h.map((w,C)=>{let L=new Date(w.datetime),N=r("div","hour"),D=this.look(w.condition,L),A=r("span","hglyph");A.style.setProperty("--tint",D.tint),A.append(z(D.glyph));let T=(w.precipitation??0)>=0.2?r("span","rain",`${(w.precipitation??0).toFixed(1)}`):r("span","rain","");return N.append(r("span","htime",C===0?"Now":c.format(L)),A,T,r("span","htemp",`${Math.round(w.temperature??0)}°`)),N})),e.hours.hidden=!h.length;let u=this.daily.slice(0,6),g=Math.min(...u.map((w)=>w.templow??w.temperature??0)),f=Math.max(...u.map((w)=>w.temperature??0)),m=Math.max(1,f-g),k=new Intl.DateTimeFormat(this.locale,{weekday:"short"}),y=Number(i.temperature),x=JSON.stringify([this.locale,Number.isFinite(y),u]);B(e.days,x,()=>u.map((w,C)=>{let L=new Date(w.datetime),N=r("div","day"),D=this.look(w.condition,new Date(L.setHours(12))),A=r("span","dglyph");A.style.setProperty("--tint",D.tint),A.append(z(D.glyph));let T=w.templow??w.temperature??0,S=w.temperature??0,P=r("span","bar"),R=r("span","fill");if(R.style.left=`${(T-g)/m*100}%`,R.style.right=`${100-(S-g)/m*100}%`,R.style.background=`linear-gradient(90deg, ${ai(T)}, ${ai(S)})`,P.append(R),C===0&&Number.isFinite(y))P.append(r("span","dot"));let M=(w.precipitation??0)>=0.5?`${Math.round(w.precipitation??0)} mm`:"";return N.append(r("span","dname",C===0?"Today":k.format(new Date(w.datetime))),A,r("span","drain",M),r("span","dlow",`${Math.round(T)}°`),P,r("span","dhigh",`${Math.round(S)}°`)),N}));let v=e.days.querySelector(".dot");if(v)ee(v,"left",`${Math.max(0,Math.min(100,(y-g)/m*100))}%`),G(v,"title",`Now ${Math.round(y)}°`);e.days.hidden=!u.length,G(e.card,"aria-label",`Weather: ${e.temp.textContent}${n.replace("°","")}, ${e.cond.textContent}`)}}var oi,ri;function di(e,t){if(!e.callWS||ri===e.connection)return;ri=e.connection,e.callWS({type:"energy/get_prefs"}).then((i)=>{oi=i,he=void 0,t()},()=>{})}function Tn(e){for(let t of e?.energy_sources||[]){if(t.type!=="grid")continue;let i=t.flow_from?.[0]||t,n=i.stat_energy_from;if(!n)continue;let a=[t.stat_rate,t.power?.[0]?.stat_rate,i.stat_rate].find((s)=>typeof s==="string"&&s.startsWith("sensor."));return{statistic:n,cost:i.stat_cost||void 0,power:a}}return}var An=[[/living|lounge|salon|soggiorno|wohnzimmer|sitting/i,"mdi:sofa-outline"],[/kitchen|cucina|küche|keuken|cuisine/i,"mdi:countertop-outline"],[/dining|pranzo/i,"mdi:silverware-fork-knife"],[/bed|camera|schlaf|chambre|slaap/i,"mdi:bed-outline"],[/bath|shower|toilet|wc|bagno|bad\b/i,"mdi:shower"],[/hall|entr|corridor|ingresso|flur|landing|stairs/i,"mdi:door-open"],[/office|studio|study|desk|work/i,"mdi:desk"],[/garage|carport/i,"mdi:garage-variant"],[/garden|terrace|balcon|patio|yard|outdoor|giardino/i,"mdi:flower-outline"],[/kid|child|nursery|baby/i,"mdi:teddy-bear"],[/laundry|utility/i,"mdi:washing-machine"],[/closet|wardrobe|dressing/i,"mdi:wardrobe-outline"],[/gym/i,"mdi:dumbbell"],[/attic|basement|cellar|storage/i,"mdi:archive-outline"]],$n=[[/strip|led|tape/i,"mdi:led-strip-variant"],[/ceiling|pendant|chandelier/i,"mdi:ceiling-light-outline"],[/desk/i,"mdi:desk-lamp"],[/floor/i,"mdi:floor-lamp-outline"],[/lamp/i,"mdi:lamp-outline"],[/spot/i,"mdi:light-recessed"],[/wall|sconce/i,"mdi:wall-sconce-flat-outline"],[/bulb/i,"mdi:lightbulb-outline"]],si=(e,t,i)=>e.find(([n])=>n.test(t))?.[1]??i,he;function li(e,t=[]){let i=[e.entities,e.devices,e.areas,e.floors,Object.keys(e.states).length],n=t.join("|");if(he&&he.exclude===n&&he.key.every((s,d)=>s===i[d]))return he.result;let a=Hn(e,new Set(t));return he={key:i,exclude:n,result:a},a}function Hn(e,t){let i=e.entities||{},n=e.devices||{},a=e.areas||{},s=e.floors||{},d=Object.keys(e.states).filter((b)=>!t.has(b)),l=(b)=>{let _=i[b];return!_||!_.hidden&&!_.entity_category},p=(b)=>i[b]?.platform,c=(b)=>{let _=i[b]?.device_id;return _?n[_]:void 0},h=(b)=>{let _=i[b]?.area_id||c(b)?.area_id;return _&&a[_]&&!t.has(_)?_:void 0},o=(b)=>String(e.states[b]?.attributes.friendly_name||b.split(".")[1].replace(/_/g," ")),u=(b,_)=>{let H=o(b).trim(),I=_?String(a[_]?.name||""):"";if(I&&H.toLowerCase().startsWith(I.toLowerCase())){let K=H.slice(I.length).replace(/^[\s\-–·:]+/,"");if(K)return K.charAt(0).toUpperCase()+K.slice(1)}return H},g=(b,_,H)=>b.startsWith(_+".")&&b.endsWith(H)?b.slice(_.length+1,-H.length):void 0,f=(b,_,H=[],I=()=>!0)=>{let K=d.filter((Q)=>g(Q,b,_)!==void 0&&I(Q));return K.find((Q)=>H.includes(p(Q)||""))||K[0]},m={},k={},y=(b,_)=>{let H=_&&h(_);if(H)k[b]=H};m.weather=d.find((b)=>b==="weather.forecast_home")||d.find((b)=>b.startsWith("weather."));let x=[];for(let b of d){if(!b.startsWith("light.")||!l(b))continue;let _=e.states[b];if(Array.isArray(_.attributes.entity_id)||_.attributes.is_hue_group)continue;let H=h(b);if(!H)continue;let I=u(b,H);x.push({entity:b,name:I,room:H,icon:i[b]?.icon||_.attributes.icon||si($n,I,"mdi:lightbulb-outline")})}if(x.length)m.lights=x;let v=[];for(let b of d){if(!b.startsWith("media_player.")||!l(b))continue;let _=h(b);if(!_)continue;v.push({entity:b,name:u(b,_),room:_})}if(v.length)m.media=v;m.tv=v.find((b)=>e.states[b.entity]?.attributes.device_class==="tv")?.entity;let w=d.filter((b)=>b.startsWith("switch.")&&p(b)==="lamarzocco"&&l(b)).sort((b,_)=>b.length-_.length)[0]||d.find((b)=>b.startsWith("switch.")&&/lmlm|coffee_machine|linea|micra/.test(b));if(w)m.coffee={entity:w},y("coffee",w);let C=f("sensor","_battery_range",["tesla_fleet","teslemetry","tessie","tesla_custom"]);if(C){let b=c(C);m.tesla={prefix:g(C,"sensor","_battery_range"),name:b?.name_by_user||b?.name||b?.model||void 0},y("tesla",C)}let L=d.find((b)=>b.startsWith("vacuum.")&&l(b));if(L)m.vacuum=L,y("vacuum",L);let N=f("sensor","_print_status",["bambu_lab"]);if(N){let b=c(N);m.printer={prefix:g(N,"sensor","_print_status"),name:b?.name_by_user||void 0},y("printer",N)}let A=f("sensor","_operation_state",["home_connect"],(b)=>{let _=c(b);return/dish|geschirr|vaisselle|stoviglie|vaatwas|lavavajillas/i.test([b,o(b),_?.name,_?.name_by_user,_?.model].join(" "))});if(A)m.dishwasher=A,y("dishwasher",A);let T=d.find((b)=>b.startsWith("binary_sensor.")&&p(b)==="ping"&&/^binary_sensor\.\d/.test(b))||d.find((b)=>b.startsWith("binary_sensor.")&&p(b)==="ping"),S=f("sensor","_download",["speedtestdotnet"],(b)=>p(b)==="speedtestdotnet"||b.startsWith("sensor.speedtest")),P=f("switch","_enable_ad_blocking",["technitiumdns"]);if(T||S){let b=d.filter((_)=>p(_)==="tailscale"&&g(_,"binary_sensor","_client")!==void 0).map((_)=>{let H=c(_);return{prefix:g(_,"binary_sensor","_client"),name:H?.name_by_user||H?.name||void 0}});m.network={ping:T,speedtest:S?g(S,"sensor","_download"):void 0,dns:P?g(P,"switch","_enable_ad_blocking"):void 0,devices:b.length?b:void 0},y("network",T||S)}if(m.energy=Tn(oi),Object.keys(k).length)m.placement=k;let R=new Set([...x.map((b)=>b.room),...v.map((b)=>b.room),...Object.values(k)]),M=(b)=>{let _=b.floor_id&&s[b.floor_id];return _?Number(_.level??0):0},F=Object.values(a).filter((b)=>R.has(b.area_id)).sort((b,_)=>M(b)-M(_)).map((b)=>({id:b.area_id,name:String(b.name),icon:b.icon||si(An,String(b.name),"mdi:texture-box")}));if(F.length)m.rooms=F;return m}var Ne={day:1,week:7,month:30};function X(e){let t=new Date(e);return t.setHours(0,0,0,0),t.getTime()}function Y(e,t){let i=new Date(e);return i.setDate(i.getDate()+t),i.setHours(0,0,0,0),i.getTime()}function ci(e,[t,i]){return t<=i?e>=t&&e<i:e>=t||e<i}function hi(e,t){if(t.bands===!1)return"day";if(ci(e,t.peak??[17,19]))return"peak";if(ci(e,t.night??[23,8]))return"night";return"day"}function De(e,t){let i=new Map;for(let l of e){let p=X(l.start);if(!i.has(p))i.set(p,[]);i.get(p).push(l)}let n=[...i.entries()].filter(([,l])=>l.some((p)=>p.change>0)).sort((l,p)=>p[0]-l[0]),a=n.find(([,l])=>l.some((p)=>new Date(p.start).getHours()===23)),s=a??n[0];if(s)return{day:s[0],complete:!!a&&s===a};let d=[...t].reverse().find((l)=>l.change>0);return d?{day:X(d.start),complete:!0}:void 0}function st(e,t,i){let n=Ne[e],a=Y(t,-i*n),s=Array.from({length:n},(d,l)=>Y(a,l-(n-1)));return{from:s[0],to:Y(a,1),days:s}}var pi=()=>({night:0,day:0,peak:0});function ot(e,t,i){let n=new Map(t.map((c)=>[c,{day:c,total:0,bands:pi(),hasData:!1}]));for(let c of e){let h=n.get(X(c.start));if(!h)continue;h.hasData=!0,h.total+=c.change,h.bands[i(new Date(c.start).getHours())]+=c.change}let a=t.map((c)=>n.get(c)),s=pi(),d=0,l=0,p;for(let c of a){d+=c.total;for(let h of Object.keys(s))s[h]+=c.bands[h];if(c.hasData){if(l++,c.total>0&&(!p||c.total>p.total))p=c}}return{days:a,total:d,bands:s,average:l?d/l:0,peakDay:p?.day,daysWithData:l}}function ui(e,t){if(!e.daysWithData||t.daysWithData<t.days.length/2||!t.average)return null;return Math.round((e.average/t.average-1)*100)}class dt{fetch;done=new Map;pending=new Map;errors=new Map;latest="";constructor(e){this.fetch=e}get(e,t){return this.done.get(`${e}-${t}`)}errorFor(e,t){return this.errors.get(`${e}-${t}`)}clear(){this.done.clear(),this.errors.clear()}async load(e,t,i=!1){let n=`${e}-${t}`;if(this.latest=n,!i&&this.done.has(n)||this.pending.has(n))return!1;let a=this.fetch(e,t).then((s)=>{this.done.set(n,s),this.errors.delete(n)}).catch((s)=>{this.errors.set(n,s?.message||"Could not read the energy statistics.")}).finally(()=>this.pending.delete(n));return this.pending.set(n,a),await a,this.latest===n}}function gi(e,t,i){let n=new Date(t);n.setDate(1),n.setHours(0,0,0,0);let a=n.getTime();if(a<i)return null;let s=new Date(n);s.setMonth(s.getMonth()-1);let d=s.getTime(),l=0;while(Y(a,l)<t)l++;let p=Y(d,l),c=(h,o)=>e.filter((u)=>{let g=X(u.start);return g>=h&&g<=o}).reduce((u,g)=>u+g.change,0);return{month:c(a,t),last:d<i?null:c(d,p)}}var mi=`:host {
  display: block;
  height: 100%;
  container-type: inline-size;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
}
* { box-sizing: border-box; }
button { font: inherit; color: inherit; cursor: pointer; -webkit-appearance: none; appearance: none; border: 0; background: none; padding: 0; text-align: left; }
button:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
ha-icon { --mdc-icon-size: 18px; }
[hidden] { display: none !important; }

.energy {
  --night: #5ac8fa; --day: #ff9f0a; --peak: #ff6482;
  height: 100%; display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; gap: 18px;
  padding: 22px; color: var(--fg); border-radius: 28px; min-width: 0;
}
.energy.dark { --night: #64d2ff; --day: #ffb340; --peak: #ff7a93; }

header { display: flex; align-items: flex-start; gap: 12px; }
.titles { flex: 1; min-width: 0; }
h2 { margin: 0; font-size: 22px; font-weight: 650; letter-spacing: -.02em; }
.when { margin-top: 4px; font-size: 13px; font-weight: 600; color: var(--muted); }
.glyph { width: 40px; height: 40px; flex: none; border-radius: 50%; display: grid; place-items: center; background: var(--well); color: var(--muted); box-shadow: inset 0 0 0 1px var(--rim-low); }
.glyph ha-icon { --mdc-icon-size: 22px; }
.live { display: inline-flex; align-items: center; gap: 7px; height: 32px; margin-top: 4px; padding: 0 12px; border-radius: 999px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); font-size: 13px; font-weight: 650; font-variant-numeric: tabular-nums; white-space: nowrap; }
.live-dot { width: 7px; height: 7px; border-radius: 50%; background: #30d158; box-shadow: 0 0 0 3px rgba(48, 209, 88, .18); }

/* Day | Week | Month, and paging */
.controls { display: flex; align-items: center; gap: 6px; min-width: 0; }
.views { display: inline-flex; padding: 3px; gap: 2px; border-radius: 999px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); }
.view { height: 30px; padding: 0 14px; border-radius: 999px; font-size: 13px; font-weight: 650; color: var(--muted); }
.view[aria-pressed="true"] { color: var(--fg); background: var(--chip, rgba(255, 255, 255, .85)); box-shadow: 0 1px 3px rgba(0, 0, 0, .12); }
.energy.dark .view[aria-pressed="true"] { background: rgba(255, 255, 255, .16); }
.spacer { flex: 1; }
.step { width: 36px; height: 36px; flex: none; border-radius: 50%; display: grid; place-items: center; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); }
.step:disabled { opacity: .35; cursor: default; }
.step ha-icon { --mdc-icon-size: 20px; }

/* The day */
.summary { display: grid; align-content: start; gap: 6px; min-width: 0; }
.figure { display: flex; align-items: baseline; gap: 6px; font-variant-numeric: tabular-nums; }
.kwh { font-size: 52px; font-weight: 300; letter-spacing: -.04em; line-height: 1; }
.unit { font-size: 16px; font-weight: 600; color: var(--muted); }
.compare { font-size: 14px; font-weight: 600; color: var(--muted); }
.compare[data-trend="down"] { color: #248a3d; }
.energy.dark .compare[data-trend="down"] { color: #30d158; }
.compare[data-trend="up"] { color: #c46f00; }
.energy.dark .compare[data-trend="up"] { color: #ffb340; }
.cost { font-size: 20px; font-weight: 600; letter-spacing: -.02em; font-variant-numeric: tabular-nums; }
.bands { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 8px; }
.band { flex: none; white-space: nowrap; display: inline-flex; align-items: center; gap: 6px; padding: 5px 10px 5px 8px; border-radius: 999px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); font-size: 12px; font-weight: 600; font-variant-numeric: tabular-nums; }
.band .swatch { width: 8px; height: 8px; border-radius: 50%; background: var(--day); }
.band.night .swatch { background: var(--night); } .band.peak .swatch { background: var(--peak); }
.band-name { color: var(--muted); }

/* Hour by hour */
.hours { display: grid; gap: 6px; padding: 14px 14px 10px; border-radius: 22px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); min-width: 0; }
.hour-bars { height: 110px; display: grid; grid-template-columns: repeat(24, minmax(0, 1fr)); align-items: end; gap: 3px; }
.hour { height: 100%; display: flex; align-items: flex-end; min-width: 0; border-radius: 4px; }
.hour .bar { width: 100%; }
.hour.selected .bar, .range-day.selected .stack { opacity: 1; box-shadow: 0 0 0 2px var(--fg); }
.hour-bars:has(.selected) .hour:not(.selected) .bar, .range-bars:has(.selected) .range-day:not(.selected) .stack { opacity: .45; }
.readout { min-height: 17px; font-size: 12.5px; font-weight: 650; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
.readout.hint { font-weight: 500; color: var(--muted); }
.bar { height: var(--h); min-height: 0; border-radius: 4px 4px 2px 2px; background: var(--day); opacity: .9; }
.bar.night { background: var(--night); } .bar.peak { background: var(--peak); }
.bar.missing { height: 3px; background: var(--track); opacity: 1; }
.ticks { display: flex; justify-content: space-between; font-size: 11px; font-weight: 600; color: var(--muted); font-variant-numeric: tabular-nums; }

/* The week and the month */
.month { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 8px; font-size: 13px; font-weight: 600; }
.month-name { color: var(--muted); }
.month-value { font-variant-numeric: tabular-nums; }
.month-compare { color: var(--muted); font-weight: 500; }

/* Day by day (Week and Month) */
.range { display: grid; gap: 6px; padding: 14px 14px 10px; border-radius: 22px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); min-width: 0; }
.plot { position: relative; height: 140px; padding-top: 18px; }
.range-bars, .range-labels { display: grid; grid-template-columns: repeat(var(--n, 7), minmax(0, 1fr)); gap: 3px; }
.range-bars { height: 100%; align-items: end; }
.range-bars.dense, .range-labels.dense { gap: 2px; }
.range-day { position: relative; height: 100%; display: flex; flex-direction: column; justify-content: flex-end; min-width: 0; border-radius: 4px; }
.stack { height: var(--h); min-height: 3px; display: flex; flex-direction: column-reverse; border-radius: 4px 4px 2px 2px; overflow: hidden; opacity: .9; }
.seg { flex-basis: 0; min-height: 0; background: var(--day); }
.seg.night { background: var(--night); } .seg.peak { background: var(--peak); }
.range-day.empty-slot::after { content: ''; height: 3px; border-radius: 2px; background: var(--track); }
.range-day.peak-day .stack { opacity: 1; box-shadow: 0 0 0 2px var(--fg); }
.peak-tag { position: absolute; left: 50%; bottom: calc(var(--h) + 4px); transform: translateX(-50%); font-size: 10.5px; font-weight: 700; color: var(--fg); white-space: nowrap; font-variant-numeric: tabular-nums; pointer-events: none; }
.avg { position: absolute; left: 0; right: 0; bottom: var(--h); border-top: 1.5px dashed color-mix(in srgb, var(--fg) 45%, transparent); pointer-events: none; }
.avg::after { content: attr(data-label); position: absolute; right: 0; bottom: 2px; font-size: 10px; font-weight: 650; color: var(--muted); font-variant-numeric: tabular-nums; }
.range-labels { font-size: 11px; font-weight: 600; color: var(--muted); text-align: center; font-variant-numeric: tabular-nums; }
.range-labels span { overflow: visible; white-space: nowrap; }
.band-share { color: var(--muted); font-weight: 500; }

.empty { margin: 0; font-size: 14px; color: var(--muted); }
.empty:empty { display: none; }
.retry { margin-left: 4px; padding: 4px 10px; border-radius: 999px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); font-size: 13px; font-weight: 650; color: var(--fg); }
.energy[data-empty] > :is(.controls, .summary, .hours, .range) { display: none; }
.energy[data-none] > :is(.summary, .hours, .range) { display: none; }
.energy[data-loading] > :is(.summary, .hours, .range) { opacity: .35; pointer-events: none; transition: opacity .2s; }
.energy:not([data-view="day"]) > .hours, .energy[data-view="day"] > .range { display: none; }

/* Wide: the day, its hours and the week side by side. */
@container (min-width: 760px) {
  .energy { grid-template-columns: minmax(180px, .8fr) minmax(0, 3fr); column-gap: 22px; }
  .energy > header, .energy > .controls, .energy > .empty { grid-column: 1 / -1; }
  .hours { align-self: stretch; grid-template-rows: 1fr auto; }
  .hour-bars { height: auto; min-height: 120px; }
  .range { align-self: stretch; grid-template-rows: 1fr auto; }
  .plot { height: auto; min-height: 140px; }
}
`;var fi=86400000,zn=1800000;function Nn(e){let t=[...e].sort((n,a)=>n-a),i=t.length>>1;return t.length?t.length%2?t[i]:(t[i-1]+t[i])/2:0}class Me extends HTMLElement{root=this.attachShadow({mode:"open"});config={statistic:""};data;nodes={};hourly=[];daily=[];costDaily=[];fetchedAt=0;fetching=!1;failed="";tick;view="day";offset=0;selected;windows=new dt(async(e,t)=>{let[i,n]=await Promise.all([this.stats(this.config.statistic,"hour",e,t),this.config.cost?this.stats(this.config.cost,"day",e,t):Promise.resolve([])]);return{hourly:i,cost:n}});dailyFrom=0;heldHeight=0;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}static getStubConfig(){return{statistic:""}}setConfig(e){if(!e?.statistic)throw Error("Set statistic to your grid consumption (as chosen in Settings → Energy).");let t=e.statistic!==this.config.statistic||e.cost!==this.config.cost;if(this.config={...e},t)this.fetchedAt=0,this.hourly=[],this.daily=[],this.costDaily=[],this.windows.clear(),this.dailyFrom=0;this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update(),this.tick=setInterval(()=>this.update(),60000)}disconnectedCallback(){if(this.tick)clearInterval(this.tick)}getCardSize(){return 5}getGridOptions(){return{columns:12,rows:4,min_columns:6,min_rows:4}}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card)return;let e=r("style");e.textContent=mi+V;let t=r("article","energy light");this.nodes.card=t;let i=r("header"),n=r("div","titles");this.nodes.name=r("h2"),this.nodes.when=r("div","when"),n.append(this.nodes.name,this.nodes.when);let a=r("button","live");a.type="button",a.addEventListener("click",()=>J(this,this.config.power??"")),this.nodes.liveValue=r("span","live-value"),a.append(r("span","live-dot"),this.nodes.liveValue),this.nodes.live=a;let s=r("span","glyph");s.append(z("mdi:flash-outline")),i.append(n,a,s);let d=r("div","controls"),l=r("div","views");l.setAttribute("role","group"),l.setAttribute("aria-label","Period");for(let[k,y]of[["day","Day"],["week","Week"],["month","Month"]]){let x=r("button","view",y);x.type="button",x.dataset.view=k,x.addEventListener("click",()=>this.setView(k)),l.append(x)}let p=r("button","step prev");p.type="button",p.setAttribute("aria-label","Earlier"),p.append(z("mdi:chevron-left")),p.addEventListener("click",()=>this.step(-1));let c=r("button","step next");c.type="button",c.setAttribute("aria-label","Later"),c.append(z("mdi:chevron-right")),c.addEventListener("click",()=>this.step(1)),d.append(l,r("span","spacer"),p,c),Object.assign(this.nodes,{views:l,prev:p,next:c});let h=r("section","summary"),o=r("div","figure");this.nodes.kwh=r("span","kwh"),o.append(this.nodes.kwh,r("span","unit","kWh")),this.nodes.compare=r("div","compare"),this.nodes.cost=r("div","cost"),this.nodes.bands=r("div","bands"),this.nodes.month=r("div","month"),h.append(o,this.nodes.compare,this.nodes.cost,this.nodes.bands,this.nodes.month);let u=r("section","hours");u.setAttribute("aria-label","Hour by hour"),this.nodes.hourBars=r("div","hour-bars");let g=r("div","ticks");for(let k of["00","06","12","18","24"])g.append(r("span","",k));u.append(this.nodes.hourBars,g),this.nodes.hours=u;let f=r("section","range");f.setAttribute("aria-label","Day by day");let m=r("div","plot");this.nodes.rangeBars=r("div","range-bars"),this.nodes.avg=r("div","avg"),m.append(this.nodes.rangeBars,this.nodes.avg),this.nodes.rangeLabels=r("div","range-labels"),f.append(m,this.nodes.rangeLabels),this.nodes.range=f,this.nodes.readout=r("div","readout"),this.nodes.readout.setAttribute("aria-live","polite"),this.nodes.hourBars.addEventListener("click",(k)=>this.tap(k,"hour")),this.nodes.rangeBars.addEventListener("click",(k)=>this.tap(k,"day")),this.nodes.empty=r("p","empty"),t.append(i,d,h,u,f,this.nodes.empty),t.addEventListener("click",(k)=>{if(this.selected===void 0)return;if(k.composedPath().some((y)=>y===this.nodes.hourBars||y===this.nodes.rangeBars))return;this.selected=void 0,this.render()}),this.root.replaceChildren(e,t),this.applyAppearance()}locale(){return this.data?.locale?.language||navigator.language}money(e){let t=this.data?.config?.currency||"EUR";try{return new Intl.NumberFormat(this.locale(),{style:"currency",currency:t}).format(e)}catch{return e.toFixed(2)}}band(e){return hi(e,this.config)}async stats(e,t,i,n){return((await this.data.callWS({type:"recorder/statistics_during_period",start_time:new Date(i).toISOString(),end_time:new Date(n).toISOString(),statistic_ids:[e],period:t,types:["change"],units:{energy:"kWh"}}))?.[e]||[]).map((s)=>({start:typeof s.start==="number"?s.start:Date.parse(s.start),change:Number(s.change)||0}))}async refresh(){if(this.fetching||!this.data?.callWS)return;this.fetching=!0,this.fetchedAt=Date.now();try{let e=Date.now(),t=X(e),[i,n,a]=await Promise.all([this.stats(this.config.statistic,"hour",t-4*fi,e),this.stats(this.config.statistic,"day",Y(t,-70),e),this.config.cost?this.stats(this.config.cost,"day",Y(t,-70),e):Promise.resolve([])]);this.hourly=i,this.daily=n,this.costDaily=a,this.failed="",this.dailyFrom=Y(t,-70);let s=De(this.hourly,this.daily);if(s&&(this.view!=="day"||this.offset>0)){let d=this.shownRange(s.day);if(d.to>Y(t,-4))this.loadWindow(d.from,d.to,!0)}}catch(e){this.failed=e?.message||"Could not read the energy statistics."}finally{this.fetching=!1,this.render()}}shownRange(e){let t=st(this.view,e,this.offset);return{shown:t,from:Y(t.from,-Ne[this.view]),to:t.to}}cached(e,t){return this.windows.get(e,t)}async loadWindow(e,t,i=!1){if(!this.data?.callWS)return;if(await this.windows.load(e,t,i))this.render()}showError(e,t){let i=this.nodes,n=this.windows.errorFor(e,t);if(!n)return!1;return i.card.toggleAttribute("data-none",!0),this.loading(!1),B(i.empty,`error ${e}-${t} ${n}`,()=>{let a=r("button","retry","Try again");return a.type="button",a.addEventListener("click",()=>{E(i.empty,"Reading the meter…"),this.loadWindow(e,t)}),[`Couldn't read the meter: ${n} `,a]}),i.prev.disabled=!1,!0}update(){if(!this.nodes.card)return;E(this.nodes.name,this.config.name||"Electricity");let e=this.config.power?this.data?.states[this.config.power]:void 0,t=e?Number(e.state)*(/^kW$/i.test(e.attributes.unit_of_measurement||"")?1000:1):NaN;if(this.nodes.live.hidden=!Number.isFinite(t),Number.isFinite(t))E(this.nodes.liveValue,t>=1000?`${(t/1000).toFixed(t>=1e4?0:1)} kW now`:`${Math.round(t)} W now`);if(this.data&&Date.now()-this.fetchedAt>zn)this.refresh();else this.render()}tap(e,t){let i=e.target.closest("button"),n=Number(t==="hour"?i?.dataset.t:i?.dataset.day);if(!i||!Number.isFinite(n))return;if(this.selected!==n){this.selected=n,this.render();return}if(t==="hour"){this.selected=void 0,this.render();return}let a=De(this.hourly,this.daily);if(!a)return;let s=0;while(Y(n,s)<a.day)s++;this.view="day",this.offset=s,this.selected=void 0,this.render()}showSelection(e,t){let i=this.nodes;if(i.readout.parentElement!==e)e.prepend(i.readout);let n="";for(let a of Array.from(t.children)){let s=this.selected!==void 0&&Number(a.dataset.t??a.dataset.day)===this.selected;if(a.classList.toggle("selected",s),G(a,"aria-pressed",String(s)),s)n=a.getAttribute("aria-label")||""}E(i.readout,n||(t===i.rangeBars?"Tap a day for details; tap again to see its hours":"Tap an hour for details")),i.readout.classList.toggle("hint",!n)}setView(e){this.view=e,this.offset=0,this.selected=void 0,this.render()}step(e){this.offset=Math.max(0,this.offset-e),this.selected=void 0,this.render()}span(e,t){let i=this.locale(),n=new Date(e).getMonth()===new Date(t).getMonth(),a=new Intl.DateTimeFormat(i,{day:"numeric"}),s=new Intl.DateTimeFormat(i,{day:"numeric",month:"short"});return n?`${a.format(e)}–${s.format(t)}`:`${s.format(e)} – ${s.format(t)}`}renderRange(e,t){let i=this.nodes,n=i.card,a=Ne[this.view],s=e.shown.days[a-1];E(i.when,`${this.offset===0?`Last ${a} days · `:""}${this.span(e.shown.from,s)}`),i.compare.hidden=i.cost.hidden=i.bands.hidden=i.month.hidden=!0;let d=this.cached(e.from,e.to);if(!d){if(this.showError(e.from,e.to))return;this.loadWindow(e.from,e.to),this.loading(!0,this.heldHeight),i.prev.disabled=!1,E(i.empty,"Reading the meter…");return}this.loading(!1);let l=ot(d.hourly,e.shown.days,(v)=>this.band(v));if(i.prev.disabled=!l.daysWithData,n.toggleAttribute("data-none",!l.daysWithData),E(i.empty,l.daysWithData?"":"No readings for this period."),E(i.kwh,t(l.total)),!l.daysWithData)return;let p=this.locale(),c=e.shown.days[a-1],h=ot(d.hourly,st(this.view,Y(c,-a),0).days,(v)=>this.band(v)),o=ui(l,h);if(i.compare.hidden=o===null,o!==null){let v=`the previous ${a} days`;E(i.compare,Math.abs(o)<5?`About the same as ${v}`:`${Math.abs(o)}% ${o<0?"below":"above"} ${v}`),i.compare.dataset.trend=Math.abs(o)<5?"same":o<0?"down":"up"}let u=new Set(e.shown.days),g=d.cost.filter((v)=>u.has(X(v.start))).reduce((v,w)=>v+w.change,0);if(i.cost.hidden=!this.config.cost||!g,!i.cost.hidden)E(i.cost,this.money(g));this.renderBands(l.bands,l.total,t);let f=Math.max(0.0001,...l.days.map((v)=>v.total)),m=new Intl.DateTimeFormat(p,{weekday:"narrow"}),k=new Intl.DateTimeFormat(p,{day:"numeric"}),y=new Intl.DateTimeFormat(p,{weekday:"short",day:"numeric",month:"short"});ee(i.rangeBars,"--n",String(a)),ee(i.rangeLabels,"--n",String(a));for(let v of[i.rangeBars,i.rangeLabels])v.classList.toggle("dense",a>7);if(i.rangeBars.children.length!==a)i.rangeBars.replaceChildren(...l.days.map(()=>{let v=r("button","range-day");v.type="button";let w=r("span","stack");for(let C of["night","day","peak"])w.append(r("span",`seg ${C}`));return v.append(w,r("span","peak-tag")),v}));l.days.forEach((v,w)=>{let C=i.rangeBars.children[w],[L,N]=Array.from(C.children);G(C,"data-day",String(v.day));let D=this.config.bands===!1||!v.total?"":` · night ${t(v.bands.night)} · day ${t(v.bands.day)} · peak ${t(v.bands.peak)}`,A=`${y.format(v.day)} · ${v.hasData?`${t(v.total)} kWh${D}`:"no reading"}`;G(C,"title",A),G(C,"aria-label",A);let T=v.hasData&&v.day===l.peakDay;if(C.classList.toggle("empty-slot",!v.hasData),C.classList.toggle("peak-day",T),L.toggleAttribute("hidden",!v.hasData),N.toggleAttribute("hidden",!T),!v.hasData)return;let S=`${Math.max(3,v.total/f*100)}%`;if(ee(L,"--h",S),["night","day","peak"].forEach((P,R)=>{let M=L.children[R];if(M.toggleAttribute("hidden",!v.bands[P]),v.bands[P])ee(M,"flex-grow",String(v.bands[P]))}),T)E(N,t(v.total)),ee(N,"--h",S)}),ee(i.avg,"--h",`${l.average/f*100}%`),G(i.avg,"title",`Average ${t(l.average)} kWh a day`),G(i.avg,"data-label",`avg ${t(l.average)}`),this.showSelection(i.range,i.rangeBars);let x=l.days.map((v,w)=>a===7?m.format(v.day):(a-1-w)%5===0?k.format(v.day):"");B(i.rangeLabels,JSON.stringify(x),()=>x.map((v)=>r("span","",v)))}renderBands(e,t,i){let n=this.nodes;if(n.bands.hidden=this.config.bands===!1||!t,n.bands.hidden)return;let a=this.view!=="day",s=["night","day","peak"];B(n.bands,a?"with share":"plain",()=>s.map((d)=>{let l=r("span",`band ${d}`);if(l.append(r("span","swatch"),r("span","band-name",d==="night"?"Night":d==="day"?"Day":"Peak"),r("span","band-value")),a)l.append(r("span","band-share"));return l})),s.forEach((d,l)=>{let p=n.bands.children[l];if(E(p.querySelector(".band-value"),i(e[d])),a)E(p.querySelector(".band-share"),`${Math.round(e[d]/t*100)}%`)})}loading(e,t=0){let i=this.nodes.card;i.toggleAttribute("data-loading",e),i.style.minHeight=e?`${Math.max(t,parseFloat(i.style.minHeight)||0)}px`:""}render(){let e=this.nodes;if(!e.card)return;this.heldHeight=e.card.offsetHeight;let t=De(this.hourly,this.daily),i=e.card;if(i.toggleAttribute("data-empty",!t),!t){E(e.when,this.fetching||!this.fetchedAt?"Reading the meter…":""),E(e.empty,this.failed||(this.fetching||!this.fetchedAt?"":"No readings yet. Meters that report through ESB Networks arrive a day or two late, so check back tomorrow."));return}let n=this.locale(),a=(S,P=1)=>S.toLocaleString(n,{minimumFractionDigits:P,maximumFractionDigits:P});for(let S of Array.from(e.views.children))G(S,"aria-pressed",String(S.dataset.view===this.view));e.next.disabled=this.offset===0,i.dataset.view=this.view;let s=this.shownRange(t.day);if(this.view!=="day"){this.renderRange(s,a);return}e.month.hidden=!1;let d=s.shown.days[s.shown.days.length-1],l;if(this.offset===0)l=this.hourly.filter((S)=>X(S.start)===d);else{let S=this.cached(s.from,s.to);if(!S&&this.showError(s.from,s.to))return;if(!S)this.loadWindow(s.from,s.to);l=(S?.hourly??[]).filter((P)=>X(P.start)===d)}let p=this.offset>0||t.complete,c=this.offset>0&&!this.cached(s.from,s.to),h=this.offset>0&&!c&&!l.length;e.prev.disabled=h,i.toggleAttribute("data-none",h),this.loading(c,this.heldHeight),E(e.empty,h?"No readings for this day.":c?"Reading the meter…":"");let o=X(Date.now()),u=d===o?"Today":d===Y(o,-1)?"Yesterday":new Intl.DateTimeFormat(n,{weekday:"long",day:"numeric",month:"short"}).format(d);E(e.when,this.offset>0?u:`${u}${p?"":" so far"} · ${d>=Y(o,-1)?"latest reading":"latest from the meter"}`);let g=l.length?l.reduce((S,P)=>S+P.change,0):this.daily.find((S)=>X(S.start)===d)?.change??0;E(e.kwh,a(g));let f=this.daily.filter((S)=>{let P=X(S.start);return P<d&&P>=d-28*fi&&S.change>0}).map((S)=>S.change),m=Nn(f);if(e.compare.hidden=!p||f.length<5||!m,!e.compare.hidden){let S=Math.round((g/m-1)*100);E(e.compare,Math.abs(S)<5?`About your usual ${a(m)} kWh`:`${Math.abs(S)}% ${S<0?"below":"above"} your usual ${a(m)} kWh`),e.compare.dataset.trend=Math.abs(S)<5?"same":S<0?"down":"up"}let k=this.costDaily.find((S)=>X(S.start)===d)?.change;if(e.cost.hidden=k===void 0||!k,!e.cost.hidden)E(e.cost,this.money(k));let y=Array(24).fill(NaN);for(let S of l){let P=new Date(S.start).getHours();y[P]=(y[P]||0)+S.change}let x=Math.max(0.0001,...y.filter((S)=>!Number.isNaN(S))),v={night:0,day:0,peak:0};if(e.hourBars.children.length!==y.length)e.hourBars.replaceChildren(...y.map(()=>{let S=r("button","hour");return S.type="button",S.append(r("span","bar")),S}));y.forEach((S,P)=>{let R=this.band(P),M=e.hourBars.children[P],F=M.firstElementChild;if(G(M,"data-t",String(new Date(d).setHours(P))),G(F,"class",`bar ${R}${Number.isNaN(S)?" missing":""}`),!Number.isNaN(S))v[R]+=S;ee(F,"--h",`${Number.isNaN(S)?0:Math.max(3,S/x*100)}%`);let b=`${String(P).padStart(2,"0")}:00 · ${Number.isNaN(S)?"no reading":a(S,2)+" kWh"}`;G(M,"title",b),G(M,"aria-label",b)}),G(e.hourBars,"aria-label",`Busiest hour ${String(y.indexOf(x)).padStart(2,"0")}:00`),this.renderBands(v,l.length?g:0,a),this.showSelection(e.hours,e.hourBars);let w=gi(this.daily,d,this.dailyFrom);if(e.month.hidden=!w,!w)return;let{month:C,last:L}=w,N=new Intl.DateTimeFormat(n,{month:"long"}).format(d),D=L?Math.round((C/L-1)*100):0,A=L?Math.abs(D)<3?"same as last month":`${Math.abs(D)}% ${D<0?"less":"more"} than last month`:"",T=`${a(C,0)} kWh`;B(e.month,JSON.stringify([N,T,A]),()=>[r("span","month-name",N),r("span","month-value",T),...A?[r("span","month-compare",A)]:[]])}}function Dn(e){return Math.abs(e.delta)>400&&!e.intended&&!e.touching&&!e.dragging&&e.msSinceInput>150&&e.msSinceTap>150&&e.msSinceTap<=2000&&e.msSinceUpdate<=1500&&e.msSinceScroll>=150&&e.msSinceRestore>1500}var bi=["touchstart","touchmove","wheel","keydown","pointerdown","pointermove"],vi=["touchend","touchcancel","pointerup","pointercancel","click"],Pn=new Set(["touchend","pointerup","click"]),Fn=["hidden","class","style"];class lt{dragging;now;last=new WeakMap;lastInput=-1/0;lastTap=-1/0;lastUpdate=-1/0;lastRestore=-1/0;ownUntil=-1/0;pointers=new Set;fingers=0;on=!1;frame=0;roots=[];observer;attrs=new WeakMap;constructor(e=()=>!1,t=()=>performance.now()){this.dragging=e;this.now=t}start(){if(this.on)return;this.on=!0;let e={capture:!0,passive:!0};document.addEventListener("scroll",this.onScroll,e);for(let i of bi)document.addEventListener(i,this.onInput,e);for(let i of vi)document.addEventListener(i,this.onRelease,e);let t=document.scrollingElement;if(t)this.last.set(t,{top:t.scrollTop,at:-1/0});this.observe()}stop(){if(!this.on)return;this.on=!1;let e={capture:!0};document.removeEventListener("scroll",this.onScroll,e);for(let t of bi)document.removeEventListener(t,this.onInput,e);for(let t of vi)document.removeEventListener(t,this.onRelease,e);if(this.pointers.clear(),this.fingers=0,this.frame)cancelAnimationFrame(this.frame);this.frame=0,this.observer?.disconnect()}watch(e){let t=e.filter((i)=>!!i);if(t.length===this.roots.length&&t.every((i,n)=>i===this.roots[n]))return;if(this.roots=t,this.on)this.observe()}ownScroll(e){this.ownUntil=this.now()+1200,e()}observe(){this.observer??=new MutationObserver((e)=>{if(this.changed(e))this.lastUpdate=this.now()}),this.observer.disconnect();for(let e of this.roots)this.observer.observe(e,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeOldValue:!0,attributeFilter:Fn})}changed(e){let t=!1;for(let i of e){if(i.type!=="attributes"){t=!0;continue}let n=i.attributeName,a=i.target.getAttribute(n),s=this.attrs.get(i.target);if(!s)this.attrs.set(i.target,s=new Map);let d=s.has(n)?s.get(n):i.oldValue;if(s.set(n,a),d!==a)t=!0}return t}onInput=(e)=>{if(this.lastInput=this.now(),e.type==="pointerdown"){let t=e;if(t.isPrimary)this.pointers.clear();this.pointers.add(t.pointerId)}else if(e.type==="touchstart"||e.type==="touchmove")this.fingers=e.touches?.length??1};onRelease=(e)=>{if(this.lastInput=this.now(),Pn.has(e.type))this.lastTap=this.lastInput;if(e.type==="pointerup"||e.type==="pointercancel")this.pointers.delete(e.pointerId);else if(e.type!=="click")this.fingers=e.touches?.length??0};onScroll=(e)=>{let t=e.target===document||e.target===document.documentElement||e.target===document.body?document.scrollingElement:e.target;if(!t||typeof t.scrollTop!=="number")return;let i=this.now(),n=t.scrollTop,a=this.last.get(t);if(this.last.set(t,{top:n,at:i}),!a)return;if(!Dn({delta:n-a.top,msSinceInput:i-this.lastInput,msSinceTap:i-this.lastTap,msSinceUpdate:i-this.lastUpdate,msSinceScroll:i-a.at,msSinceRestore:i-this.lastRestore,intended:i<this.ownUntil,touching:this.pointers.size>0||this.fingers>0,dragging:this.dragging()}))return;this.lastRestore=i,this.frame=requestAnimationFrame(()=>{this.frame=0,t.scrollTop=a.top})}}function In(e){let t=(e.entity+" "+e.name).toLowerCase();return t.includes("homepod")?{file:"homepod-mini.webp",glyph:"mdi:speaker"}:t.includes("sonos")?{file:"sonos-one.webp",glyph:"mdi:speaker"}:/(^|[^a-z])tv([^a-z]|$)/.test(t)?{file:"tv.webp",glyph:"mdi:television"}:{file:"speaker.webp",glyph:"mdi:speaker"}}var yi={tv:"living_room",coffee:"kitchen",dishwasher:"kitchen",vacuum:"studio",tesla:"garage",printer:"studio",network:"hallway",energy:""},xi=["#ff9f0a","#30d158","#bf5af2","#0a84ff","#64d2ff","#ff6482","#5e5ce6","#8e8e93"],ct=[["stone","Stone"],["coffee","Coffee"],["sky","Time of day"]];function On(e){if(e>=21||e<5)return["#0c1030","#3a2a7a","#14407a","#5a2a6e","#07091c"];if(e<8)return["#ffb49a","#c8a6ff","#8fc6ff","#ffd8a8","#e9b8c8"];if(e<17)return["#5fb0ff","#a6ecff","#b7a0ff","#ffd2e2","#8fbff5"];return["#6a45ff","#d04fd8","#ff7d98","#2f6df2","#7b4fe0"]}var Bn=new Set(["hui-card-preview","hui-dialog-edit-card","hui-card-element-editor","hui-card-options","hui-card-edit-mode"]);class ht extends HTMLElement{root=this.attachShadow({mode:"open"});scrollGuard=new lt(()=>!!this.root.querySelector(".dragging"));config={};userConfig={};data;room="home";allRooms=[];areaRooms=[];prefs=Le("flatwhite-home");nodes={};lightTiles=[];navs=[];coffee;tesla;vacuumCard;printerCard;networkCard;energyCard;tvCard;dishCard;selectedMedia="";mediaSelect;pending=new Set;mediaNodes={};glanceNodes=[];swatches=[];lighting;weatherCard;roomRows=[];speakerButtons=[];actSig="";armedAll=0;shownRoom="";pillFrom;litBefore=new Map;clock;revision="";session;restoreChecked=!1;inPreview=!1;inEditMode=!1;foundPlacement={};static getStubConfig(){return{}}setConfig(e){ft(e.photos),this.userConfig={...e},this.config=this.resolve(this.live()),this.selectedMedia=this.config.media?.[0]?.entity||"",this.revision="",this.build(),this.update()}set preview(e){if(this.inPreview===!!e)return;this.inPreview=!!e,this.build(),this.update()}get preview(){return this.inPreview}set editMode(e){if(this.inEditMode===!!e)return;this.inEditMode=!!e,this.build(),this.update()}get editMode(){return this.inEditMode}inEditor(){if(this.inPreview||this.inEditMode||this.hasAttribute("preview"))return!0;let e=this;while(e){if(e instanceof Element&&(Bn.has(e.localName)||e.editMode===!0||e.lovelace?.editMode))return!0;e=e.parentNode instanceof ShadowRoot?e.parentNode.host:e.parentNode}return!1}set hass(e){if(this.data=e,this.restoreSession(),this.userConfig.discover!==!1&&!this.userConfig.energy)di(e,()=>{this.config=this.resolve(this.live()),this.build(),this.update()});this.config=this.resolve(this.live()),this.build(),this.update()}resolve(e=this.userConfig){let t=this.merge(e),i=Lt(t.rooms||[],t.customise);this.allRooms=i.all,this.areaRooms=t.rooms||[];let n={...t,rooms:i.visible};if(!this.session){if(t.lights)n.lights=Ye(t.lights,t.customise);if(t.media)n.media=Ye(t.media,t.customise)}return n}live(){return this.session?this.session.preview(this.userConfig):this.userConfig}restoreSession(){if(!this.isConnected||this.restoreChecked||this.session||!this.data?.user?.is_admin||this.inEditor())return;this.restoreChecked=!0;let e=Ft(ze(),Re(location.pathname));if(!e.length)return;let t=new He;for(let i of e)t.add(i);this.session=t,this.room="home"}get customising(){return!!this.session}enterCustomise(){if(this.session||!this.data?.user?.is_admin||this.inEditor())return;this.session=new He,this.room="home",this.rerender(),this.root.querySelector(".customise-action.primary")?.focus()}async leaveCustomise(e){let t=this.session;if(!t||t.saving)return;if(!e||!t.edits.length||!this.data){this.leave();return}t.saving=!0,t.error=void 0,t.fallback=void 0,this.rerender();let i=await Ot(this.data,t.edits,{card:this.userConfig});if(t.saving=!1,this.session!==t)return;if(i.ok){this.userConfig=t.preview(this.userConfig),this.leave();return}if(i.reason==="error")t.error=i.message||"unknown error";else t.fallback=i;this.rerender()}leave(){this.session=void 0,It(ze(),Re(location.pathname)),this.rerender(),this.root.querySelector(".customise-button")?.focus()}rerender(){this.config=this.resolve(this.live()),this.revision="",this.build(),this.update()}merge(e=this.userConfig){if(this.foundPlacement={},e.discover===!1||!this.data)return{...e};let t=li(this.data,e.exclude),i={...e};for(let[n,a]of Object.entries(t))if(a!==void 0&&i[n]===void 0)i[n]=a;if(t.placement){let n=new Set((i.rooms||[]).map((a)=>a.id));this.foundPlacement=Object.fromEntries(Object.entries(t.placement).filter(([,a])=>n.has(a))),i.placement={...this.foundPlacement,...e.placement}}return i}connectedCallback(){if(this.scrollGuard.start(),!this.session&&this.data){if(this.restoreSession(),this.session)this.config=this.resolve(this.live())}if(this.build(),this.update(),!this.clock)this.clock=setInterval(()=>{this.update(),this.lighting?.rest()},15000)}disconnectedCallback(){if(this.scrollGuard.stop(),this.clock)clearInterval(this.clock);this.clock=void 0,this.lighting?.destroy(),this.lighting=void 0}getCardSize(){return 16}getGridOptions(){return{columns:36,rows:14}}dark(){return this.prefs.appearance==="dark"||this.prefs.appearance!=="light"&&(this.data?.themes?.darkMode??matchMedia("(prefers-color-scheme:dark)").matches)}pillState;springPill(e,t,i,n){let a=this.pillState,s=(f,m,k=1)=>{e.style.left=f+"px",e.style.width=Math.max(8,m-f)+"px",e.style.transform=k===1?"":`scaleY(${k})`};if(a?.raf)cancelAnimationFrame(a.raf);if(!a||n||Math.abs(a.l-t)<0.5&&Math.abs(a.r-i)<0.5&&!a.vl&&!a.vr){this.pillState={l:t,r:i,vl:0,vr:0},s(t,i);return}s(a.l,a.r);let d=(f,m)=>({k:(2*Math.PI/f)**2,c:4*Math.PI*m/f}),l=d(0.3,0.8),p=d(0.46,0.9),c=t>a.l,h=c?p:l,o=c?l:p,u=performance.now(),g=(f)=>{let m=Math.min(0.25,(f-u)/1000);u=f;while(m>0){let y=Math.min(0.004166666666666667,m);m-=y,a.vl+=(-h.k*(a.l-t)-h.c*a.vl)*y,a.l+=a.vl*y,a.vr+=(-o.k*(a.r-i)-o.c*a.vr)*y,a.r+=a.vr*y}let k=Math.abs(a.vl+a.vr)/2;if(Math.abs(a.l-t)<0.3&&Math.abs(a.r-i)<0.3&&Math.abs(a.vl)<6&&Math.abs(a.vr)<6){a.l=t,a.r=i,a.vl=a.vr=0,a.raf=void 0,s(t,i);return}s(a.l,a.r,1-Math.min(0.12,k/8000)),a.raf=requestAnimationFrame(g)};a.raf=requestAnimationFrame(g)}lenses=[];build(){if(!this.data)return;if(this.room!=="home"&&!(this.config.rooms||[]).some((M)=>M.id===this.room))this.room="home";let e=JSON.stringify(this.config)+this.room+(this.inEditor()?"|editor":"");if(this.revision===e)return;this.revision=e;{let M=this.root.querySelector(".dock-pill");if(M)this.pillFrom={left:M.offsetLeft,width:M.offsetWidth}}this.lighting?.destroy();for(let M of this.lenses)M();this.lenses=[],this.root.replaceChildren(),this.nodes={},this.lightTiles=[],this.navs=[],this.mediaNodes={},this.glanceNodes=[],this.swatches=[];let t=r("style");t.textContent=ii+V,this.root.append(t);let i=r("div","home");this.nodes.page=i,this.root.append(i),i.addEventListener("touchstart",()=>{},{passive:!0}),i.addEventListener("input",(M)=>fe(M.composedPath()[0]));let n=r("div","backdrop"),a=r("div","bd-sky-layer");this.nodes.sky=a;let s=r("div","backdrop-view");s.append(a,r("div","bd-stone-layer"),r("div","bd-coffee-layer"),r("div","scrim")),n.append(s),i.append(n);let d=r("aside","rail");d.setAttribute("aria-label","Appearance");let l=W("Change appearance","mdi:theme-light-dark",()=>{let M=this.prefs.appearance==="dark"?"light":this.dark()?"light":"dark",F=()=>{this.prefs.appearance=M,me("flatwhite-home",this.prefs),this.update()},b=document;if(b.startViewTransition&&!matchMedia("(prefers-reduced-motion: reduce)").matches)b.startViewTransition(F);else F()},"theme-button");this.nodes.theme=l,d.append(l,r("span","rail-divider"));for(let[M,F]of ct){let b=r("button",`swatch swatch-${M}`);b.type="button",b.title=F,b.setAttribute("aria-label",`Backdrop: ${F}`),b.addEventListener("click",()=>{this.prefs.backdrop=M,me("flatwhite-home",this.prefs),this.update()}),this.swatches.push({id:M,button:b}),d.append(b)}if(this.data.user?.is_admin&&!this.session&&!this.inEditor())d.append(r("span","rail-divider"),W("Customise","mdi:pencil",()=>this.enterCustomise(),"theme-button customise-button"));i.append(d);let p=r("main");i.append(p);let c=r("header","page-header"),h=r("div");this.nodes.date=r("div","date"),this.nodes.greeting=r("h1"),this.nodes.summary=r("div","summary"),h.append(this.nodes.date,this.nodes.greeting,this.nodes.summary);let o=r("div","header-right");this.nodes.clock=r("div","clock"),this.nodes.clock.setAttribute("aria-hidden","true"),this.nodes.weather=r("button","weather-compact"),this.nodes.weather.setAttribute("aria-label","Open weather"),this.nodes.weather.addEventListener("click",()=>J(this,this.config.weather||"")),o.append(this.nodes.clock,this.nodes.weather),c.append(h,o),p.append(c),this.nodes.connection=r("span"),this.nodes.activities=r("section","activities"),this.nodes.activities.setAttribute("aria-label","Happening now"),this.actSig="",p.append(this.nodes.activities);let u=r("div","bento");p.append(u);let g=this.room==="home",f=g?At(this.config.customise):new Set,m=this.session?new Set:f,k=new Set(this.config.customise?.hidden_entities||[]),y=Ge(this.config.customise),x=g&&(!!this.session||!Tt(this.config.customise));if(x)u.dataset.ordered="";let v=(M,F)=>{if(g){if(M.dataset.card=F,x)M.style.order=String(y[F]);if(f.has(F))M.dataset.overviewHidden=""}return M};if(this.weatherCard=void 0,g&&!m.has("weather")&&this.config.weather?.startsWith("weather.")){if(this.weatherCard=new Se,this.weatherCard.setConfig({entity:this.config.weather}),this.data)this.weatherCard.hass=this.data;u.append(v(this.weatherCard,"weather"))}if(this.nodes.weather.hidden=!!this.weatherCard||m.has("weather"),this.roomRows=[],g&&!m.has("rooms")&&(this.config.rooms||[]).length)u.append(v(this.buildRooms(),"rooms"));let w=!m.has("coffee")&&!!this.config.coffee?.entity&&(g||this.room===this.place("coffee")),C=!m.has("media")&&(this.config.media||[]).some((M)=>g||M.room===this.room);if(w){if(this.coffee=new ve,this.coffee.setConfig({...this.config.coffee,style:"glass"}),this.data)this.coffee.hass=this.data;u.append(v(this.coffee,"coffee"))}else this.coffee=void 0;if(C)this.selectedMedia=(this.config.media||[]).find((M)=>M.entity===this.selectedMedia&&(g||M.room===this.room))?.entity||(this.config.media||[]).find((M)=>g||M.room===this.room)?.entity||"",u.append(v(this.buildMedia(),"media"));let L=(this.config.lights||[]).filter((M)=>g||M.room===this.room);if(L.length&&!m.has("lights")){let M=v(r("section","lights-section"),"lights"),F=r("div","section-heading");F.append(r("h2","",g?"Lights":"Room lights")),this.nodes.lightCount=r("span"),F.append(this.nodes.lightCount),M.append(F);let b=r("div","lights-grid");{let _=Math.ceil(L.length/6);b.style.setProperty("--cols",String(Math.ceil(L.length/_)))}for(let _ of L){let H=r("article","light-tile");H.dataset.entity=_.entity,H.dataset.name=_.name,H.classList.toggle("left-out",k.has(_.entity));let I=r("div","tile-top"),K=W(`Turn ${_.name} on`,_.icon||"mdi:lightbulb-outline",()=>void this.toggleLight(_),"power-toggle"),Q=r("div","device-state");I.append(K,Q);let ue=r("button","device-name",_.name);ue.addEventListener("click",()=>J(this,_.entity));let le=_.door?r("span","door-chip"):void 0;if(H.append(I,ue),le)H.append(le);let q,te;if(_.entity.startsWith("light.")){let ut=r("div","brightness");q=r("input"),q.type="range",q.min="1",q.max="100",q.step="1",q.setAttribute("aria-label",`${_.name} brightness`),q.addEventListener("input",()=>{if(Q.textContent=q.value+"%",te)te.textContent=q.value+"%";this.dim(_.entity,Number(q.value))}),q.addEventListener("change",()=>this.dim(_.entity,Number(q.value),!0)),te=r("span","level"),ut.append(q,te),H.append(ut)}else H.append(r("div","plug-caption","Smart plug"));b.append(H),this.lightTiles.push({element:H,config:_,state:Q,toggle:K,range:q,level:te,door:le})}M.append(b),u.append(M)}this.tesla=void 0,this.vacuumCard=void 0,this.printerCard=void 0,this.networkCard=void 0,this.tvCard=void 0,this.dishCard=void 0;let N=this.tvEntity();if(!m.has("tv")&&(g||this.room===this.place("tv"))&&N){if(this.tvCard=new we,this.tvCard.setConfig({entity:N,name:"TV",daily:this.config.daily,screen:this.config.tv_screen}),this.data)this.tvCard.hass=this.data;u.append(v(this.tvCard,"tv"))}let D=this.dishPrefix();if(!m.has("dishwasher")&&(g||this.room===this.place("dishwasher"))&&D){if(this.dishCard=new ke,this.dishCard.setConfig({prefix:D,name:"Dishwasher"}),this.data)this.dishCard.hass=this.data;u.append(v(this.dishCard,"dishwasher"))}if(!m.has("tesla")&&(g||this.room===this.place("tesla"))&&this.config.tesla?.prefix){if(this.tesla=new ye,this.tesla.setConfig(this.config.tesla),this.data)this.tesla.hass=this.data;u.append(v(this.tesla,"tesla"))}if(!m.has("vacuum")&&(g||this.room===this.place("vacuum"))&&this.config.vacuum?.startsWith("vacuum.")){if(this.vacuumCard=new xe,this.vacuumCard.setConfig({entity:this.config.vacuum,name:"Robot vacuum"}),this.data)this.vacuumCard.hass=this.data;u.append(v(this.vacuumCard,"vacuum"))}{let M=this.config.printer?.prefix;if(!m.has("printer")&&(g||this.room===this.place("printer"))&&M){if(this.printerCard=new _e,this.printerCard.setConfig({prefix:M,name:this.config.printer?.name}),this.data)this.printerCard.hass=this.data;u.append(v(this.printerCard,"printer"))}if(!m.has("network")&&this.config.network&&(g||this.room===this.place("network"))){if(this.networkCard=new Ee,this.networkCard.setConfig(this.config.network),this.data)this.networkCard.hass=this.data;u.append(v(this.networkCard,"network"))}if(this.energyCard=void 0,!m.has("energy")&&this.config.energy?.statistic&&(g||this.room===this.place("energy"))){if(this.energyCard=new Me,this.energyCard.setConfig(this.config.energy),this.data)this.energyCard.hass=this.data;u.append(v(this.energyCard,"energy"))}}let A=r("section","glances");if(!m.has("dishwasher")&&(g||this.room===this.place("dishwasher"))&&this.config.dishwasher&&!this.dishPrefix())this.glance(A,"Dishwasher","mdi:dishwasher",this.config.dishwasher,"dishwasher");if(!m.has("vacuum")&&(g||this.room===this.place("vacuum"))&&this.config.vacuum&&!this.config.vacuum.startsWith("vacuum."))this.glance(A,"Robot vacuum","mdi:robot-vacuum",this.config.vacuum,"vacuum");if(!m.has("tesla")&&(g||this.room===this.place("tesla"))&&this.config.car_battery&&!this.config.tesla?.prefix)this.glance(A,"Tesla","mdi:car-electric-outline",this.config.car_battery,"car");if(A.childElementCount){if(x)A.style.order=String(ae.length);u.append(A)}if(!u.childElementCount){let M=r("div","empty-room");M.append(z("mdi:home-outline"),r("h2","","Nothing to control here yet"),r("p","","Devices assigned to this room will appear as we add them.")),u.append(M)}u.classList.toggle("room-page",!g);let T=r("div","service-error");T.hidden=!0,T.setAttribute("role","alert"),this.nodes.error=T,p.append(T);let S=r("nav","dock");S.setAttribute("aria-label","Rooms");let P=[{id:"home",name:"Overview",icon:""},...this.config.rooms||[]];for(let M of this.session?[]:P){let F=r("button","nav-item");F.type="button",F.append(r("span","nav-name",M.name));let b=r("span","room-count");b.setAttribute("aria-label","lights on"),F.append(b),F.classList.toggle("active",this.room===M.id),F.setAttribute("aria-current",this.room===M.id?"page":"false"),F.addEventListener("click",()=>{this.room=M.id,this.build(),this.update(),this.navs.find((_)=>_.id===M.id)?.button.focus()}),this.navs.push({button:F,id:M.id,count:b}),S.append(F)}let R=r("span","dock-pill");if(R.setAttribute("aria-hidden","true"),S.prepend(R),p.append(S),this.finishBuild(i,u,S,R),this.session){let M=this.session;Bt(i,p,{session:M,cancel:()=>void this.leaveCustomise(!1),done:()=>void this.leaveCustomise(!0),dismissFallback:()=>{M.fallback=void 0,this.rerender()},rooms:this.allRooms,areaRooms:this.areaRooms,hiddenRooms:this.config.customise?.rooms?.hidden||[],overviewOrder:[...ae].sort((F,b)=>y[F]-y[b]),overviewHidden:[...f],hiddenEntities:this.config.customise?.hidden_entities||[],placement:(F)=>Wt(this.live().placement?.[F],this.foundPlacement?.[F]??yi[F],this.allRooms.map((b)=>b.id)),hass:this.data,edit:(F,b)=>{let _=this.root.querySelector(".dock")?.scrollLeft??0;for(let I of F)M.add(I);Pt(ze(),Re(location.pathname),M.edits),this.rerender();let H=this.root.querySelector(".dock");if(H)H.scrollLeft=_;if(b)this.root.querySelector(b)?.focus()}})}}finishBuild(e,t,i,n){let a=[...e.querySelectorAll(".rail,.dock,.weather-compact,.light-tile,.glance,.media-card,.rooms-card"),...t.querySelectorAll(":scope>flatwhite-weather-card,:scope>flatwhite-coffee-card,:scope>flatwhite-tv-card,:scope>flatwhite-dishwasher-card,:scope>flatwhite-tesla-card,:scope>flatwhite-vacuum-card,:scope>flatwhite-printer-card,:scope>flatwhite-network-card,:scope>flatwhite-energy-card")];for(let p of a)if(!p.matches(".rail,.dock"))p.classList.add("tiltable");e.addEventListener("pointerdown",(p)=>{let c=p.composedPath().find((o)=>o instanceof HTMLElement&&o.classList?.contains("tiltable"));if(!c)return;c.classList.add("pressed");let h=()=>{c.classList.remove("pressed"),removeEventListener("pointerup",h),removeEventListener("pointercancel",h)};addEventListener("pointerup",h),addEventListener("pointercancel",h)}),this.lighting=new rt(e),this.lighting.setPanels(a);let s=matchMedia("(prefers-reduced-motion: reduce)").matches,d=this.pillFrom,l=this.shownRoom!==this.room;this.shownRoom=this.room,requestAnimationFrame(()=>{let p=i.querySelector(".nav-item.active");if(p){let h=()=>{p.scrollIntoView({block:"nearest",inline:"center"}),this.springPill(n,p.offsetLeft,p.offsetLeft+p.offsetWidth,s)};if(p.offsetWidth)h();else{let o=new ResizeObserver(()=>{if(p.offsetWidth&&p.isConnected)o.disconnect(),h()});o.observe(p)}}let c=e.querySelector(".rail");if(this.lenses.push(tt(i,this.root,{bezel:11,scale:44,blur:22})),c)this.lenses.push(tt(c,this.root,{bezel:12,scale:44,blur:18}));if(l&&!s)[...e.querySelector(".page-header").children,...t.children].forEach((o,u)=>o.animate([{opacity:0,transform:"translate3d(0,22px,0) scale(.965)",filter:"blur(10px)"},{opacity:1,transform:"none",filter:"blur(0)"}],{duration:760,delay:Math.min(u,9)*55,easing:"cubic-bezier(.16,1,.3,1)",fill:"backwards"}))})}activities(){let e=[],t=(c)=>c?this.entity(c)?.state:void 0,i=(this.config.lights||[]).filter((c)=>t(c.entity)==="on");if(i.length){let c=Date.now()-this.armedAll<4000;e.push({key:"lights",tone:"amber",icon:"mdi:lightbulb-on",title:`${i.length} ${i.length===1?"light":"lights"} on`,detail:c?"Tap again to turn all off":i.map((h)=>h.name).slice(0,2).join(", ")+(i.length>2?` +${i.length-2}`:""),control:{glyph:c?"mdi:check":"mdi:power",label:c?"Confirm: turn all lights off":"Turn all lights off",run:()=>{if(Date.now()-this.armedAll>4000){this.armedAll=Date.now(),this.actSig="",this.update(),setTimeout(()=>{this.actSig="",this.update()},4100);return}this.armedAll=0;for(let h of i)this.run(h.entity,()=>this.data.callService(h.entity.split(".")[0],"turn_off",{entity_id:h.entity}))}}})}for(let c of this.config.media||[]){let h=this.entity(c.entity);if(h?.state!=="playing"||/tv/i.test(c.entity))continue;e.push({key:"media-"+c.entity,tone:"media",image:h.attributes.entity_picture,icon:"mdi:music",title:h.attributes.media_title||"Playing",detail:[h.attributes.media_artist,c.name].filter(Boolean).join(" · "),target:".media-card",control:{glyph:"mdi:pause",label:`Pause ${c.name}`,run:()=>void this.run(c.entity,()=>this.data.callService("media_player","media_pause",{entity_id:c.entity}))}});break}let n=this.tvEntity(),a=this.entity(n);if(a&&!["off","unavailable","unknown","standby"].includes(a.state))e.push({key:"tv",tone:"indigo",icon:"mdi:television",title:"TV on",detail:a.attributes.media_title||a.attributes.source||"",target:"flatwhite-tv-card"});let s=this.dishPrefix();if(s){let c=t(`sensor.${s}_operation_state`),h=new Date(t(`sensor.${s}_program_finish_time`)||""),o=Number(t(`sensor.${s}_program_progress`));if(c==="run"||c==="pause"||c==="delayedstart"){let u=Number.isNaN(h.getTime())?NaN:Math.max(0,Math.round((h.getTime()-Date.now())/60000));e.push({key:"dish",tone:"blue",icon:"mdi:dishwasher",title:c==="pause"?"Dishwasher paused":c==="delayedstart"?"Dishwasher starts later":Number.isNaN(u)?"Dishwasher running":`${u>=60?`${Math.floor(u/60)}h ${u%60}m`:`${u} min`} left`,detail:["Dishwasher",Number.isFinite(o)?`${Math.round(o)}%`:""].filter(Boolean).join(" · "),target:"flatwhite-dishwasher-card"})}else if(c==="finished")e.push({key:"dish",tone:"blue",icon:"mdi:dishwasher",title:"Dishwasher finished",detail:"Ready to unload",target:"flatwhite-dishwasher-card"})}for(let c of this.config.lights||[])if(c.door&&t(c.door)==="on"){let h=(this.config.rooms||[]).find((o)=>o.id===c.room)?.name||c.name;e.push({key:`door-${c.door}`,tone:"amber",icon:"mdi:door-open",title:`${h} door open`,detail:c.name,target:".light-tile"})}{let c=this.config.printer?.prefix,h=c?t(`sensor.${c}_print_status`):void 0;if(c&&(h==="running"||h==="pause"||h==="prepare")){let o=Number(t(`sensor.${c}_print_progress`)),u=Number(t(`sensor.${c}_remaining_time`)),g=Number.isFinite(u)?Math.round(u*60):NaN;e.push({key:"print",tone:"teal",icon:"mdi:printer-3d-nozzle",title:h==="pause"?"Print paused":h==="prepare"?"Print starting":Number.isFinite(g)&&g>0?`${g>=60?`${Math.floor(g/60)}h ${g%60}m`:`${g} min`} left`:"Printing",detail:["3D printer",Number.isFinite(o)?`${Math.round(o)}%`:""].filter(Boolean).join(" · "),target:"flatwhite-printer-card"})}}let d=this.entity(this.config.vacuum);if(d&&["cleaning","returning","paused","error"].includes(d.state)){let c=this.config.vacuum.split(".")[1],h=t(`sensor.${c}_current_room`);e.push({key:"vac",tone:d.state==="error"?"red":"teal",icon:"mdi:robot-vacuum",title:d.state==="cleaning"?"Vacuum cleaning":d.state==="returning"?"Vacuum heading home":d.state==="paused"?"Vacuum paused":"Vacuum needs help",detail:de(h)?h:"Robot vacuum",target:"flatwhite-vacuum-card"})}if(this.entity(this.config.coffee?.entity)?.state==="on")e.push({key:"coffee",tone:"crema",icon:"mdi:coffee",title:"Linea Micra on",detail:"Coffee machine",target:"flatwhite-coffee-card"});let p=this.config.tesla?.prefix;if(p){let c=(t(`sensor.${p}_charging`)||"").toLowerCase(),h=Number(t(`sensor.${p}_battery_level`));if(c==="charging"||c==="starting")e.push({key:"tesla",tone:"green",icon:"mdi:ev-station",title:`Charging${Number.isFinite(h)?` · ${Math.round(h)}%`:""}`,detail:this.config.tesla?.name||"Tesla",target:"flatwhite-tesla-card"});else if(Number.isFinite(h)&&h<=20)e.push({key:"tesla",tone:"red",icon:"mdi:battery-alert-variant-outline",title:`Battery ${Math.round(h)}%`,detail:this.config.tesla?.name||"Tesla",target:"flatwhite-tesla-card"})}return e}renderActivities(){let e=this.nodes.activities;if(!e)return;let t=this.room==="home"?this.activities():[],i=JSON.stringify(t.map((a)=>[a.key,a.title,a.detail,a.image,a.control?.glyph]));if(i===this.actSig)return;this.actSig=i;let n=new Set([...e.children].map((a)=>a.dataset.key));e.replaceChildren(...t.map((a)=>{let s=r("div",`activity tone-${a.tone}`);s.dataset.key=a.key;let d=r("button","activity-main");d.type="button";let l=r("span","activity-icon");if(a.image){let c=r("img");c.alt="",c.src=a.image,l.append(c),l.classList.add("art")}else l.append(z(a.icon||"mdi:circle"));let p=r("span","activity-text");if(p.append(r("span","activity-title",a.title),r("span","activity-detail",a.detail)),d.append(l,p),d.addEventListener("click",()=>{if(a.target)this.scrollGuard.ownScroll(()=>this.root.querySelector(a.target)?.scrollIntoView({behavior:"smooth",block:"center"}))}),s.append(d),a.control){let c=W(a.control.label,a.control.glyph,a.control.run,"activity-control");s.append(c)}if(!n.has(a.key)&&n.size+t.length>0&&!matchMedia("(prefers-reduced-motion: reduce)").matches)s.animate([{opacity:0,transform:"scale(.82)",filter:"blur(6px)"},{opacity:1,transform:"none",filter:"blur(0)"}],{duration:520,easing:"cubic-bezier(.3,1.35,.5,1)"});return s})),e.hidden=!t.length}buildRooms(){let e=r("article","rooms-card"),t=r("div","rooms-head");t.append(r("h2","","Rooms")),this.nodes.roomsSummary=r("span","rooms-summary"),t.append(this.nodes.roomsSummary),e.append(t);let i=r("div","rooms-list");return(this.config.rooms||[]).forEach((n,a)=>{let s=r("div","room-row");s.style.setProperty("--room",xi[a%xi.length]);let d=r("button","room-open");d.type="button",d.setAttribute("aria-label",`Open ${n.name}`);let l=r("span","room-icon");l.append(z(n.icon));let p=r("span","room-text"),c=r("span","room-detail");p.append(r("span","room-name",n.name),c),d.append(l,p),d.addEventListener("click",()=>{this.room=n.id,this.build(),this.update(),this.scrollGuard.ownScroll(()=>window.scrollTo({top:0,behavior:"smooth"}))});let h=r("span","room-lights"),o=W(`Switch ${n.name} lights`,"mdi:lightbulb-group-outline",()=>void this.toggleRoom(n.id),"room-toggle");s.append(d,h,o),i.append(s),this.roomRows.push({id:n.id,row:s,detail:c,count:h,toggle:o})}),e.append(i),e}roomActivity(e){let t=[],i=(n)=>n?this.entity(n)?.state:void 0;for(let n of this.config.media||[]){if(n.room!==e)continue;let a=i(n.entity);if(a==="playing")t.push(`${n.name.replace(/^Living room /,"")} playing`);else if(/tv/i.test(n.entity)&&a&&!["off","unavailable","unknown","standby"].includes(a))t.push("TV on")}for(let n of this.config.lights||[])if(n.room===e&&n.door&&i(n.door)==="on")t.push("Door open");if(e===this.place("coffee")||e===this.place("dishwasher")){if(e===this.place("coffee")&&i(this.config.coffee?.entity)==="on")t.push("Coffee on");let n=e===this.place("dishwasher")?this.dishPrefix():void 0,a=n?i(`sensor.${n}_operation_state`):void 0;if(a==="run")t.push("Dishwasher running");else if(a==="finished")t.push("Dishwasher finished")}{let n=this.config.printer?.prefix;if(n&&e===this.place("printer")){let a=i(`sensor.${n}_print_status`),s=Number(i(`sensor.${n}_print_progress`));if(a==="running")t.push(Number.isFinite(s)?`Printing ${Math.round(s)}%`:"Printing");else if(a==="pause")t.push("Print paused")}}if(e===this.place("vacuum")){let n=i(this.config.vacuum);if(n&&["cleaning","returning","paused","error"].includes(n))t.push(n==="cleaning"?"Vacuum cleaning":n==="returning"?"Vacuum heading home":n==="paused"?"Vacuum paused":"Vacuum needs help")}if(e===this.place("tesla")&&this.config.tesla?.prefix){let n=(i(`sensor.${this.config.tesla.prefix}_charging`)||"").toLowerCase();if(n==="charging"||n==="starting")t.push(`${this.config.tesla.name||"Car"} charging`)}return t}async toggleRoom(e){let t=(this.config.lights||[]).filter((a)=>a.room===e&&de(this.entity(a.entity)?.state));if(!t.length||!O(this.data))return;let i=t.some((a)=>this.entity(a.entity)?.state==="on"),n=t.filter((a)=>this.entity(a.entity)?.state==="on"===i);this.nodes.error.hidden=!0;for(let a of n)this.intend(a.entity,i?"off":"on");this.update(),await Promise.all(n.map((a)=>this.send(a.entity,i?"turn_off":"turn_on")))}renderRooms(){if(!this.roomRows.length)return;let e=0;for(let t of this.roomRows){let i=(this.config.lights||[]).filter((d)=>d.room===t.id),n=i.filter((d)=>this.entity(d.entity)?.state==="on"),a=this.roomActivity(t.id);if(n.length||a.length)e++;t.row.classList.toggle("lit",n.length>0),t.row.classList.toggle("busy",a.length>0),E(t.count,n.length?String(n.length):""),t.count.setAttribute("aria-label",`${n.length} of ${i.length} lights on`),t.count.hidden=!n.length;let s=[...a];if(n.length)s.unshift(n.length===i.length&&i.length>1?"All lights on":`${n.length} ${n.length===1?"light":"lights"} on`);E(t.detail,s.join(" · ")||(i.length?`${i.length} ${i.length===1?"light":"lights"}, all off`:"Quiet")),t.toggle.hidden=!i.length,t.toggle.classList.toggle("on",n.length>0),t.toggle.setAttribute("aria-pressed",String(n.length>0)),t.toggle.setAttribute("aria-label",n.length?`Turn off ${i.length===1?"the light":"all lights"} in ${t.id.replace(/_/g," ")}`:`Turn on ${i.length===1?"the light":"all lights"} in ${t.id.replace(/_/g," ")}`),t.toggle.title=t.toggle.getAttribute("aria-label"),t.toggle.disabled=!O(this.data)}if(this.nodes.roomsSummary)E(this.nodes.roomsSummary,e?`${e} active`:"All quiet")}buildMedia(){let e=r("article","media-card"),t=r("div","media-head");t.append(r("h2","","Listening")),e.append(t);let i=r("div","speakers");i.setAttribute("role","radiogroup"),i.setAttribute("aria-label","Speaker"),this.speakerButtons=[];for(let g of this.config.media||[]){if(this.room!=="home"&&g.room!==this.room)continue;let f=r("button","speaker");f.type="button",f.dataset.entity=g.entity,f.dataset.name=g.name,f.classList.toggle("left-out",!!this.config.customise?.hidden_entities?.includes(g.entity)),f.setAttribute("role","radio");let m=r("img","speaker-photo");m.alt="";let k=In(g),y=r("span","speaker-glyph");y.append(z(k.glyph)),Z(m,U(k.file),y),f.append(m,y,r("span","speaker-name",g.name.replace(/^Living room /,""))),f.addEventListener("click",()=>{this.selectedMedia=g.entity,this.update()}),this.speakerButtons.push({entity:g.entity,button:f}),i.append(f)}i.hidden=this.speakerButtons.length<(this.session?1:2),e.append(i);let n=r("div","media-display"),a=r("div","album"),s=r("img");s.alt="Current album artwork",s.hidden=!0;let d=r("span","album-fallback");d.append(z("mdi:music")),a.append(s,d);let l=r("div","track");this.mediaNodes.title=r("div","track-title"),this.mediaNodes.artist=r("div","track-artist"),l.append(this.mediaNodes.title,this.mediaNodes.artist),n.append(a,l),e.append(n),this.mediaNodes.art=s,this.mediaNodes.fallback=d;let p=r("div","transport");this.mediaNodes.previous=W("Previous track","mdi:skip-previous",()=>void this.media("media_previous_track")),this.mediaNodes.play=W("Play / pause","mdi:play",()=>void this.media("media_play_pause"),"play-button"),this.mediaNodes.next=W("Next track","mdi:skip-next",()=>void this.media("media_next_track")),p.append(this.mediaNodes.previous,this.mediaNodes.play,this.mediaNodes.next),e.append(p);let c=r("div","volume");c.append(z("mdi:volume-low"));let h=r("input");h.type="range",h.min="0",h.max="100",h.step="1",h.setAttribute("aria-label","Speaker volume");let o=be((g)=>void this.data?.callService("media_player","volume_set",{entity_id:this.selectedMedia,volume_level:g/100}).catch(()=>{}));h.addEventListener("input",()=>{this.mediaNodes.volumeText.textContent=h.value+"%",o(Number(h.value))}),h.addEventListener("change",()=>o(Number(h.value),!0)),this.mediaNodes.volume=h,this.mediaNodes.volumeText=r("span","volume-value"),c.append(h,this.mediaNodes.volumeText),e.append(c);let u=r("button","open-player","Open player");return u.addEventListener("click",()=>J(this,this.selectedMedia)),e.append(u),e}glance(e,t,i,n,a){let s=r("button","glance");s.type="button",s.addEventListener("click",()=>J(this,n));let d=r("span","glance-icon");d.append(z(i));let l=r("div"),p=r("div","glance-state");l.append(r("span","glance-name",t),p);let c=r("span","glance-detail");s.append(d,l,c),e.append(s),this.glanceNodes.push({id:n,state:p,detail:c,kind:a})}optimistic=new Map;entity(e){let t=e?this.data?.states[e]:void 0,i=e?this.optimistic.get(e):void 0;if(!i||!t)return t;let n=i.brightness;if(t.state===i.state&&(n===void 0||i.state!=="on"||Math.abs(Number(t.attributes.brightness||0)-n)<=3)||Date.now()>i.until)return this.optimistic.delete(e),t;return{...t,state:i.state,attributes:{...t.attributes,...n!==void 0?{brightness:n}:{}}}}intend(e,t,i){this.optimistic.set(e,{state:t,brightness:i,until:Date.now()+4000})}async send(e,t,i={}){try{await this.data.callService(e.split(".")[0],t,{entity_id:e,...i})}catch{this.optimistic.delete(e),this.nodes.error.textContent="That light did not respond. Please try again.",this.nodes.error.hidden=!1,this.update()}}dimmers=new Map;dim(e,t,i=!1){let n=this.entity(e)?.state==="on";if(this.intend(e,"on",Math.round(t*2.55)),!n)this.update();let a=this.dimmers.get(e);if(!a)a=be((s)=>void this.send(e,"turn_on",{brightness_pct:s})),this.dimmers.set(e,a);if(a(t,i),i)this.update()}place(e){return this.config.placement?.[e]??yi[e]}tvEntity(){if(this.config.tv)return this.config.tv;return(this.config.media||[]).find((e)=>/(^|[._ ])tv($|[._ ])/i.test(e.entity)||/\bTV\b/.test(e.name))?.entity}dishPrefix(){return this.config.dishwasher?.match(/^sensor\.(.+)_operation_state$/)?.[1]}update(){if(!this.nodes.page)return;this.scrollGuard.watch([this.root,...[this.coffee,this.tesla,this.vacuumCard,this.printerCard,this.networkCard,this.energyCard,this.tvCard,this.dishCard,this.weatherCard].map((o)=>o?.shadowRoot)]);let e=this.dark();this.nodes.page.classList.toggle("dark",e),this.nodes.page.classList.toggle("light",!e),this.nodes.page.style.colorScheme=e?"dark":"light";let t=ct.some(([o])=>o===this.prefs.backdrop)?this.prefs.backdrop:"stone";for(let[o]of ct)this.nodes.page.classList.toggle(`bd-${o}`,o===t);for(let o of this.swatches)o.button.classList.toggle("selected",o.id===t),o.button.setAttribute("aria-pressed",String(o.id===t));{let o=On(new Date().getHours()),u=this.nodes.sky;o.forEach((g,f)=>u.style.setProperty(`--c${(f+1)%5}`,g))}if(this.nodes.theme.setAttribute("aria-label",e?"Switch to light mode":"Switch to dark mode"),this.nodes.theme.title=e?"Switch to light mode":"Switch to dark mode",this.coffee){if(this.coffee.setAttribute("appearance",e?"dark":"light"),this.data)this.coffee.hass=this.data}if(this.tesla){if(this.tesla.setAttribute("appearance",e?"dark":"light"),this.data)this.tesla.hass=this.data}if(this.vacuumCard){if(this.vacuumCard.setAttribute("appearance",e?"dark":"light"),this.data)this.vacuumCard.hass=this.data}if(this.printerCard){if(this.printerCard.setAttribute("appearance",e?"dark":"light"),this.data)this.printerCard.hass=this.data}if(this.networkCard){if(this.networkCard.setAttribute("appearance",e?"dark":"light"),this.data)this.networkCard.hass=this.data}if(this.energyCard){if(this.energyCard.setAttribute("appearance",e?"dark":"light"),this.data)this.energyCard.hass=this.data}for(let o of[this.tvCard,this.dishCard,this.weatherCard]){if(!o)continue;if(o.setAttribute("appearance",e?"dark":"light"),this.data)o.hass=this.data}let i=new Date,n=this.data?.locale?.language||navigator.language;E(this.nodes.date,new Intl.DateTimeFormat(n,{weekday:"long",day:"numeric",month:"long"}).format(i));let a=i.getHours(),s=this.room==="home"?`${a<12?"Good morning":a<18?"Good afternoon":"Good evening"}${((o)=>o?`, ${o}`:"")(this.config.name||this.data?.user?.name?.split(" ")[0]||"")}.`:(this.config.rooms||[]).find((o)=>o.id===this.room)?.name||"Home";E(this.nodes.greeting,s),E(this.nodes.clock,new Intl.DateTimeFormat(n,{hour:"2-digit",minute:"2-digit"}).format(i));let d=(this.config.lights||[]).filter((o)=>this.entity(o.entity)?.state==="on").length;E(this.nodes.summary,!O(this.data)?"Home Assistant is disconnected. Controls are unavailable.":this.room==="home"?`${d?`${d} ${d===1?"light is":"lights are"} on`:"All lights are off"}`:(()=>{let o=(this.config.lights||[]).filter((f)=>f.room===this.room),u=o.filter((f)=>this.entity(f.entity)?.state==="on").length,g=(this.config.media||[]).filter((f)=>f.room===this.room).length;return[o.length?`${u?`${u} on`:"No lights on"} · ${o.length} ${o.length===1?"light":"lights"}`:"",g?`${g} ${g===1?"speaker or screen":"speakers and screens"}`:""].filter(Boolean).join(" · ")||"Nothing connected here yet"})()),E(this.nodes.connection,O(this.data)?"Home Assistant":"Disconnected");for(let o of this.navs)E(o.count,o.id==="home"?"":String((this.config.lights||[]).filter((u)=>u.room===o.id&&this.entity(u.entity)?.state==="on").length||""));let l=this.entity(this.config.weather),p=l?.state==="sunny"?"mdi:weather-sunny":l?.state==="rainy"||l?.state==="pouring"?"mdi:weather-rainy":l?.state==="clear-night"?"mdi:weather-night":"mdi:weather-partly-cloudy",c=pt(l?.attributes.temperature)?`${Math.round(Number(l?.attributes.temperature))}${l?.attributes.temperature_unit||"°C"}`:"—",h={partlycloudy:"Partly cloudy","clear-night":"Clear night",lightning:"Thunderstorms","lightning-rainy":"Thunderstorms",snowy:"Snow",rainy:"Rain",pouring:"Heavy rain",snowy_rainy:"Sleet",windy:"Windy",fog:"Fog"}[l?.state||""]||se(l?.state);B(this.nodes.weather,JSON.stringify([p,c,h]),()=>[z(p),r("span","weather-temperature",c),r("span","weather-description",h)]),this.nodes.weather.disabled=!l;for(let o of this.lightTiles){let u=this.entity(o.config.entity),g=O(this.data)&&de(u?.state),f=u?.state==="on",m=this.litBefore.get(o.config.entity);if(this.litBefore.set(o.config.entity,f),m===!1&&f&&!matchMedia("(prefers-reduced-motion: reduce)").matches)o.toggle.animate([{boxShadow:"0 0 0 0 rgba(255,182,72,.75)"},{boxShadow:"0 0 0 34px rgba(255,182,72,0)"}],{duration:900,easing:"cubic-bezier(.16,1,.3,1)"}),o.element.animate([{filter:"brightness(1.25)"},{filter:"brightness(1)"}],{duration:900,easing:"cubic-bezier(.16,1,.3,1)"});if(o.element.classList.toggle("on",f),E(o.state,g?f?o.range&&typeof u?.attributes.brightness==="number"&&u.attributes.brightness>0?Math.round(u.attributes.brightness/255*100)+"%":"On":"Off":"Unavailable"),o.toggle.disabled=!g,o.door){let k=this.entity(o.config.door)?.state;E(o.door,k==="on"?"Door open":k==="off"?"Door closed":""),o.door.hidden=!o.door.textContent,o.door.classList.toggle("open",k==="on")}if(o.toggle.setAttribute("aria-label",`Turn ${o.config.name} ${f?"off":"on"}`),o.toggle.setAttribute("aria-pressed",String(f)),o.range){let k=u?.attributes.supported_color_modes,y=Array.isArray(k)?k.some((v)=>v!=="onoff"):typeof u?.attributes.brightness==="number",x=Math.round(Number(u?.attributes.brightness||0)/255*100);if(o.range.disabled=!g||!y,!o.range.matches(":active"))o.range.value=String(Math.max(1,x));if(o.range.parentElement.hidden=!y,o.level&&!o.range.matches(":active"))E(o.level,f?x>0?x+"%":"On":"Off")}}if(this.nodes.lightCount)E(this.nodes.lightCount,`${this.lightTiles.filter((o)=>this.entity(o.config.entity)?.state==="on").length} on`);if(this.mediaNodes.title){let o=this.entity(this.selectedMedia),u=O(this.data)&&de(o?.state),g=o?.state==="playing",f=!!o?.attributes.media_title;E(this.mediaNodes.title,o?.attributes.media_title||(!u?"Unavailable":o?.state==="off"?"Player is off":"Nothing playing")),E(this.mediaNodes.artist,o?.attributes.media_artist||o?.attributes.media_album_name||(this.config.media||[]).find((w)=>w.entity===this.selectedMedia)?.name||"");for(let w of this.speakerButtons){let C=w.entity===this.selectedMedia;w.button.classList.toggle("selected",C),w.button.setAttribute("aria-checked",String(C));let L=this.entity(w.entity)?.state;w.button.classList.toggle("playing",L==="playing")}let m=o?.attributes.entity_picture,k=this.mediaNodes.art;if(k.hidden=!m,m&&k.getAttribute("src")!==m)k.src=m;this.mediaNodes.fallback.hidden=!!m;let y=Number(o?.attributes.supported_features||0);for(let[w,C]of[["previous",16],["next",32],["play",g?1:16384]]){let L=this.mediaNodes[w];L.disabled=!u||this.pending.has(this.selectedMedia)||!(y&C)||!g&&!f&&o?.state!=="paused"}B(this.mediaNodes.play,g?"pause":"play",()=>[z(g?"mdi:pause":"mdi:play")]),this.mediaNodes.play.setAttribute("aria-label",g?"Pause playback":"Resume playback");let x=this.mediaNodes.volume,v=Math.round(Number(o?.attributes.volume_level||0)*100);if(x.disabled=!u||!(y&4),this.root.activeElement!==x&&!x.matches(":active"))x.value=String(v),E(this.mediaNodes.volumeText,u?v+"%":"—")}for(let o of this.glanceNodes){let u=this.entity(o.id),g=se(u?.state),f="";if(o.kind==="dishwasher"){let m=this.entity(this.config.dishwasher_progress);if(u?.state?.toLowerCase().includes("run")&&de(m?.state))f=m.state+"%"}if(o.kind==="vacuum"){let m=u?.attributes.battery_level;f=pt(m)?m+"%":""}if(o.kind==="car")g=pt(u?.state)?u.state+"% battery":"Unavailable",f=se(this.entity(this.config.car_charging)?.state);E(o.state,g),E(o.detail,f)}this.renderActivities(),this.renderRooms(),Te(this.root)}async run(e,t){if(this.pending.has(e)||!O(this.data))return;this.pending.add(e),this.nodes.error.hidden=!0,this.update();try{await t()}catch{this.nodes.error.textContent="That control did not respond. Please try again.",this.nodes.error.hidden=!1}finally{this.pending.delete(e),this.update()}}async toggleLight(e){let t=this.entity(e.entity);if(!de(t?.state)||!O(this.data))return;let i=t.state!=="on";this.nodes.error.hidden=!0,this.intend(e.entity,i?"on":"off"),this.update(),await this.send(e.entity,i?"turn_on":"turn_off")}async media(e){if(!de(this.entity(this.selectedMedia)?.state))return;await this.run(this.selectedMedia,()=>this.data.callService("media_player",e,{entity_id:this.selectedMedia}))}}function de(e){return!!e&&e!=="unknown"&&e!=="unavailable"}function pt(e){return e!==null&&e!==void 0&&e!==""&&Number.isFinite(Number(e))}if(!customElements.get("flatwhite-coffee-card"))customElements.define("flatwhite-coffee-card",ve);if(!customElements.get("flatwhite-tesla-card"))customElements.define("flatwhite-tesla-card",ye);if(!customElements.get("flatwhite-vacuum-card"))customElements.define("flatwhite-vacuum-card",xe);if(!customElements.get("flatwhite-tv-card"))customElements.define("flatwhite-tv-card",we);if(!customElements.get("flatwhite-dishwasher-card"))customElements.define("flatwhite-dishwasher-card",ke);if(!customElements.get("flatwhite-printer-card"))customElements.define("flatwhite-printer-card",_e);if(!customElements.get("flatwhite-network-card"))customElements.define("flatwhite-network-card",Ee);if(!customElements.get("flatwhite-energy-card"))customElements.define("flatwhite-energy-card",Me);if(!customElements.get("flatwhite-weather-card"))customElements.define("flatwhite-weather-card",Se);if(!customElements.get("flatwhite-home-card"))customElements.define("flatwhite-home-card",ht);var j=window.customCards||(window.customCards=[]);if(!j.some((e)=>e.type==="flatwhite-coffee-card"))j.push({type:"flatwhite-coffee-card",name:"La Marzocco",description:"Micra, original Mini and Mini R. Real finishes and machine controls.",preview:!0});if(!j.some((e)=>e.type==="flatwhite-tesla-card"))j.push({type:"flatwhite-tesla-card",name:"Tesla",description:"Battery, range, charging, lock, sentry, climate and quick actions for a Tesla Fleet car.",preview:!1});if(!j.some((e)=>e.type==="flatwhite-vacuum-card"))j.push({type:"flatwhite-vacuum-card",name:"Robot vacuum",description:"Live map, rooms, start / pause / dock and cleaning mode for Dreame and Mova vacuums.",preview:!1});if(!j.some((e)=>e.type==="flatwhite-tv-card"))j.push({type:"flatwhite-tv-card",name:"TV",description:"Your TV showing today's Two of a Kind illustration, with power, volume, apps and sources.",preview:!1});if(!j.some((e)=>e.type==="flatwhite-dishwasher-card"))j.push({type:"flatwhite-dishwasher-card",name:"Dishwasher",description:"Progress, finish time, programs, options, start and stop for Home Connect dishwashers.",preview:!1});if(!j.some((e)=>e.type==="flatwhite-printer-card"))j.push({type:"flatwhite-printer-card",name:"3D printer",description:"Progress, camera, temperatures and AMS filament for Bambu Lab printers.",preview:!1});if(!j.some((e)=>e.type==="flatwhite-network-card"))j.push({type:"flatwhite-network-card",name:"Network",description:"Internet status, speed test and Tailscale devices.",preview:!1});if(!j.some((e)=>e.type==="flatwhite-energy-card"))j.push({type:"flatwhite-energy-card",name:"Electricity",description:"Your meter's latest day, hour by hour by rate, the week and the month.",preview:!1});if(!j.some((e)=>e.type==="flatwhite-weather-card"))j.push({type:"flatwhite-weather-card",name:"Weather",description:"Now, the next hours and the week as temperature-range bars.",preview:!1});if(!j.some((e)=>e.type==="flatwhite-home-card"))j.push({type:"flatwhite-home-card",name:"Flatwhite Home",description:"A personal Home Assistant dashboard with rooms, lights, listening and coffee.",preview:!1});
