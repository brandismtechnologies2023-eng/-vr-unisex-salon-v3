/*! VR Unisex Salon: WhatsApp ad-source tag (drop-in, no dependencies)
 *
 * 1. Reads utm_source, utm_campaign, utm_content, utm_term from the page URL and keeps
 *    them in sessionStorage, so they survive scrolling, reloads and in-site navigation.
 * 2. When a visitor taps any WhatsApp link (wa.me, api.whatsapp.com, web.whatsapp.com,
 *    whatsapp://), it keeps the link's existing message and adds a short tag at the end:
 *      "... (Ref: google / 2193847 / hair salon dubai)"
 *      "... (Ref: facebook / Couple Deals Dec / Reel 1)"
 *    Empty values and unfilled placeholders such as {keyword} are left out.
 *    Without UTMs, links are not touched.
 * 3. The site's GTM container already adds a click id, "(Ref: WA-XXXX)", to WhatsApp
 *    links. When that is present, the UTM parts are merged into it:
 *      "... (Ref: WA-XXXX / google / 2193847 / hair salon dubai)"
 * Works with links rendered later (React/Next.js), because it rewrites at click time.
 */
(function () {
  "use strict";
  var KEY = "vr_utm";
  var FIELDS = ["utm_source", "utm_campaign", "utm_content", "utm_term"];
  var utm = {};

  try {
    var qs = new URLSearchParams(window.location.search), fresh = {}, any = false;
    FIELDS.forEach(function (k) {
      var v = (qs.get(k) || "").trim();
      if (v && !/^\{.*\}$/.test(v)) { fresh[k] = v.slice(0, 80); any = true; }
    });
    if (any) { utm = fresh; sessionStorage.setItem(KEY, JSON.stringify(utm)); }
    else utm = JSON.parse(sessionStorage.getItem(KEY) || "{}") || {};
  } catch (e) { utm = {}; }

  function parts() {
    return [utm.utm_source, utm.utm_campaign, utm.utm_term || utm.utm_content]
      .filter(Boolean).join(" / ");
  }

  function tag() {
    var p = parts();
    return p ? " (Ref: " + p + ")" : "";
  }

  var WA = /^(https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com|(www\.)?whatsapp\.com)\/|whatsapp:\/\/)/i;
  var GTM_REF = /\(Ref: (WA-[A-Z0-9]+)\)\s*$/;

  function tagLink(a) {
    var p = parts();
    if (!p || !a.href || !WA.test(a.href)) return;
    var url;
    try { url = new URL(a.href); } catch (e) { return; }
    var text = url.searchParams.get("text") || "";
    if (text.indexOf(p + ")") !== -1) return;                // already tagged
    var next = GTM_REF.test(text)
      ? text.replace(GTM_REF, "(Ref: $1 / " + p + ")")       // merge into GTM click id
      : (text ? text : "Hi VR Unisex Salon") + " (Ref: " + p + ")";
    url.searchParams.set("text", next);
    a.href = url.toString().replace(/\+/g, "%20");           // WhatsApp shows "+" literally on some devices
  }

  // Capture phase, so the href is updated before the browser or a framework router follows it.
  ["pointerdown", "click", "auxclick", "keydown"].forEach(function (type) {
    document.addEventListener(type, function (e) {
      if (type === "keydown" && e.key !== "Enter") return;
      var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
      if (a) tagLink(a);
    }, true);
  });

  // Optional, for GTM or other scripts: window.vrWhatsAppRef() returns the current tag.
  window.vrWhatsAppRef = tag;
})();
