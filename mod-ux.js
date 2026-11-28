/* Mindly module: Home UX polish (build v83). Presentation only: no data is read or written.
   1. One capture path: the header search and "+" are hidden on Home (the page already has search, "Tell Mindly" and a note button).
   2. Empty sections collapse: Home shows one "You're all clear" card (or a short "N empty sections" line) instead of a wall of empty states.
   3. "More" becomes an always-visible, swipeable shortcut row.
   4. Evening review without anything to review loses its "Hear it" button.
   5. Stat cards with no value ("-") are hidden.
   6. Bottom fade + extra padding so content never sits under the floating nav; a proper light-theme nav.
   7. Search glyph replaced by an inline icon so it looks the same on every device.
   8. Memory / People / Commitments: toolbar pills move under the title, card actions become quiet (star icon + ghost Edit/Delete),
      overdue promises are highlighted, the duplicate header search is hidden on Memory, placeholder no longer truncated.
   9. Person page: Back comes first, avatar and relationship under the name, Delete contact moves to the bottom, overdue promises highlighted.
  10. Privacy center: the On/Off buttons become real switches (role=switch, aria-checked).
   If anything fails the original Home is untouched. Disable: localStorage "mindly.ux.off" = "1". */
(function () {
  "use strict";
  if (window.MindlyUX) return;
  try { if (localStorage.getItem("mindly.ux.off") === "1") return; } catch (e) {}
  const S2 = (en, ar) => (typeof S === "function" ? S(en, ar) : en);
  const curView = () => { try { return typeof view !== "undefined" ? view : ""; } catch (e) { return ""; } };

  const css =
    "body[data-v=home] #srchBtn,body[data-v=home] #qcBtn{display:none}" +
    ".ux-hide{display:none!important}" +
    "main>#back{margin:2px 0 10px}.ux-who{display:flex;align-items:center;gap:12px;margin:2px 0 14px}.ux-who h1{margin:0}.ux-av{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;font-size:22px;font-weight:600;background:linear-gradient(135deg,#7c8cff,#c46bff);color:#fff;flex:none}.ux-who .chip{margin-top:4px;display:inline-block}.ux-danger{margin:24px 0 8px}" +
    "#pvpause,#pvnoai{position:relative;width:52px;height:30px;min-width:52px;padding:0!important;font-size:0!important;border-radius:15px!important;background:rgba(255,255,255,.2)!important;border:0!important;flex:none}" +
    "#pvpause::after,#pvnoai::after{content:'';position:absolute;top:3px;left:3px;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.35);transition:transform .18s}" +
    "#pvpause.p,#pvnoai.p{background:#34c759!important}#pvpause.p::after,#pvnoai.p::after{transform:translateX(22px)}" +
    "html[dir=rtl] #pvpause::after,html[dir=rtl] #pvnoai::after{left:auto;right:3px}html[dir=rtl] #pvpause.p::after,html[dir=rtl] #pvnoai.p::after{transform:translateX(-22px)}" +
    "html[data-theme=light] #pvpause,html[data-theme=light] #pvnoai{background:rgba(20,22,30,.2)!important}html[data-theme=light] #pvpause.p,html[data-theme=light] #pvnoai.p{background:#34c759!important}" +
    "body[data-v=mem] #srchBtn{display:none}" +
    ".card .acts .btn.d{background:transparent!important;border-color:transparent!important}" +
    ".card[data-mem] .acts{gap:2px}.card[data-mem] .acts .btn{background:transparent!important;border-color:transparent!important;color:var(--mut);padding:6px 12px;min-height:36px;font-size:13px}.card[data-mem] .acts .btn.d{color:#f08a8a}" +
    ".card[data-mem] .acts [data-star]{font-size:18px;padding:4px 12px}" +
    ".ux-late{color:#e8a23d!important;font-weight:500}#qa::placeholder{font-size:14px}.ux-tools{margin:0 0 12px}" +
    "main{padding-bottom:calc(var(--sb,0px) + 124px)!important}" +
    "body::after{content:'';position:fixed;left:0;right:0;bottom:0;height:calc(var(--sb,0px) + 110px);pointer-events:none;z-index:9;background:linear-gradient(to bottom,transparent,var(--bg) 70%)}" +
    "details.hl-more{margin:0 0 10px}details.hl-more>summary{display:none}" +
    "details.hl-more .hl-grid{flex-wrap:nowrap!important;overflow-x:auto;scrollbar-width:none;padding:2px 2px 8px!important;-webkit-overflow-scrolling:touch;-webkit-mask-image:linear-gradient(to right,#000 90%,transparent);mask-image:linear-gradient(to right,#000 90%,transparent)}" +
    "html[dir=rtl] details.hl-more .hl-grid{-webkit-mask-image:linear-gradient(to left,#000 90%,transparent);mask-image:linear-gradient(to left,#000 90%,transparent)}" +
    "details.hl-more .hl-grid::-webkit-scrollbar{display:none}details.hl-more .hl-grid .btn{flex:none;white-space:nowrap;min-height:38px!important;font-size:13px}" +
    ".card.ux-slim #speakBrief{display:none}.card.ux-slim{padding-top:10px;padding-bottom:10px}.card.ux-slim .m{margin-top:2px!important}" +
    ".ux-clear{text-align:center;padding:22px 18px}.ux-clear .t{font-size:17px;font-weight:600;margin-bottom:6px}.ux-clear .m{color:var(--mut);font-size:14px;line-height:1.5}" +
    "details.ux-empties{margin:14px 2px 0;color:var(--mut);font-size:13px}details.ux-empties>summary{cursor:pointer;min-height:36px;display:flex;align-items:center}details.ux-empties .m{padding:4px 0 0}" +
    "html[data-theme=light] nav.bar{background:linear-gradient(180deg,rgba(255,255,255,.88),rgba(255,255,255,.66))!important;border-color:rgba(20,22,30,.1)!important;box-shadow:0 8px 28px rgba(20,22,30,.14),inset 0 1px 0 rgba(255,255,255,.9)!important;-webkit-backdrop-filter:blur(16px) saturate(1.6)!important;backdrop-filter:blur(16px) saturate(1.6)!important}" +
    "html[data-theme=light] nav.bar button{color:#4b4f5c!important}html[data-theme=light] nav.bar button.on{color:#15161a!important}" +
    "html[data-theme=light] nav.bar .lens{background:linear-gradient(180deg,rgba(20,22,30,.1),rgba(20,22,30,.05))!important;border-color:rgba(20,22,30,.12)!important;box-shadow:none!important}";
  const st = document.createElement("style"); st.id = "mindly-ux"; st.textContent = css; document.head.appendChild(st);

  const ICON = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" style="fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>';
  const NOTHING = ["Nothing overdue today.", "ما في شي متأخر اليوم.", "No appointments saved for today.", "ما في مواعيد محفوظة لليوم."];

  function glyphs() {
    const b = document.getElementById("srchBtn"); if (b && /🔍/.test(b.textContent)) b.innerHTML = ICON;
    document.querySelectorAll(".hl-search span[aria-hidden]").forEach(s => { if (/🔍/.test(s.textContent)) s.innerHTML = ICON; });
  }

  function home(main) {
    const d = main.querySelector("details.hl-more"); if (d) d.open = true;
    const add = main.querySelector('[data-hl="add"]');
    if (add && !add.dataset.ux) { add.dataset.ux = "1"; add.textContent = "＋ " + S2("Write a note", "اكتب ملاحظة"); }

    /* stat cards with no value */
    const strip = [...main.children].find(c => c.querySelector && c.querySelector("[data-wg]") && c.tagName !== "BUTTON");
    if (strip) {
      let shown = 0;
      strip.querySelectorAll("[data-wg]").forEach(c => { const t = (c.querySelector(".t") || {}).textContent; const empty = !t || !t.trim() || t.trim() === "-"; c.classList.toggle("ux-hide", empty); if (!empty) shown++; });
      strip.classList.toggle("ux-hide", !shown);
    }

    /* evening review with nothing in it */
    const sb = document.getElementById("speakBrief"), review = sb && sb.closest(".card");
    if (review) { const m = review.querySelector(".m"); if (m && NOTHING.indexOf(m.textContent.trim()) > -1) review.classList.add("ux-slim"); }

    /* collapse empty sections */
    if (main.querySelector(".ux-clear,.ux-empties")) return;
    const secs = [...main.children].filter(c => c.classList.contains("sec") && c.nextElementSibling);
    const pairs = secs.map(s => ({ s, e: s.nextElementSibling })).filter(p => p.e.classList.contains("empty"));
    if (!pairs.length) return;
    pairs.forEach(p => { p.s.classList.add("ux-hide"); p.e.classList.add("ux-hide"); });
    if (pairs.length === secs.length) {
      const el = document.createElement("div"); el.className = "card ux-clear"; el.dataset.ux = "1";
      el.innerHTML = '<div class="t">' + S2("You’re all clear", "كل شي تمام") + '</div><div class="m">' + S2("Tap the mic and tell me about your day. I’ll organize it and ask before saving.", "اضغط المايك واحكيلي عن يومك. بنظّمه وبسألك قبل ما أحفظ.") + "</div>";
      (review || strip || main.querySelector("p.sub") || main.firstElementChild).after(el);
    } else {
      const n = pairs.length, el = document.createElement("details"); el.className = "ux-empties"; el.dataset.ux = "1";
      const sum = document.createElement("summary"); sum.textContent = S2(n + " empty section" + (n > 1 ? "s" : ""), n + " أقسام فاضية");
      const m = document.createElement("div"); m.className = "m"; m.textContent = pairs.map(p => (p.s.textContent || "").trim()).join(" · ");
      el.append(sum, m); main.appendChild(el);
    }
  }


  function extras(main) {
    const v = curView();
    /* toolbar pills that sit above the title move under the subtitle (Memory, People) */
    if (v === "mem" || v === "people") {
      const h1 = main.querySelector("h1"), sub = main.querySelector("p.sub");
      const bars = h1 && sub ? [...main.children].filter(c => c.classList.contains("acts") && (c.compareDocumentPosition(h1) & Node.DOCUMENT_POSITION_FOLLOWING)) : [];
      if (bars.length) {
        const w = document.createElement("div"); w.className = "acts ux-tools"; w.dataset.ux = "1";
        bars.forEach(a => { while (a.firstChild) w.appendChild(a.firstChild); a.remove(); });
        sub.after(w);
      }
    }
    if (v === "people") person(main);
    /* quiet star: icon only, label kept for screen readers */
    main.querySelectorAll("[data-star]").forEach(b => {
      const t = b.textContent.trim();
      if (t.length > 2) { b.setAttribute("aria-label", t); b.title = t; b.textContent = t.charAt(0); }
    });
    /* overdue promises stand out */
    if (typeof DB !== "undefined" && DB && DB.commitments) {
      const td = typeof today === "function" ? today() : new Date().toISOString().slice(0, 10);
      main.querySelectorAll("[data-done]").forEach(b => {
        const c = DB.commitments.find(x => x.id === b.getAttribute("data-done"));
        const m = c && c.status !== "done" && c.due && c.due < td && b.closest(".card") && b.closest(".card").querySelector(".m");
        if (m) m.classList.add("ux-late");
      });
    }
  }

  function person(main) {
    const back = main.querySelector("#back"), edit = main.querySelector("[data-pedit]");
    if (!back || !edit || main.querySelector(".ux-who")) return;
    const rel = main.querySelector("[data-rel]"), relBar = rel && rel.closest(".acts");
    main.insertBefore(back, main.firstChild);
    const h1 = main.querySelector("h1"), card = main.querySelector(".card");
    if (h1) {
      const p = (typeof DB !== "undefined" && DB.people || []).find(x => x.id === edit.getAttribute("data-pedit"));
      const who = document.createElement("div"); who.className = "ux-who"; who.dataset.ux = "1";
      const av = document.createElement("div"); av.className = "ux-av"; av.setAttribute("aria-hidden", "true"); av.textContent = (h1.textContent.trim().charAt(0) || "?").toUpperCase();
      const box = document.createElement("div");
      h1.before(who); who.append(av, box); box.appendChild(h1);
      if (p && p.relation) { const c = document.createElement("span"); c.className = "chip"; c.textContent = p.relation; box.appendChild(c); }
    }
    if (relBar && card) card.after(relBar);
    const del = main.querySelector("[data-pdel]");
    if (del) { const w = document.createElement("div"); w.className = "acts ux-danger"; w.dataset.ux = "1"; w.appendChild(del); main.appendChild(w); }
    if (typeof DB !== "undefined" && DB && DB.commitments) {
      const td = typeof today === "function" ? today() : new Date().toISOString().slice(0, 10);
      main.querySelectorAll(".card").forEach(c => {
        const t = c.querySelector(":scope > .t"), m = c.querySelector(":scope > .m"); if (!t || !m) return;
        const text = t.textContent.replace(/^.*?[→←]\s*/, "").trim();
        if (DB.commitments.some(x => x.title === text && x.status !== "done" && x.due && x.due < td)) m.classList.add("ux-late");
      });
    }
  }
  function dlg() {
    document.querySelectorAll("#pvpause,#pvnoai").forEach(b => {
      b.setAttribute("role", "switch"); b.setAttribute("aria-checked", b.classList.contains("p") ? "true" : "false");
      const l = b.closest(".card") && b.closest(".card").querySelector(".t");
      if (l && !b.getAttribute("aria-label")) b.setAttribute("aria-label", l.textContent.trim());
    });
  }

  let busy = false;
  function tidy() {
    if (busy) return; busy = true;
    try {
      const main = document.querySelector("main"); if (!main) return;
      document.body.dataset.v = curView();
      glyphs();
      extras(main);
      if (curView() === "home") home(main);
    } catch (e) { /* leave the original Home as it is */ }
    finally { busy = false; }
  }
  function start() {
    const main = document.querySelector("main"); if (!main) return;
    const mo = new MutationObserver(() => { mo.disconnect(); tidy(); mo.observe(main, { childList: true }); });
    mo.observe(main, { childList: true });
    new MutationObserver(() => requestAnimationFrame(dlg)).observe(document.body, { childList: true, subtree: true });
    tidy(); dlg();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  window.MindlyUX = { tidy };
})();
