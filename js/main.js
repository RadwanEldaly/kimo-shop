(function () {
  const C = window.SITE_CONFIG;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (m) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m])
    );
  const el = (tag, cls, html) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };

  const waNumber = () => String(C.WHATSAPP_NUMBER || "").replace(/\D/g, "");
  const waReady = () => waNumber().length >= 10;
  const waLink = (text) => {
    if (!waReady()) return null;
    return "https://wa.me/" + waNumber() + "?text=" + encodeURIComponent(text);
  };
  const bindWa = (a, text) => {
    const href = waLink(text);
    if (href) {
      a.href = href;
      a.target = "_blank";
      a.rel = "noopener";
      a.removeAttribute("aria-disabled");
      a.classList.remove("is-disabled");
      a.onclick = null;
    } else {
      a.href = "#";
      a.removeAttribute("target");
      a.setAttribute("aria-disabled", "true");
      a.classList.add("is-disabled");
      a.onclick = (e) => {
        e.preventDefault();
        showWaNotice();
      };
    }
    return a;
  };
  const showWaNotice = () => {
    const n = $("#wa-notice");
    if (!n) return;
    n.hidden = false;
    clearTimeout(n._t);
    n._t = setTimeout(() => {
      n.hidden = true;
    }, 4000);
  };

  const resolve = (p) =>
    typeof window.resolveAsset === "function" ? window.resolveAsset(p) : p || "";

  const asks = (g) =>
    `مرحباً، أريد الاستفسار عن شحن ${g.name} (${g.service}). ممكن أعرف الباقات والأسعار المتاحة؟`;

  const artHTML = (g, lazy, altName) => {
    const l = lazy
      ? ' loading="lazy" decoding="async"'
      : ' decoding="async"';
    const name = altName || g.name || g.game || "";
    if (g.banner) {
      return `<img class="banner-img" src="${esc(resolve(g.banner))}" alt="${esc(name)}"${l} width="800" height="450">`;
    }
    if (g.art) {
      return `<img class="poster-img" src="${esc(resolve(g.art))}" alt="${esc(name)}"${l} width="480" height="680">`;
    }
    if (g.logo) {
      return `<span class="chip"><img src="${esc(resolve(g.logo))}" alt="شعار ${esc(name)}"${l} width="120" height="48"></span>`;
    }
    return `<span class="wm">${esc(g.wordmark || name)}</span>`;
  };

  const brandLabel = C.storeNameAr
    ? C.storeName + " — " + C.storeNameAr
    : C.storeName;
  $$("[data-store-name]").forEach((e) => (e.textContent = C.storeName));
  $$("[data-store-name-ar]").forEach((e) => (e.textContent = C.storeNameAr || ""));
  $$("[data-logo]").forEach((e) => {
    e.src = resolve(C.logo);
    e.alt = brandLabel;
  });
  $$("[data-logo-sm]").forEach((e) => {
    e.src = resolve(C.logoSmall || C.logo);
    e.alt = brandLabel;
  });

  const P = C.payments;
  const cashLocal = C.ETISALAT_CASH_NUMBER || P.etisalatCash.number;
  const cashEl = $("#cash-number");
  const footCash = $("#foot-cash");
  if (cashEl) cashEl.textContent = cashLocal;
  if (footCash) footCash.textContent = cashLocal;
  if (P.etisalatCash) P.etisalatCash.number = cashLocal;
  const insta = $("#insta-btn");
  const footInsta = $("#foot-insta");
  if (insta) insta.href = P.instapay.url;
  if (footInsta) footInsta.href = P.instapay.url;
  const notice = $("#notice");
  if (notice) notice.textContent = P.notice;
  if (!waReady()) {
    const hint = $("#wa-config-hint");
    if (hint) hint.hidden = false;
  }

  const fab = $("#wa-fab");
  if (fab) bindWa(fab, fab.dataset.wa || "مرحباً، أريد الاستفسار عن خدمات الشحن.");

  const tiles = $("#tiles");
  if (tiles && C.games) {
    C.games.forEach((g) => {
      const a = el("a", "tile js-item");
      a.dataset.q = (g.name + " " + g.service + " " + (g.keys || "")).toLowerCase();
      const icon = g.art
        ? `<img class="thumb" src="${esc(resolve(g.art))}" alt="${esc(g.name)}" loading="lazy" decoding="async" width="48" height="64">`
        : g.logo
          ? `<span class="chip"><img src="${esc(resolve(g.logo))}" alt="شعار ${esc(g.name)}" loading="lazy" decoding="async" width="80" height="40"></span>`
          : `<span class="wm">${esc(g.wordmark || g.name)}</span>`;
      a.innerHTML = `<div class="ti">${icon}</div><b>${esc(g.name)}</b><small>${esc(g.service)}</small><span class="go">اطلب</span>`;
      bindWa(a, asks(g));
      tiles.append(a);
    });
  }

  const deals = $("#deals");
  const offers = (C.offers || []).filter((o) => o.enabled !== false);
  if (deals) {
    if (offers.length) {
      offers.forEach((o) => {
        const d = el("article", "deal");
        const priceBlock = o.price
          ? `<p class="price">${esc(o.price)}</p>`
          : `<p class="muted ask-price">اسأل عن السعر الحالي</p>`;
        d.innerHTML = `<div class="pic">${artHTML(o, true, o.game)}${o.discount ? `<span class="tag">${esc(o.discount)}</span>` : ""}</div><div class="body"><h3>${esc(o.game)}</h3><span class="muted">${esc(o.package || "")}</span>${priceBlock}</div>`;
        const a = el("a", "btn btn-main", o.price ? "اطلب العرض" : "استفسر الآن");
        const msg =
          o.message ||
          (o.price
            ? `مرحباً، أريد الاستفادة من العرض: ${o.game} - ${o.package} بسعر ${o.price}.`
            : `مرحباً، أريد الاستفسار عن ${o.game}${o.package ? " — " + o.package : ""}.`);
        bindWa(a, msg);
        $(".body", d).append(a);
        deals.append(d);
      });
    } else {
      const d = el("div", "deal empty");
      d.innerHTML = "<p>اسأل عن العروض الحالية وهنرد عليك بالتفاصيل.</p>";
      const a = el("a", "btn btn-main", "اسأل عن العروض");
      bindWa(a, "مرحباً، ممكن أعرف العروض الحالية؟");
      d.append(a);
      deals.append(d);
    }
  }

  const dealsPrev = $("#deals-prev");
  const dealsNext = $("#deals-next");
  if (dealsPrev && dealsNext && deals && offers.length > 1) {
    const step = () => {
      const card = deals.querySelector(".deal");
      return (card ? card.offsetWidth : 280) + 12;
    };
    dealsPrev.addEventListener("click", () => {
      deals.scrollBy({ left: -step(), behavior: "smooth" });
    });
    dealsNext.addEventListener("click", () => {
      deals.scrollBy({ left: step(), behavior: "smooth" });
    });
  }

  const cards = $("#cards");
  if (cards && C.games) {
    C.games.forEach((g) => {
      const c = el("article", "card js-item");
      c.dataset.q = (g.name + " " + g.service + " " + (g.keys || "")).toLowerCase();
      const info = g.packages && g.packages.length
        ? g.packages.map((p) => esc(p.name) + (p.price ? " - " + esc(p.price) : "")).join("، ")
        : esc(g.short || "");
      c.innerHTML = `<div class="pic">${artHTML(g, true)}</div><div class="body"><h3>${esc(g.name)}</h3><span class="chipc">${esc(g.service)}</span><p class="short">${info}</p></div>`;
      const a = el("a", "btn btn-main", "اطلب الشحن");
      bindWa(a, asks(g));
      $(".body", c).append(a);
      cards.append(c);
    });
  }

  const track = $("#slides");
  if (track && C.hero) {
    C.hero.forEach((s, idx) => {
      const d = el("article", "slide");
      let art = "";
      if (s.banner) {
        art = `<img class="banner-wide" src="${esc(resolve(s.banner))}" alt="${esc(s.game)}" loading="${idx === 0 ? "eager" : "lazy"}" decoding="async"${idx === 0 ? ' fetchpriority="high"' : ""} width="800" height="450">`;
      } else if (s.art) {
        art = `<img class="poster" src="${esc(resolve(s.art))}" alt="${esc(s.game)}" loading="${idx === 0 ? "eager" : "lazy"}" decoding="async"${idx === 0 ? ' fetchpriority="high"' : ""} width="480" height="680">`;
      } else if (s.logo) {
        art = `<span class="chip"><img src="${esc(resolve(s.logo))}" alt="شعار ${esc(s.game)}" loading="${idx === 0 ? "eager" : "lazy"}" decoding="async"${idx === 0 ? ' fetchpriority="high"' : ""} width="160" height="64"></span>`;
      }
      const headingTag = idx === 0 ? "h1" : "h2";
      d.innerHTML = `<div class="row"><div class="txt"><${headingTag} class="t">${esc(s.title)}</${headingTag}>${s.text ? `<p>${esc(s.text)}</p>` : ""}</div><div class="art">${art}</div></div><div class="meta"><span class="gtag">${esc(s.game)}</span></div>`;
      const a = el("a", "btn btn-main", esc(s.cta || "استفسر الآن"));
      bindWa(a, s.message || "مرحباً، أريد الاستفسار.");
      $(".txt", d).append(a);
      track.append(d);
    });
  }

  const dots = $("#dots");
  if (track && dots) {
    const slides = $$(".slide", track);
    slides.forEach((_, i) => {
      const b = el("button");
      b.type = "button";
      b.setAttribute("aria-label", "شريحة " + (i + 1));
      if (i === 0) b.classList.add("active");
      b.addEventListener("click", () => {
        track.scrollTo({ left: i * track.clientWidth, behavior: "smooth" });
      });
      dots.append(b);
    });
    const sync = () => {
      const i = Math.round(track.scrollLeft / Math.max(track.clientWidth, 1));
      $$("#dots button").forEach((b, j) => b.classList.toggle("active", j === i));
    };
    let raf;
    track.addEventListener(
      "scroll",
      () => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(sync);
      },
      { passive: true }
    );
    const heroPrev = $(".slider > .arrow.prev");
    const heroNext = $(".slider > .arrow.next");
    if (heroPrev)
      heroPrev.addEventListener("click", () =>
        track.scrollBy({ left: -track.clientWidth, behavior: "smooth" })
      );
    if (heroNext)
      heroNext.addEventListener("click", () =>
        track.scrollBy({ left: track.clientWidth, behavior: "smooth" })
      );
  }

  $$("[data-wa]").forEach((a) =>
    bindWa(a, a.dataset.wa || "مرحباً، أريد الاستفسار عن خدمات الشحن.")
  );

  const q = $("#q");
  const none = $("#noresult");
  if (q) {
    const filter = () => {
      const v = q.value.trim().toLowerCase();
      let shown = 0;
      $$(".js-item").forEach((e) => {
        const hit = !v || (e.dataset.q || "").includes(v);
        e.hidden = !hit;
        if (hit && e.classList.contains("tile")) shown++;
      });
      if (none) none.hidden = !v || shown > 0;
    };
    q.addEventListener("input", filter);
  }
  const form = $("#search-form");
  if (form)
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const t = $("#topups");
      if (t) t.scrollIntoView();
    });

  const burger = $(".burger");
  const menu = $("#menu");
  if (burger && menu) {
    const setMenu = (o) => {
      burger.setAttribute("aria-expanded", String(o));
      menu.classList.toggle("open", o);
      document.body.classList.toggle("menu-open", o);
    };
    burger.addEventListener("click", (e) => {
      e.stopPropagation();
      setMenu(burger.getAttribute("aria-expanded") !== "true");
    });
    menu.addEventListener("click", (e) => {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setMenu(false);
    });
    document.addEventListener("click", (e) => {
      if (
        menu.classList.contains("open") &&
        !menu.contains(e.target) &&
        !burger.contains(e.target)
      )
        setMenu(false);
    });
  }

  const msg = $("#copy-toast");
  const copyBtn = $("#copy-btn");
  if (copyBtn)
    copyBtn.addEventListener("click", async () => {
      const n = (P && P.etisalatCash && P.etisalatCash.number) || cashLocal;
      try {
        await navigator.clipboard.writeText(n);
      } catch (_) {
        const t = el("textarea");
        t.value = n;
        document.body.append(t);
        t.select();
        try {
          document.execCommand("copy");
        } catch (e) {}
        t.remove();
      }
      if (msg) {
        msg.textContent = "تم نسخ الرقم";
        clearTimeout(msg._t);
        msg._t = setTimeout(() => (msg.textContent = ""), 2500);
      }
    });
})();
