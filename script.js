/* ============================================================================
   Living AI Bot World — website behaviour (vanilla JavaScript, no dependencies)
   ----------------------------------------------------------------------------
   Reads window.LABW_CONFIG (config.js) and fills in:
   - price, pricing card, FAQ price and CTA copy
   - contact channels (empty ones are hidden), owner info, resources, links
   - bot roster with filters, search and detail dialog
   - demo screenshot gallery with filters and lightbox
   - inquiry form: mailto mode by default, optional JSON endpoint mode
   Also powers the floating navigation, FAQ accordion, reveal animations,
   counters, back-to-top button and toasts.
   ========================================================================== */
(function () {
  "use strict";

  var cfg = window.LABW_CONFIG || {};
  var doc = document;
  var html = doc.documentElement;

  /* ------------------------------------------------------------------ utils */
  var ESC_MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) { return ESC_MAP[ch]; });
  }
  function $(sel, root) { return (root || doc).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || doc).querySelectorAll(sel)); }
  function str(value) { return value == null ? "" : String(value).trim(); }
  function httpUrl(value) {
    var u = str(value);
    return /^https?:\/\/[^\s]+$/i.test(u) ? u : "";
  }
  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }
  var SVG_USE = function (id, cls) {
    return '<svg class="icon' + (cls ? " " + cls : "") + '" aria-hidden="true"><use href="#' + id + '"></use></svg>';
  };

  /* ------------------------------------------------------------------ toast */
  var toastTimer = null;
  function toast(message) {
    var el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove("is-visible"); }, 2600);
  }

  function copyText(text, okMessage) {
    function fallback() {
      try {
        var ta = doc.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.top = "-1000px";
        ta.style.opacity = "0";
        doc.body.appendChild(ta);
        ta.select();
        var ok = doc.execCommand("copy");
        doc.body.removeChild(ta);
        return ok;
      } catch (err) { return false; }
    }
    function finish(ok) {
      toast(ok ? (okMessage || "Copied to clipboard.") : "Copy failed — please select and copy manually.");
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(function () { finish(true); }, function () { finish(fallback()); });
    } else {
      finish(fallback());
    }
  }

  /* ------------------------------------------------------------------ dialogs */
  function syncDialogState() {
    html.classList.toggle("dialog-open", !!doc.querySelector("dialog[open]"));
  }
  function openDlg(dlg) {
    if (!dlg) return;
    if (typeof dlg.showModal === "function") {
      if (!dlg.open) { try { dlg.showModal(); } catch (err) { dlg.setAttribute("open", ""); } }
    } else {
      dlg.setAttribute("open", "");
    }
    syncDialogState();
  }
  function closeDlg(dlg) {
    if (!dlg) return;
    if (typeof dlg.close === "function" && dlg.open) { dlg.close(); }
    else { dlg.removeAttribute("open"); }
    syncDialogState();
  }

  /* ================================================================== SITE */
  function applySite() {
    var site = cfg.site || {};
    if (str(site.defaultTitle)) doc.title = str(site.defaultTitle);
    var yearEl = $("#year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  /* ================================================================ PRICING */
  function priceInfo() {
    var p = cfg.pricing || {};
    var amount = p.amount;
    var hasPrice = typeof amount === "number" && isFinite(amount) && amount > 0;
    var symbol = p.currencySymbol != null ? String(p.currencySymbol) : "";
    var text = hasPrice
      ? symbol + Number(amount).toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 })
      : (str(p.fallbackLabel) || "Contact for Pricing");
    return { hasPrice: hasPrice, text: text, p: p };
  }

  function applyPricing() {
    var info = priceInfo();
    var p = info.p;

    $$("[data-price]").forEach(function (el) { el.textContent = info.text; });

    var noteEl = $("[data-price-note]");
    if (noteEl) {
      var note = str(p.priceNote);
      noteEl.textContent = note;
      noteEl.hidden = !note;
    }

    var setText = function (sel, value) { var el = $(sel); if (el && str(value)) el.textContent = str(value); };
    setText("#pricing-eyebrow", p.eyebrow || "Pricing");
    setText("#pricing-heading", p.heading);
    setText("#pricing-lead", p.lead);
    setText("#price-product", p.productName);
    setText("[data-pricing-cta]", p.ctaLabel || "Contact Me for Payment");
    setText("#pricing-fine", p.finePrint);

    var includes = $("#price-includes");
    if (includes && Array.isArray(p.includes) && p.includes.length) {
      includes.innerHTML = p.includes.map(function (item) {
        return "<li>" + SVG_USE("i-check") + "<span>" + esc(item) + "</span></li>";
      }).join("");
    }

    var ask = $("#pricing-ask");
    if (ask && Array.isArray(p.askAbout) && p.askAbout.length) {
      ask.innerHTML = p.askAbout.map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("");
    }

    /* secondary action: direct email with the payment question prefilled */
    var alt = $("#pricing-alt");
    if (alt) {
      alt.innerHTML = "";
      var email = str((cfg.contact || {}).email);
      if (email) {
        var subject = (str(p.productName) || "Living AI Bot World") + " — pricing & payment";
        var body = str(p.prefillMessage) || "Hi! I'm interested in Living AI Bot World. Please send me the current price, payment methods, purchase instructions and access details.";
        var a = doc.createElement("a");
        a.className = "btn btn--ghost btn--sm";
        a.href = "mailto:" + email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
        a.innerHTML = SVG_USE("i-mail") + "<span>Email me directly</span>";
        alt.appendChild(a);
      }
    }
  }

  /* ================================================================== OWNER */
  function applyOwner() {
    var o = cfg.owner || {};
    var nameEl = $("#owner-name");
    var roleEl = $("#owner-role");
    var locEl = $("#owner-location");
    var avatar = $("#owner-avatar");
    if (nameEl && str(o.name)) nameEl.textContent = str(o.name);
    if (roleEl && str(o.role)) roleEl.textContent = str(o.role);
    if (locEl && str(o.location)) locEl.textContent = str(o.location);
    if (avatar) {
      var photo = str(o.photo);
      var safePhoto = /^https?:\/\//i.test(photo) || /^[\w./-]+$/.test(photo) ? photo : "";
      if (safePhoto) {
        avatar.innerHTML = '<img src="' + esc(safePhoto) + '" alt="">';
      } else if (str(o.initials)) {
        avatar.textContent = str(o.initials).slice(0, 3);
      }
    }
  }

  /* ================================================================ CHANNELS */
  function handleFromUrl(url) {
    var m = str(url).match(/@([A-Za-z0-9_.-]+)/);
    return m ? "@" + m[1] : "";
  }

  /* Returns an ordered list of verified, non-empty public contact channels. */
  function buildChannels() {
    var c = cfg.contact || {};
    var site = cfg.site || {};
    var list = [];

    var email = str(c.email);
    if (email && email.indexOf("@") > 0) {
      list.push({ key: "email", icon: "i-mail", label: "Email", sub: email, href: "mailto:" + email, color: "#60a5fa", wide: true, external: false });
    }

    var phoneDisplay = str(c.phoneDisplay);
    var phoneHref = str(c.phoneHref);
    if (!/^tel:/i.test(phoneHref) && phoneDisplay) {
      var digits = phoneDisplay.replace(/[^\d+]/g, "");
      phoneHref = digits ? "tel:" + digits : "";
    }
    if ((phoneDisplay || phoneHref) && /^tel:/i.test(phoneHref)) {
      list.push({ key: "phone", icon: "i-phone", label: "Phone", sub: phoneDisplay || phoneHref.replace(/^tel:/i, ""), href: phoneHref, color: "#34d399", external: false });
    }

    function addExternal(key, icon, label, url, sub, color) {
      var u = httpUrl(url);
      if (!u) return;
      list.push({ key: key, icon: icon, label: label, sub: sub || u.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, ""), href: u, color: color, external: true });
    }

    addExternal("facebook", "i-facebook", "Facebook", c.facebook, "Facebook profile", "#5b9bff");
    addExternal("messenger", "i-messenger", "Messenger", c.messenger, "Chat on Messenger", "#7c9cff");
    addExternal("tiktok", "i-tiktok", "TikTok", c.tiktok, handleFromUrl(c.tiktok) || "TikTok", "#22d3ee");
    addExternal("youtube", "i-youtube", "YouTube", c.youtube, handleFromUrl(c.youtube) || "YouTube channel", "#fb7185");
    addExternal("whop", "i-briefcase", "Whop", c.whop, handleFromUrl(c.whop) ? "whop.com/" + handleFromUrl(c.whop) : "Whop profile", "#fbbf24");
    addExternal("linkedin", "i-linkedin", "LinkedIn", c.linkedin, "LinkedIn profile", "#38bdf8");
    addExternal("portfolio", "i-globe", "Portfolio", c.portfolio, "Portfolio website", "#a78bfa");
    addExternal("website", "i-globe", "Official website", site.publicUrl, "", "#22d3ee");

    if (Array.isArray(c.extra)) {
      c.extra.forEach(function (item, i) {
        if (!item) return;
        addExternal("extra-" + i, "i-external", str(item.label) || "Link", item.url, str(item.sub) || "", "#94a3b8");
      });
    }
    return list;
  }

  function renderContactChannels(channels) {
    var host = $("#contact-channels");
    if (!host) return;
    var staticNote = $(".contact-card__note");
    if (!channels.length) {
      /* every public channel is empty in config.js: keep the column honest */
      host.innerHTML = '<p class="contact-card__note" style="margin-top:0">' +
        SVG_USE("i-info") +
        "<span>No public contact channels are configured yet. Add an email, phone number or social link in <code>config.js</code> and the buttons will appear here automatically.</span></p>";
      host.style.display = "block";
      if (staticNote) staticNote.style.display = "none";
      return;
    }
    host.style.display = "";
    if (staticNote) staticNote.style.display = "";
    host.innerHTML = channels.map(function (ch) {
      var attrs = ch.external ? ' target="_blank" rel="noopener noreferrer"' : "";
      var title = ch.label + ": " + ch.sub + (ch.external ? " (opens in a new tab)" : "");
      return '<a class="channel' + (ch.wide ? " channel--wide" : "") + '" style="--c:' + esc(ch.color) + '" href="' + esc(ch.href) + '"' + attrs +
        ' title="' + esc(title) + '" data-channel="' + esc(ch.key) + '">' +
        '<span class="channel__icon">' + SVG_USE(ch.icon) + "</span>" +
        '<span class="channel__text"><b>' + esc(ch.label) + "</b><span>" + esc(ch.sub) + "</span></span>" +
        "</a>";
    }).join("");
  }

  function renderCreatorLinks(channels) {
    var host = $("#creator-links");
    if (!host) return;
    var external = channels.filter(function (ch) { return ch.external; });
    if (!external.length) {
      var wrap = host.closest(".creator-links");
      if (wrap) wrap.hidden = true;
      return;
    }
    host.innerHTML = external.map(function (ch) {
      return '<a class="pill-link" href="' + esc(ch.href) + '" target="_blank" rel="noopener noreferrer" title="' + esc(ch.label + " — opens in a new tab") + '">' +
        SVG_USE(ch.icon) + "<span>" + esc(ch.label) + "</span>" + SVG_USE("i-external", "icon--ext") + "</a>";
    }).join("");
  }

  function renderFooterContact(channels) {
    var host = $("#footer-contact");
    if (!host) return;
    if (!channels.length) {
      var col = host.closest(".footer__col");
      if (col) col.hidden = true;
      return;
    }
    host.innerHTML = channels.map(function (ch) {
      var attrs = ch.external ? ' target="_blank" rel="noopener noreferrer"' : "";
      var text = ch.key === "email" || ch.key === "phone" ? ch.sub : ch.label;
      return '<a href="' + esc(ch.href) + '"' + attrs + ' title="' + esc(ch.label + ": " + ch.sub) + '">' + SVG_USE(ch.icon) + "<span>" + esc(text) + "</span>" +
        (ch.external ? SVG_USE("i-external", "icon--ext") : "") + "</a>";
    }).join("");
  }

  /* ================================================================ RESOURCES */
  var RESOURCE_ICONS = ["i-code", "i-film", "i-youtube", "i-search"];

  function renderResources() {
    var host = $("#resources-grid");
    var resources = Array.isArray(cfg.resources) ? cfg.resources : [];
    if (host) {
      host.innerHTML = resources.map(function (r, i) {
        var url = httpUrl(r && r.url);
        if (!r || !url) return "";
        return '<article class="resource-card" data-reveal>' +
          '<div class="resource-card__top">' +
            '<span class="resource-card__icon">' + SVG_USE(RESOURCE_ICONS[i % RESOURCE_ICONS.length]) + "</span>" +
            '<span class="badge" title="Licence">' + esc(r.license || "See repo") + "</span>" +
          "</div>" +
          "<h3>" + esc(r.title || "Resource") + "</h3>" +
          (r.source ? '<p class="resource-card__source">' + esc(r.source) + "</p>" : "") +
          '<p class="resource-card__desc">' + esc(r.description || "") + "</p>" +
          (r.status ? '<p class="resource-card__status">' + SVG_USE("i-info") + "<span>" + esc(r.status) + "</span></p>" : "") +
          (r.note ? '<p class="resource-card__note">' + esc(r.note) + "</p>" : "") +
          '<a class="resource-card__link" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">Open resource ' + SVG_USE("i-external") + "</a>" +
        "</article>";
      }).join("");
    }

    var footer = $("#footer-resources");
    if (footer) {
      footer.innerHTML = resources.map(function (r) {
        var url = httpUrl(r && r.url);
        if (!r || !url) return "";
        return '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + SVG_USE("i-code") +
          "<span>" + esc(r.title || "Resource") + "</span>" + SVG_USE("i-external", "icon--ext") + "</a>";
      }).join("");
    }
  }

  /* =================================================================== BOTS */
  var CATS = {
    leadership: { label: "Leadership", order: 1 },
    creative: { label: "Creative", order: 2 },
    quality: { label: "Quality", order: 3 },
    tech: { label: "Tech & Dev", order: 4 },
    city: { label: "City Life", order: 5 },
    interface: { label: "Assistant", order: 6 }
  };
  var botState = { filter: "all", query: "" };
  var botById = {};

  function botCatLabel(cat) { return (CATS[cat] && CATS[cat].label) || cat || "Bot"; }

  function botBadge(bot, long) {
    if (bot.release === "preview") {
      return '<span class="badge badge--preview">' + (long ? "v9.3 preview · in development" : "v9.3 preview") + "</span>";
    }
    return '<span class="badge badge--live">In v9.0</span>';
  }

  function initBots() {
    var bots = Array.isArray(cfg.bots) ? cfg.bots.slice() : [];
    bots.forEach(function (b) { if (b && b.id) botById[b.id] = b; });

    var filterHost = $("#bot-filters");
    var grid = $("#bots-grid");
    var search = $("#bot-search");
    var empty = $("#bots-empty");
    var countEl = $("#bots-count");
    if (!filterHost || !grid) return;

    var v90 = bots.filter(function (b) { return b.release !== "preview"; }).length;
    var prev = bots.length - v90;

    var chips = [
      { key: "all", label: "All", count: bots.length, cls: "" },
      { key: "release:v9.0", label: "In v9.0", count: v90, cls: "" },
      { key: "release:preview", label: "v9.3 preview", count: prev, cls: "chip--preview" }
    ];
    Object.keys(CATS).sort(function (a, b) { return CATS[a].order - CATS[b].order; }).forEach(function (cat) {
      var n = bots.filter(function (b) { return b.cat === cat; }).length;
      if (n > 0) chips.push({ key: "cat:" + cat, label: CATS[cat].label, count: n, cls: cat === "interface" ? "chip--preview" : "" });
    });

    filterHost.innerHTML = chips.map(function (c) {
      return '<button type="button" class="chip' + (c.cls ? " " + c.cls : "") + '" data-filter="' + esc(c.key) + '" aria-pressed="' + (c.key === botState.filter) + '">' +
        esc(c.label) + ' <span class="chip__count">' + c.count + "</span></button>";
    }).join("");

    function matches(bot) {
      var f = botState.filter;
      if (f === "release:v9.0" && bot.release === "preview") return false;
      if (f === "release:preview" && bot.release !== "preview") return false;
      if (f.indexOf("cat:") === 0 && bot.cat !== f.slice(4)) return false;
      var q = botState.query;
      if (!q) return true;
      var hay = [bot.name, bot.role, bot.room, bot.blurb, bot.example, bot.availability, botCatLabel(bot.cat), (bot.skills || []).join(" ")]
        .join(" ").toLowerCase();
      return q.split(/\s+/).every(function (token) { return hay.indexOf(token) !== -1; });
    }

    function cardHtml(bot) {
      var isPrev = bot.release === "preview";
      var accent = esc(bot.accent || "#22d3ee");
      var tags = (bot.skills || []).slice(0, 4).map(function (s) { return '<span class="tag">' + esc(s) + "</span>"; }).join("");
      var dot = isPrev
        ? '<span class="dot" style="background:#a78bfa;box-shadow:0 0 8px rgba(167,139,250,.8)"></span>'
        : '<span class="dot dot--live"></span>';
      return '<button type="button" class="bot-card is-entering" style="--accent:' + accent + '" data-bot-id="' + esc(bot.id) + '" aria-haspopup="dialog" aria-label="' + esc(bot.name + " — " + bot.role + ". Open details.") + '">' +
        '<span class="bot-card__top">' +
          '<span class="bot-card__art"><img src="assets/bots/' + esc(bot.id) + '.png" width="76" height="76" loading="lazy" decoding="async" alt=""></span>' +
          '<span class="bot-card__badge">' + botBadge(bot, false) + '<span class="tag">' + esc(botCatLabel(bot.cat)) + "</span></span>" +
        "</span>" +
        '<span class="bot-card__name">' + esc(bot.name) + "</span>" +
        '<span class="bot-card__role">' + esc(bot.role) + "</span>" +
        '<span class="bot-card__tags">' + tags + "</span>" +
        '<span class="bot-card__example"><b>Example task</b><span>' + esc(bot.example) + "</span></span>" +
        '<span class="bot-card__foot">' +
          '<span class="bot-card__status">' + dot + (isPrev ? "In development" : "Shipped in v9.0") + "</span>" +
          '<span class="bot-card__more">Details ' + SVG_USE("i-arrow-right") + "</span>" +
        "</span>" +
      "</button>";
    }

    function renderBots() {
      var list = bots.filter(matches);
      grid.innerHTML = list.map(cardHtml).join("");
      if (empty) empty.hidden = list.length > 0;
      if (countEl) {
        var total = bots.length;
        if (list.length === total) countEl.textContent = "Showing all " + total + " bot profiles.";
        else if (list.length === 0) countEl.textContent = "No bot profiles match.";
        else countEl.textContent = "Showing " + list.length + " of " + total + " bot profiles" + (botState.query ? " for “" + botState.query + "”" : "") + ".";
      }
      $$(".chip", filterHost).forEach(function (chip) {
        chip.setAttribute("aria-pressed", String(chip.getAttribute("data-filter") === botState.filter));
      });
    }

    filterHost.addEventListener("click", function (e) {
      var chip = e.target.closest ? e.target.closest(".chip") : null;
      if (!chip) return;
      botState.filter = chip.getAttribute("data-filter") || "all";
      renderBots();
    });

    if (search) {
      search.addEventListener("input", function () {
        botState.query = str(search.value).toLowerCase().replace(/\s+/g, " ");
        renderBots();
      });
    }

    grid.addEventListener("click", function (e) {
      var card = e.target.closest ? e.target.closest(".bot-card") : null;
      if (!card) return;
      openBotModal(card.getAttribute("data-bot-id"));
    });

    renderBots();
  }

  function openBotModal(id) {
    var bot = botById[id];
    var dlg = $("#bot-modal");
    if (!bot || !dlg) return;
    var isPrev = bot.release === "preview";
    dlg.style.setProperty("--accent", bot.accent || "#22d3ee");

    var art = $("#bot-modal-art");
    if (art) art.innerHTML = '<img src="assets/bots/' + esc(bot.id) + '.png" width="96" height="96" alt="">';
    var badges = $("#bot-modal-badges");
    if (badges) badges.innerHTML = botBadge(bot, true) + '<span class="tag">' + esc(botCatLabel(bot.cat)) + "</span>";
    var name = $("#bot-modal-name"); if (name) name.textContent = bot.name;
    var role = $("#bot-modal-role"); if (role) role.textContent = bot.role;
    var room = $("#bot-modal-room");
    if (room) room.textContent = (bot.room ? "Home base: " + bot.room : "") + (isPrev ? " · v9.3 preview" : "");
    var blurb = $("#bot-modal-blurb"); if (blurb) blurb.textContent = bot.blurb || "";
    var skills = $("#bot-modal-skills");
    if (skills) skills.innerHTML = (bot.skills || []).map(function (s) { return '<span class="tag">' + esc(s) + "</span>"; }).join("");
    var example = $("#bot-modal-example"); if (example) example.textContent = bot.example || "";
    var avail = $("#bot-modal-availability"); if (avail) avail.textContent = bot.availability || "";

    var ask = $("#bot-modal-ask");
    if (ask) ask.setAttribute("data-bot-id", bot.id);

    openDlg(dlg);
  }

  /* ================================================================== DEMOS */
  var DEMO_CATS = { workspace: "Workspace & Team", studio: "Video & Voice", control: "Approvals & Admin", mobile: "Mobile" };
  var demoState = { filter: "all", lightboxList: [], lightboxPos: 0 };

  function demoBadgeClass(tag) {
    if (/qa capture/i.test(tag)) return "badge--partial";
    if (/v9\.3|preview|development/i.test(tag)) return "badge--preview";
    if (/390×844/.test(tag)) return "badge--partial";
    return "badge--live";
  }

  function initDemos() {
    var demos = Array.isArray(cfg.demos) ? cfg.demos : [];
    var grid = $("#demo-grid");
    var filterHost = $("#demo-filters");
    var empty = $("#demo-empty");
    if (!grid) return;

    /* category chips with counts in config order */
    var catOrder = [];
    demos.forEach(function (d) { if (d && d.cat && catOrder.indexOf(d.cat) === -1) catOrder.push(d.cat); });
    if (filterHost) {
      var chips = [{ key: "all", label: "All", count: demos.length }];
      catOrder.forEach(function (cat) {
        chips.push({ key: cat, label: DEMO_CATS[cat] || cat, count: demos.filter(function (d) { return d.cat === cat; }).length });
      });
      filterHost.innerHTML = chips.map(function (c) {
        return '<button type="button" class="chip" data-demo-filter="' + esc(c.key) + '" aria-pressed="' + (c.key === "all") + '">' +
          esc(c.label) + ' <span class="chip__count">' + c.count + "</span></button>";
      }).join("");
    }

    grid.innerHTML = demos.map(function (d, i) {
      if (!d) return "";
      var contain = d.fit === "contain";
      var wide = !contain && d.w && d.h && (d.w / d.h) >= 1.35;
      var cls = "demo-card" + (wide ? " demo-card--span2" : "") + (contain ? " demo-card--contain" : "");
      return '<button type="button" class="' + cls + '" data-demo-index="' + i + '" data-cat="' + esc(d.cat || "") + '" aria-haspopup="dialog" aria-label="' + esc("Open preview: " + d.title + " (" + d.tag + ")") + '">' +
        '<span class="demo-card__media"><img src="' + esc(d.img) + '" width="' + esc(d.w || 800) + '" height="' + esc(d.h || 600) + '" loading="lazy" decoding="async" alt=""></span>' +
        '<span class="demo-card__shade"></span>' +
        '<span class="demo-card__tag">' + esc(d.tag || "") + "</span>" +
        '<span class="demo-card__body"><span class="demo-card__title">' + esc(d.title) + '</span><span class="demo-card__hint">' + SVG_USE("i-search") + "</span></span>" +
      "</button>";
    }).join("");

    function applyDemoFilter() {
      var visible = 0;
      $$(".demo-card", grid).forEach(function (card) {
        var show = demoState.filter === "all" || card.getAttribute("data-cat") === demoState.filter;
        card.classList.toggle("is-hidden", !show);
        if (show) visible++;
      });
      if (empty) empty.hidden = visible > 0;
      if (filterHost) {
        $$(".chip", filterHost).forEach(function (chip) {
          chip.setAttribute("aria-pressed", String(chip.getAttribute("data-demo-filter") === demoState.filter));
        });
      }
    }

    if (filterHost) {
      filterHost.addEventListener("click", function (e) {
        var chip = e.target.closest ? e.target.closest(".chip") : null;
        if (!chip) return;
        demoState.filter = chip.getAttribute("data-demo-filter") || "all";
        applyDemoFilter();
      });
    }

    grid.addEventListener("click", function (e) {
      var card = e.target.closest ? e.target.closest(".demo-card") : null;
      if (!card) return;
      openLightbox(parseInt(card.getAttribute("data-demo-index"), 10));
    });

    function visibleIndexes() {
      return $$(".demo-card", grid).filter(function (c) { return !c.classList.contains("is-hidden"); })
        .map(function (c) { return parseInt(c.getAttribute("data-demo-index"), 10); });
    }

    function paintLightbox() {
      var list = demoState.lightboxList;
      var idx = list[demoState.lightboxPos];
      var d = demos[idx];
      if (!d) return;
      var img = $("#lightbox-img");
      if (img) { img.src = d.img; img.alt = d.title + " — " + (d.tag || "product screenshot"); }
      var tag = $("#lightbox-tag");
      if (tag) { tag.className = "badge " + demoBadgeClass(d.tag || ""); tag.textContent = d.tag || "Preview"; }
      var title = $("#lightbox-title"); if (title) title.textContent = d.title;
      var cap = $("#lightbox-caption"); if (cap) cap.textContent = d.caption || "";
      var count = $("#lightbox-count");
      if (count) count.textContent = "Preview " + (demoState.lightboxPos + 1) + " of " + list.length + " · QA screenshot from the local build";
      var prev = $("#lightbox-prev");
      var next = $("#lightbox-next");
      if (prev) prev.disabled = demoState.lightboxPos <= 0;
      if (next) next.disabled = demoState.lightboxPos >= list.length - 1;
    }

    function stepLightbox(delta) {
      var pos = demoState.lightboxPos + delta;
      if (pos < 0 || pos >= demoState.lightboxList.length) return;
      demoState.lightboxPos = pos;
      paintLightbox();
    }

    function openLightbox(index) {
      var list = visibleIndexes();
      var pos = list.indexOf(index);
      if (pos === -1) { list = demos.map(function (_, i) { return i; }); pos = index; }
      demoState.lightboxList = list;
      demoState.lightboxPos = pos;
      paintLightbox();
      openDlg($("#lightbox"));
    }

    var prevBtn = $("#lightbox-prev");
    var nextBtn = $("#lightbox-next");
    if (prevBtn) prevBtn.addEventListener("click", function () { stepLightbox(-1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { stepLightbox(1); });

    var lb = $("#lightbox");
    if (lb) {
      lb.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") { e.preventDefault(); stepLightbox(-1); }
        else if (e.key === "ArrowRight") { e.preventDefault(); stepLightbox(1); }
      });
    }

    applyDemoFilter();
  }

  /* =================================================================== FORM */
  var lastMailto = null;

  function initForm() {
    var form = $("#inquiry-form");
    if (!form) return;
    var nameInput = $("#inq-name");
    var contactInput = $("#inq-contact");
    var productSel = $("#inq-product");
    var messageInput = $("#inq-message");
    var counter = $("#inq-count");
    var errorEl = $("#inq-error");
    var submitBtn = $("#inq-submit");
    var modeEl = $("#inq-mode");
    var resultEl = $("#inq-result");
    var fcfg = cfg.form || {};
    var email = str((cfg.contact || {}).email);
    var endpoint = str(fcfg.endpoint);

    /* products */
    var products = Array.isArray(fcfg.products) && fcfg.products.length ? fcfg.products.slice() : ["Living AI Bot World", "Other question"];
    if (productSel) {
      productSel.innerHTML = products.map(function (p) { return '<option value="' + esc(p) + '">' + esc(p) + "</option>"; }).join("");
      if (str(fcfg.defaultProduct) && products.indexOf(str(fcfg.defaultProduct)) !== -1) productSel.value = str(fcfg.defaultProduct);
    }

    /* mode line — always honest about what the button will do */
    if (modeEl) {
      if (endpoint) {
        modeEl.textContent = "Connected mode: Send Inquiry sends your message to the configured form service and reports its response.";
      } else if (email) {
        modeEl.textContent = "Email-app mode: this page has no message service connected. Send Inquiry opens your own email app with the message ready — nothing is sent from this website until you press Send there.";
      } else {
        modeEl.textContent = "Not connected yet: no message service or recipient email is configured, so this form cannot send anything.";
      }
    }

    function updateCount() {
      if (counter && messageInput) counter.textContent = String(messageInput.value.length);
    }
    updateCount();

    function clearError() {
      if (errorEl) { errorEl.hidden = true; errorEl.textContent = ""; }
    }
    function clearInvalid() {
      $$(".field.is-invalid", form).forEach(function (f) { f.classList.remove("is-invalid"); });
      $$("[aria-invalid]", form).forEach(function (el) { el.removeAttribute("aria-invalid"); });
    }
    function markInvalid(input) {
      var field = input.closest ? input.closest(".field") : null;
      if (field) field.classList.add("is-invalid");
      input.setAttribute("aria-invalid", "true");
    }

    function selectProduct(name) {
      if (!productSel || !name) return;
      var exists = Array.prototype.some.call(productSel.options, function (o) { return o.value === name; });
      if (!exists) {
        var opt = doc.createElement("option");
        opt.value = name;
        opt.textContent = name;
        productSel.appendChild(opt);
      }
      productSel.value = name;
    }

    function prefill(kind, bot) {
      var p = cfg.pricing || {};
      if (kind === "pricing") {
        selectProduct(str(p.prefillProduct) || "Living AI Bot World — pricing & payment");
        if (messageInput && !messageInput.value.trim()) {
          messageInput.value = str(p.prefillMessage) || "Hi! I'm interested in Living AI Bot World. Please send me the current price, payment methods, purchase instructions and access details.";
        }
      } else if (bot) {
        selectProduct(str(fcfg.defaultProduct) || "Living AI Bot World");
        if (messageInput && !messageInput.value.trim()) {
          messageInput.value = "Hi! I'm interested in Living AI Bot World — specifically the " + bot.name + " (" + bot.role + "). Could you tell me more about it?";
        }
      }
      updateCount();
      clearError();
    }

    /* prefill triggers (e.g. the pricing "Contact Me for Payment" button) */
    $$("[data-prefill]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        prefill(btn.getAttribute("data-prefill"));
        if (nameInput) {
          window.setTimeout(function () { try { nameInput.focus({ preventScroll: true }); } catch (err) { nameInput.focus(); } }, prefersReducedMotion() ? 0 : 420);
        }
      });
    });

    /* input listeners */
    if (messageInput) messageInput.addEventListener("input", function () { updateCount(); clearError(); });
    [nameInput, contactInput].forEach(function (input) {
      if (!input) return;
      input.addEventListener("input", function () {
        var field = input.closest ? input.closest(".field") : null;
        if (field) field.classList.remove("is-invalid");
        input.removeAttribute("aria-invalid");
        clearError();
      });
    });

    function validate() {
      var errors = [];
      clearInvalid();
      var firstInvalid = null;
      if (!nameInput || nameInput.value.trim().length < 2) {
        errors.push("Please enter your name.");
        if (nameInput) { markInvalid(nameInput); firstInvalid = firstInvalid || nameInput; }
      }
      var contactVal = contactInput ? contactInput.value.trim() : "";
      if (contactVal.length < 3) {
        errors.push("Please add an email address or another way to reach you.");
        if (contactInput) { markInvalid(contactInput); firstInvalid = firstInvalid || contactInput; }
      }
      if (!messageInput || messageInput.value.trim().length < 2) {
        errors.push("Please write a short message.");
        if (messageInput) { markInvalid(messageInput); firstInvalid = firstInvalid || messageInput; }
      }
      if (errors.length) {
        if (errorEl) { errorEl.textContent = errors.join(" "); errorEl.hidden = false; }
        if (firstInvalid) firstInvalid.focus();
        return null;
      }
      return {
        name: nameInput.value.trim(),
        contact: contactVal,
        product: productSel ? productSel.value : products[0],
        message: messageInput.value.trim()
      };
    }

    function ownerFirstName() {
      var n = str((cfg.owner || {}).name);
      return n ? n.split(/\s+/)[0] : "there";
    }

    function compose(data, recipient) {
      var subject = "Website inquiry from " + data.name + " — " + (data.product || "Living AI Bot World");
      var body = [
        "Hi " + ownerFirstName() + ",",
        "",
        data.message,
        "",
        "—",
        "Name: " + data.name,
        "Preferred contact: " + data.contact,
        "Interested in: " + data.product,
        "",
        "Sent from the Living AI Bot World website contact form."
      ].join("\n");
      return {
        subject: subject,
        body: body,
        plain: (recipient ? "To: " + recipient + "\n" : "") + "Subject: " + subject + "\n\n" + body,
        url: "mailto:" + String(recipient || "").replace(/\+/g, "%2B") + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body)
      };
    }

    function launchMailto(url) {
      try {
        var a = doc.createElement("a");
        a.href = url;
        a.style.display = "none";
        a.setAttribute("data-mailto-trigger", "");
        doc.body.appendChild(a);
        a.click();
        window.setTimeout(function () { if (a.parentNode) a.parentNode.removeChild(a); }, 600);
        return true;
      } catch (err) { return false; }
    }

    function showResult(kind, htmlContent) {
      if (!resultEl) return;
      resultEl.className = "form-result is-" + kind;
      resultEl.innerHTML = htmlContent;
      resultEl.hidden = false;
    }

    /* action buttons inside the mailto result note */
    if (resultEl) {
      resultEl.addEventListener("click", function (e) {
        var btn = e.target.closest ? e.target.closest("[data-action]") : null;
        if (!btn) return;
        var action = btn.getAttribute("data-action");
        if (action === "retry-mailto" && lastMailto) {
          launchMailto(lastMailto.url);
          toast("Email app opened again — nothing is sent until you press Send there.");
        } else if (action === "copy-message" && lastMailto) {
          copyText(lastMailto.plain, "Message copied — paste it into an email or chat.");
        } else if (action === "copy-email" && lastMailto) {
          copyText(lastMailto.email, "Email address copied.");
        }
      });
    }

    function buildMailtoResult(data, recipient, mailtoObj) {
      var opened = launchMailto(mailtoObj.url);
      lastMailto = { url: mailtoObj.url, plain: mailtoObj.plain, email: recipient };
      var actions = '<div class="form-result__actions">' +
        '<button type="button" class="btn btn--ghost btn--sm" data-action="retry-mailto">' + SVG_USE("i-mail") + "<span>Open email app again</span></button>" +
        '<button type="button" class="btn btn--ghost btn--sm" data-action="copy-message">' + SVG_USE("i-copy") + "<span>Copy message</span></button>" +
        '<button type="button" class="btn btn--ghost btn--sm" data-action="copy-email">' + SVG_USE("i-copy") + "<span>Copy email address</span></button>" +
        "</div>";
      showResult("warn",
        "<strong>" + (opened ? "Your email app should open now — nothing has been sent yet." : "Your email app could not be opened automatically — nothing has been sent.") + "</strong> " +
        "This website has no message service connected, so it cannot send the inquiry itself. Press <em>Send</em> in your own email app to reach <code>" + esc(recipient) + "</code>, or copy the ready-made message below and send it from any email or chat app." +
        actions);
    }

    /* submit */
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      clearError();
      var data = validate();
      if (!data) return;

      if (!endpoint) {
        if (!email) {
          lastMailto = null;
          showResult("err", "<strong>Nothing was sent — this form is not connected yet.</strong> No message service or recipient email is configured, so the inquiry cannot leave this page. Please use a contact button (if one is shown) or try again once the site owner has added an email in <code>config.js</code>.");
          return;
        }
        var mailtoObj = compose(data, email);
        buildMailtoResult(data, email, mailtoObj);
        return;
      }

      /* optional endpoint mode: report only what really happened */
      submitBtn.disabled = true;
      var label = submitBtn.querySelector("span");
      var oldLabel = label ? label.textContent : "Send Inquiry";
      if (label) label.textContent = "Sending…";
      lastMailto = null;

      fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(data)
      }).then(function (res) {
        return res.text().then(function (text) { return { ok: res.ok, status: res.status, text: text }; });
      }).then(function (r) {
        var detail = "";
        if (r.text) {
          try {
            var parsed = JSON.parse(r.text);
            detail = str(parsed && (parsed.message || parsed.error || parsed.detail));
          } catch (err) { detail = str(r.text); }
          if (detail.length > 240) detail = detail.slice(0, 240) + "…";
        }
        if (r.ok) {
          showResult("ok", "<strong>The form service accepted your inquiry (HTTP " + r.status + ").</strong> " +
            (detail ? "Service response: <code>" + esc(detail) + "</code>. " : "") +
            "That is the service's confirmation that it received the message — the creator will follow up through the contact details you supplied.");
        } else {
          showResult("err", "<strong>The form service responded with HTTP " + r.status + " — your inquiry was not accepted.</strong> " +
            (detail ? "Response: <code>" + esc(detail) + "</code>. " : "") +
            "Nothing was confirmed as sent. Please try again later" + (email ? " or email <a href=\"mailto:" + esc(email) + "\">" + esc(email) + "</a> directly." : "."));
        }
      }).catch(function () {
        showResult("err", "<strong>Could not reach the form service.</strong> Nothing was confirmed as sent. Check your connection and try again" +
          (email ? ", or email <a href=\"mailto:" + esc(email) + "\">" + esc(email) + "</a> directly." : "."));
      }).then(function () {
        submitBtn.disabled = false;
        if (label) label.textContent = oldLabel;
      });
    });

    /* expose prefill for the bot dialog */
    window.LABW_SITE = window.LABW_SITE || {};
    window.LABW_SITE.prefill = prefill;
  }

  /* ==================================================================== FAQ */
  function initFaq() {
    var list = $("#faq-list");
    if (!list) return;
    list.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest(".faq-q") : null;
      if (!btn) return;
      var item = btn.closest(".faq-item");
      if (!item) return;
      var isOpen = item.classList.contains("is-open");
      $$(".faq-item.is-open", list).forEach(function (other) {
        if (other !== item) {
          other.classList.remove("is-open");
          var q = $(".faq-q", other);
          if (q) q.setAttribute("aria-expanded", "false");
        }
      });
      item.classList.toggle("is-open", !isOpen);
      btn.setAttribute("aria-expanded", String(!isOpen));
    });
  }

  /* ==================================================================== NAV */
  function initNav() {
    var header = $("#site-nav");
    var toggle = $("#nav-toggle");
    var menu = $("#mobile-menu");
    var backdrop = $("#nav-backdrop");
    var progressBar = $("#scroll-progress-bar");
    var toTop = $("#to-top");
    var navLinks = $$(".nav__link");
    var tracked = ["features", "city", "bots", "demo", "pricing", "resources", "product", "faq", "contact"];
    var menuOpen = false;

    function setMenu(open) {
      if (!toggle || !menu) return;
      menuOpen = open;
      menu.hidden = !open;
      if (backdrop) backdrop.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      var use = toggle.querySelector("use");
      if (use) use.setAttribute("href", open ? "#i-close" : "#i-menu");
    }

    if (toggle) toggle.addEventListener("click", function () { setMenu(!menuOpen); });
    if (backdrop) backdrop.addEventListener("click", function () { setMenu(false); });
    if (menu) {
      menu.addEventListener("click", function (e) {
        var link = e.target.closest ? e.target.closest("a") : null;
        if (link) setMenu(false);
      });
    }
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menuOpen) { setMenu(false); if (toggle) toggle.focus(); }
    });
    window.addEventListener("resize", function () {
      if (menuOpen && window.innerWidth > 1180) setMenu(false);
    });

    function activeSection() {
      var y = window.pageYOffset || html.scrollTop || 0;
      var probe = 150;
      var current = "";
      for (var i = 0; i < tracked.length; i++) {
        var sec = doc.getElementById(tracked[i]);
        if (!sec) continue;
        if (sec.getBoundingClientRect().top + y - probe <= y) current = tracked[i];
      }
      return current;
    }

    function update() {
      var y = window.pageYOffset || html.scrollTop || 0;
      var max = (doc.documentElement.scrollHeight - window.innerHeight);
      var pct = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0;
      if (progressBar) progressBar.style.width = pct + "%";
      if (header) header.classList.toggle("is-scrolled", y > 10);
      if (toTop) toTop.hidden = y < 720;

      var current = activeSection();
      if (y < 320) current = "";
      /* at the very bottom the last tracked section (contact) may not be in the top nav: clear it */
      navLinks.forEach(function (link) {
        var id = (link.getAttribute("href") || "").replace(/^#/, "");
        link.classList.toggle("is-active", id === current);
        if (id === current) link.setAttribute("aria-current", "true"); else link.removeAttribute("aria-current");
      });
    }

    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () { ticking = false; update(); });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();

    if (toTop) {
      toTop.addEventListener("click", function () {
        try { window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" }); }
        catch (err) { window.scrollTo(0, 0); }
      });
    }
  }

  /* ================================================================= REVEAL */
  function initReveal() {
    var els = $$("[data-reveal]");
    if (!els.length) return;
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    try {
      doc.body.classList.add("reveal-ready");
      var remaining = els.slice();
      function revealEl(el) {
        if (el.classList.contains("is-visible")) return;
        el.classList.add("is-visible");
        var i = remaining.indexOf(el);
        if (i !== -1) remaining.splice(i, 1);
        io.unobserve(el);
      }
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) { if (entry.isIntersecting) revealEl(entry.target); });
      }, { threshold: 0.02, rootMargin: "0px 0px -4% 0px" });
      els.forEach(function (el) { io.observe(el); });

      /* Scroll fallback: anything at or above the viewport's lower edge is shown,
         so fast scrolling or skipped observer callbacks can never leave content hidden. */
      function revealPass() {
        if (!remaining.length) return;
        var vh = window.innerHeight || html.clientHeight;
        remaining.slice().forEach(function (el) {
          var r = el.getBoundingClientRect();
          if (r.top < vh * 0.96) revealEl(el);
        });
      }
      window.addEventListener("scroll", revealPass, { passive: true });
      window.addEventListener("resize", revealPass);
      window.addEventListener("load", revealPass);
      revealPass();
    } catch (err) {
      doc.body.classList.remove("reveal-ready");
      els.forEach(function (el) { el.classList.add("is-visible"); });
    }
  }

  /* ================================================================ COUNTERS */
  function initCounters() {
    var els = $$("[data-count]");
    if (!els.length || prefersReducedMotion() || !("IntersectionObserver" in window)) return;
    function animate(el) {
      var target = parseInt(el.getAttribute("data-count"), 10);
      if (!isFinite(target) || target <= 1) return;
      var start = null;
      var duration = 1000;
      function frame(now) {
        if (start === null) start = now;
        var p = Math.min(1, (now - start) / duration);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(target * eased));
        if (p < 1) window.requestAnimationFrame(frame);
        else el.textContent = String(target);
      }
      window.requestAnimationFrame(frame);
    }
    try {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { io.unobserve(entry.target); animate(entry.target); }
        });
      }, { threshold: 0.5 });
      els.forEach(function (el) { io.observe(el); });
    } catch (err) { /* keep static numbers */ }
  }

  /* ================================================================= DIALOGS */
  function initDialogs() {
    $$("dialog").forEach(function (dlg) {
      dlg.addEventListener("click", function (e) { if (e.target === dlg) closeDlg(dlg); });
      dlg.addEventListener("close", syncDialogState);
      dlg.addEventListener("cancel", function () { window.setTimeout(syncDialogState, 0); });
    });
    doc.addEventListener("click", function (e) {
      var closer = e.target.closest ? e.target.closest("[data-close-dialog]") : null;
      if (closer) {
        var dlg = closer.closest("dialog");
        if (dlg) closeDlg(dlg);
      }
    });

    /* bot dialog: "Ask about this bot" prefills the inquiry form */
    var ask = $("#bot-modal-ask");
    if (ask) {
      ask.addEventListener("click", function () {
        var bot = botById[ask.getAttribute("data-bot-id")];
        if (bot && window.LABW_SITE && typeof window.LABW_SITE.prefill === "function") {
          window.LABW_SITE.prefill("bot", bot);
        }
        var nameInput = $("#inq-name");
        if (nameInput) {
          window.setTimeout(function () { try { nameInput.focus({ preventScroll: true }); } catch (err) { nameInput.focus(); } }, prefersReducedMotion() ? 0 : 420);
        }
      });
    }

    /* city map dialog */
    var openMap = $("#open-map");
    var mapDlg = $("#map-dialog");
    if (openMap && mapDlg) openMap.addEventListener("click", function () { openDlg(mapDlg); });
  }

  /* ==================================================================== INIT */
  function init() {
    var channels = buildChannels();
    applySite();
    applyPricing();
    applyOwner();
    renderContactChannels(channels);
    renderCreatorLinks(channels);
    renderFooterContact(channels);
    renderResources();
    initBots();
    initDemos();
    initForm();
    initFaq();
    initNav();
    initDialogs();
    initCounters();
    initReveal();
  }

  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", init);
  else init();
})();
