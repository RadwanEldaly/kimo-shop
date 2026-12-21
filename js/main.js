(() => {
  "use strict";

  const C = window.SITE_CONFIG || {};
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));

  const number = String(C.WHATSAPP_NUMBER || "").replace(/\D/g, "");
  const waUrl = (message) => number.length >= 10
    ? `https://wa.me/${number}?text=${encodeURIComponent(message || "أهلاً KIMO SHOP، محتاج استفسر عن خدمات الشحن.")}`
    : "#";

  $$("[data-wa]").forEach((link) => {
    link.href = waUrl(link.dataset.wa);
    link.target = "_blank";
    link.rel = "noopener";
    if (link.getAttribute("href") === "#") link.setAttribute("aria-disabled", "true");
  });

  const assetUrl = (src) => src && /^assets\//.test(src) ? `/${src}?v=20261221-4` : src;

  const image = (src, alt, className = "", loading = "lazy") => {
    if (!src) return "";
    return `<img class="${className}" src="${esc(assetUrl(src))}" alt="${esc(alt || "")}" loading="${loading}" decoding="async">`;
  };

  const logo = (src, alt) => src
    ? `<span class="game-logo">${image(src, alt, "", "lazy")}</span>`
    : `<span class="game-logo game-logo-text">K</span>`;

  const attachImageFallbacks = (root = document) => {
    $$("img", root).forEach((img) => {
      img.addEventListener("error", () => {
        img.classList.add("image-unavailable");
        const parent = img.closest(".game-image, .deal-image, .hero-background");
        if (parent) parent.classList.add("image-fallback");
        img.remove();
      }, { once: true });
    });
  };

  const updateBrand = () => {
    $$("[data-store-name]").forEach((node) => node.textContent = C.storeName || "KIMO SHOP");
    $$("[data-store-name-ar]").forEach((node) => node.textContent = C.storeNameAr || "");
    $$("[data-logo]").forEach((node) => { node.src = assetUrl(C.logo || "assets/logos/store-logo.webp"); node.alt = C.storeName || "KIMO SHOP"; });
    $$("[data-logo-small]").forEach((node) => { node.src = assetUrl(C.logoSmall || C.logo || "assets/logos/store-logo-sm.webp"); node.alt = C.storeName || "KIMO SHOP"; });
  };

  let activeHero = 0;
  const heroSlides = C.hero || [];
  const heroDots = $("#heroDots");
  const heroSlidesNode = $("#heroSlides");

  const renderHero = () => {
    if (!heroSlidesNode || !heroSlides.length) return;
    heroSlidesNode.innerHTML = heroSlides.map((slide, index) => `
      <div class="hero-background ${index === activeHero ? "is-active" : ""}" aria-hidden="true">
        ${image(slide.banner, slide.game, "", index === 0 ? "eager" : "lazy")}
      </div>`).join("");

    if (heroDots) {
      heroDots.innerHTML = heroSlides.map((_, index) =>
        `<button type="button" aria-label="عرض ${index + 1}" class="${index === activeHero ? "is-active" : ""}" data-hero-dot="${index}"></button>`
      ).join("");
    }
    showHero(activeHero, false);
    attachImageFallbacks(heroSlidesNode);
  };

  const showHero = (index, animate = true) => {
    if (!heroSlides.length) return;
    activeHero = (index + heroSlides.length) % heroSlides.length;
    const slide = heroSlides[activeHero];
    $$(".hero-background", heroSlidesNode).forEach((node, i) => node.classList.toggle("is-active", i === activeHero));
    if ($("#heroEyebrow")) $("#heroEyebrow").textContent = slide.eyebrow || "KIMO SHOP · GAME TOP-UP";
    if ($("#heroTitle")) $("#heroTitle").textContent = slide.title || "";
    if ($("#heroText")) $("#heroText").textContent = slide.text || "";
    if ($("#heroGame")) $("#heroGame").textContent = slide.game || "";
    if ($("#heroCta")) {
      $("#heroCta").textContent = slide.cta || "اطلب شحنك";
      $("#heroCta").href = waUrl(slide.message);
    }
    if ($("#heroIndex")) $("#heroIndex").textContent = `${String(activeHero + 1).padStart(2, "0")} / ${String(heroSlides.length).padStart(2, "0")}`;
    if (heroDots) $$("button", heroDots).forEach((button, i) => button.classList.toggle("is-active", i === activeHero));
    if (animate && $("#heroContent")) {
      $("#heroContent").classList.remove("hero-refresh");
      void $("#heroContent").offsetWidth;
      $("#heroContent").classList.add("hero-refresh");
    }
  };

  $("#heroPrev")?.addEventListener("click", () => showHero(activeHero - 1));
  $("#heroNext")?.addEventListener("click", () => showHero(activeHero + 1));
  heroDots?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-hero-dot]");
    if (button) showHero(Number(button.dataset.heroDot));
  });

  const games = C.games || [];
  const grid = $("#gamesGrid");
  const renderPriceArea = (game) => {
    const packages = Array.isArray(game.packages) ? game.packages : [];
    if (!packages.length) {
      return `<div class="price-empty"><strong>السعر حسب الطلب</strong><span>تواصل معنا على واتساب لمعرفة السعر والتوفر.</span></div>`;
    }
    const groups = packages.reduce((all, item) => {
      const title = item.group || "الباقات المتاحة";
      (all[title] ||= []).push(item);
      return all;
    }, {});
    return `<div class="price-groups" aria-label="باقات وأسعار ${esc(game.nameAr || game.name)}">${Object.entries(groups).map(([title, items], index) => `
      <details class="price-group" open>
        <summary><span>${esc(title)}</span><small>${items.length} باقات</small></summary>
        <div class="price-list">${items.map((item) => `
          <div class="price-row ${item.featured ? "is-featured" : ""}">
            <span>${esc(item.name || item.amount || "باقة شحن")}</span>
            <strong>${esc(item.price)} ${esc(item.currency || C.pricing?.currencyLabel || "ج.م")}${item.secondaryPrice ? `<small class="secondary-price">${esc(item.secondaryPrice)}</small>` : ""}</strong>
            <button type="button" class="buy-package" data-buy-game="${esc(game.id)}" data-buy-package="${esc(item.id)}">اشحن</button>
          </div>`).join("")}</div>
      </details>`).join("")}</div>`;
  };

  const renderGames = (filter = "") => {
    if (!grid) return;
    const query = filter.trim().toLocaleLowerCase();
    const visible = games.filter((game) => [game.name, game.nameAr, game.service, game.keywords].join(" ").toLocaleLowerCase().includes(query));
    grid.innerHTML = visible.map((game, index) => {
      const visualClass = game.visual ? `visual-${esc(game.visual)}` : "";
      const numericPrices = (game.packages || []).map((item) => Number(item.price)).filter((price) => Number.isFinite(price) && price > 0);
      const pricePreview = numericPrices.length
        ? `تبدأ من ${new Intl.NumberFormat("en-US").format(Math.min(...numericPrices))} ${esc(C.pricing?.currencyLabel || "ج.م")}`
        : "تواصل لمعرفة السعر";
      const packageCount = (game.packages || []).length;
      const art = game.banner
        ? image(game.banner, game.name, "game-banner", index < 2 ? "eager" : "lazy")
        : game.visual === "tiktok"
          ? `<div class="visual-art tiktok-art"><span class="tiktok-mark">♪</span><span class="tiktok-word">TikTok</span></div>`
          : `<div class="visual-art abstract-art"><span>KIMO<br>GAMES</span></div>`;
      return `
        <article class="game-card reveal is-visible is-expanded ${visualClass}" data-game-id="${esc(game.id)}">
          <div class="game-image">
            ${art}
            <div class="game-image-shade"></div>
            <span class="game-service">${esc(game.service || "Top-up")}</span>
            <div class="game-card-brand">${logo(game.logo, game.name)}<span><strong>${esc(game.name)}</strong><small>${esc(game.nameAr || game.description || "")}</small></span></div>
          </div>
          <div class="game-price-preview"><span>${packageCount ? `${packageCount} باقة` : "خدمة حسب الطلب"}</span><strong>${pricePreview}</strong></div>
          <button class="game-expand-toggle" type="button" data-toggle-game aria-expanded="true" aria-controls="game-info-${esc(game.id)}">
            <span>إخفاء الباقات</span><span class="expand-icon" aria-hidden="true">−</span>
          </button>
          <div class="game-info" id="game-info-${esc(game.id)}">
            <p>${esc(game.description || "")}</p>
            ${renderPriceArea(game)}
            <a class="button button-card" href="${esc(waUrl(game.message))}" target="_blank" rel="noopener">اسأل عن الباقات <span aria-hidden="true">↗</span></a>
          </div>
        </article>`;
    }).join("");

    if ($("#gameCount")) $("#gameCount").textContent = `${String(visible.length).padStart(2, "0")} GAMES`;
    if ($("#emptyState")) $("#emptyState").hidden = visible.length > 0;
    attachImageFallbacks(grid);
    observeReveal(grid);
  };

  const checkout = $("#checkoutModal");
  const checkoutForm = $("#checkoutForm");
  let selectedPackage = null;
  const makeOrderId = () => {
    const stamp = new Date();
    const date = [stamp.getFullYear(), String(stamp.getMonth()+1).padStart(2,"0"), String(stamp.getDate()).padStart(2,"0")].join("");
    const suffix = Math.random().toString(36).slice(2,7).toUpperCase();
    return `KIMO-${date}-${suffix}`;
  };
  const closeCheckout = () => {
    checkout?.classList.remove("is-open");
    checkout?.setAttribute("aria-hidden","true");
    document.body.classList.remove("checkout-open");
  };
  const openCheckout = (gameId, packageId) => {
    const game = games.find((entry)=>entry.id===gameId);
    const item = game?.packages?.find((entry)=>String(entry.id)===String(packageId));
    if(!game || !item || !checkout) return;
    selectedPackage = {game,item,orderId:makeOrderId()};
    $("#checkoutGame").textContent = game.nameAr || game.name;
    $("#checkoutPackage").textContent = item.name || item.amount;
    const checkoutImage = $("#checkoutGameImage");
    if (checkoutImage) {
      checkoutImage.src = assetUrl(game.banner || game.logo || "assets/logos/store-logo.webp");
      checkoutImage.alt = `صورة ${game.nameAr || game.name}`;
      checkoutImage.onerror = () => { checkoutImage.onerror = null; checkoutImage.src = assetUrl(game.logo || "assets/logos/store-logo.webp"); };
    }
    $("#checkoutPrice").textContent = `${item.price} ${item.currency || "ج"}`;
    $("#checkoutAmount").textContent = item.price;
    $("#checkoutOrderId").textContent = selectedPackage.orderId;
    $("#checkoutCashNumber").textContent = C.payments?.etisalatCash?.number || "01151947558";
    $("#checkoutInstapay").href = C.payments?.instapay?.url || "#";
    $("#checkoutAmount").textContent = item.price;
    $("#checkoutError").textContent = "";
    checkout.classList.add("is-open");
    checkout.setAttribute("aria-hidden","false");
    document.body.classList.add("checkout-open");
    $("#checkoutName")?.focus();
  };
  grid?.addEventListener("click",(event)=>{
    const toggle=event.target.closest("[data-toggle-game]");
    if(toggle){
      const card=toggle.closest(".game-card");
      const expanded=!card.classList.contains("is-expanded");
      if(window.matchMedia("(max-width: 700px)").matches){
        $(".game-card.is-expanded",grid).forEach((item)=>{
          item.classList.remove("is-expanded");
          const control=$("[data-toggle-game]",item);
          if(control){control.setAttribute("aria-expanded","false");control.querySelector("span").textContent="عرض الباقات والأسعار";control.querySelector(".expand-icon").textContent="+";}
        });
      }
      card.classList.toggle("is-expanded",expanded);
      toggle.setAttribute("aria-expanded",String(expanded));
      toggle.querySelector("span").textContent=expanded?"إخفاء الباقات":"عرض الباقات والأسعار";
      toggle.querySelector(".expand-icon").textContent=expanded?"−":"+";
      return;
    }
    const button=event.target.closest("[data-buy-game]");
    if(button) openCheckout(button.dataset.buyGame,button.dataset.buyPackage);
  });
  $("#checkoutClose")?.addEventListener("click",closeCheckout);
  $("#checkoutBackdrop")?.addEventListener("click",closeCheckout);
  document.addEventListener("keydown",(event)=>{if(event.key==="Escape") closeCheckout();});
  $("#checkoutCopyCash")?.addEventListener("click",async()=>{
    const value=C.payments?.etisalatCash?.number || "01151947558";
    try { await navigator.clipboard.writeText(value); showToast("تم نسخ رقم اتصالات كاش"); }
    catch { showToast("رقم التحويل: "+value); }
  });
  checkoutForm?.addEventListener("submit",(event)=>{
    event.preventDefault();
    if(!selectedPackage) return;
    const playerId=$("#checkoutPlayerId").value.trim();
    const customerName=$("#checkoutName").value.trim();
    const payment=$("#checkoutPayment").value;
    if(!playerId){$("#checkoutError").textContent="اكتب ID اللاعب قبل المتابعة.";$("#checkoutPlayerId").focus();return;}
    const {game,item,orderId}=selectedPackage;
    const amount=`${item.price} ${item.currency || "جنيه"}`;
    const method=payment==="instapay"?"InstaPay":"اتصالات كاش";
    const instructions=payment==="instapay"
      ? `رابط الدفع: ${C.payments?.instapay?.url || ""}`
      : `حوّل إلى رقم اتصالات كاش: ${C.payments?.etisalatCash?.number || "01151947558"}`;
    const message=[
      "طلب شحن جديد — KIMO SHOP",
      `رقم الطلب: ${orderId}`,
      `اللعبة: ${game.nameAr || game.name}`,
      `الباقة: ${item.name || item.amount}`,
      `المبلغ: ${amount}`,
      `اسم العميل: ${customerName || "غير محدد"}`,
      `Player ID: ${playerId}`,
      `طريقة الدفع: ${method}`,
      instructions,
      "",
      "بعد التحويل سأرسل رقم العملية وصورة الإيصال هنا. أرجو تأكيد استلام الدفع قبل تنفيذ الشحن."
    ].join("\n");
    const url=waUrl(message);
    if(url==="#"){ $("#checkoutError").textContent="رقم واتساب المتجر غير مضبوط.";return; }
    window.open(url,"_blank","noopener");
    showToast("تم تجهيز طلبك. أرسل رسالة واتساب لإكماله.");
    closeCheckout();
  });

  const syncCatalogSearch = (value) => {
    const query = String(value || "");
    if ($("#gameSearch")) $("#gameSearch").value = query;
    if ($("#catalogSearch")) $("#catalogSearch").value = query;
    if ($("#clearSearch")) $("#clearSearch").hidden = !query;
    renderGames(query);
  };
  $("#gameSearch")?.addEventListener("input", (event) => syncCatalogSearch(event.target.value));
  $("#catalogSearch")?.addEventListener("input", (event) => syncCatalogSearch(event.target.value));
  $("#clearSearch")?.addEventListener("click", () => syncCatalogSearch(""));
  $("#searchForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    $("#topups")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) {
      event.preventDefault();
      $("#gameSearch")?.focus();
    }
  });

  const offers = C.offers || [];
  const dealsTrack = $("#dealsTrack");
  if (dealsTrack) {
    dealsTrack.innerHTML = offers.map((offer) => `
      <article class="deal-card reveal">
        <div class="deal-image">
          ${image(offer.banner, offer.game, "", "lazy")}
          <span class="deal-overline">KIMO SELECT</span>
        </div>
        <div class="deal-info"><span>${esc(offer.game)}</span><h3>${esc(offer.title || "شحن اللعبة")}</h3><p>${esc(offer.description || "اسأل عن الباقة المتاحة")}</p>
          <a class="button button-card" href="${esc(waUrl(offer.message))}" target="_blank" rel="noopener">استفسر الآن <span aria-hidden="true">↗</span></a>
        </div>
      </article>`).join("");
    attachImageFallbacks(dealsTrack);
  }
  $("#dealPrev")?.addEventListener("click", () => dealsTrack?.scrollBy({ left: -320, behavior: "smooth" }));
  $("#dealNext")?.addEventListener("click", () => dealsTrack?.scrollBy({ left: 320, behavior: "smooth" }));

  const cashNumber = C.payments?.etisalatCash?.number || "01151947558";
  if ($("#cashNumber")) $("#cashNumber").textContent = cashNumber;
  if ($("#instapayLink")) $("#instapayLink").href = C.payments?.instapay?.url || "#";
  if ($("#paymentNotice")) $("#paymentNotice").textContent = C.payments?.notice || "";
  const toast = (message) => {
    const node = $("#toast");
    if (!node) return;
    node.textContent = message;
    node.classList.add("is-visible");
    window.clearTimeout(node._timer);
    node._timer = window.setTimeout(() => node.classList.remove("is-visible"), 2300);
  };
  const showToast = toast;
  $("#copyCash")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(cashNumber);
      toast("تم نسخ رقم التحويل");
    } catch {
      const input = document.createElement("textarea");
      input.value = cashNumber;
      document.body.append(input);
      input.select();
      document.execCommand("copy");
      input.remove();
      toast("تم نسخ رقم التحويل");
    }
  });

  const menuToggle = $("#menuToggle");
  const mainNav = $("#mainNav");
  menuToggle?.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(open));
    mainNav?.classList.toggle("is-open", open);
  });
  mainNav?.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      mainNav.classList.remove("is-open");
      menuToggle?.setAttribute("aria-expanded", "false");
    }
  });

  const progress = $("#scrollProgress");
  let progressTicking = false;
  const updateProgress = () => {
    if (!progress || progressTicking) return;
    progressTicking = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const percent = max > 0 ? (window.scrollY / max) * 100 : 0;
      progress.style.width = `${percent}%`;
      progressTicking = false;
    });
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const observeReveal = (root = document) => {
    const nodes = $$(".reveal", root);
    if (reducedMotion || !("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries, io) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -48px 0px", threshold: 0.01 });
    nodes.forEach((node) => {
      // Critical content (game cards) is already marked is-visible at render time.
      // For remaining .reveal nodes, observe; also force-visible if already in viewport.
      const rect = node.getBoundingClientRect();
      const inView = rect.top < window.innerHeight + 48 && rect.bottom > -48;
      if (inView || node.closest("#topups")) {
        node.classList.add("is-visible");
      } else {
        observer.observe(node);
      }
    });
  };

  updateBrand();
  renderHero();
  renderGames();
  $("#year").textContent = new Date().getFullYear();
  observeReveal();
})();
