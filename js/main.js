/* ================================================================
   alvinxwang.com — behaviour.
   Each block is independent; delete one and the rest still runs.
   ================================================================ */
(function () {
  "use strict";

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  var SITE = window.SITE || { upcoming: [], works: [] };

  /* ---------- Reveal on scroll ----------
     revealScan() is called again after anything renders, so rows and
     cards built from data still fade in. */
  var revealScan;
  (function () {
    if (reduce || !("IntersectionObserver" in window)) {
      revealScan = function () { $$(".rv").forEach(function (el) { el.classList.add("on"); }); };
    } else {
      var obs = new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("on"); obs.unobserve(en.target); }
        });
      }, { threshold: .16 });
      revealScan = function () {
        $$(".rv").forEach(function (el) { if (!el.classList.contains("on")) obs.observe(el); });
      };
    }
    revealScan();
  })();

  /* ---------- Nav parks on scroll ---------- */
  (function () {
    var nav = $("#nav"); if (!nav) return;
    var hero = $("#hero");
    var onScroll = function () {
      var t = hero ? Math.max(120, hero.offsetHeight - 90) : 40;
      if (window.scrollY > t) nav.classList.add("stuck"); else nav.classList.remove("stuck");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  })();

  /* ---------- Nav collapse (narrow screens) ---------- */
  (function () {
    var nav = $("#nav"), toggle = $("#navToggle"), menu = $("#navMenu");
    if (!nav || !toggle || !menu) return;
    function close() { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    $$(".navlink", menu).forEach(function (a) { a.addEventListener("click", close); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) { close(); toggle.focus(); }
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 640) close(); }, { passive: true });
  })();

  /* ---------- Home: upcoming list + selected work index ---------- */
  (function () {
    var up = $("#upcomingList");
    if (up) {
      up.innerHTML = (SITE.upcoming || []).map(function (t) {
        return '<div class="up-i">' + esc(t) + "</div>";
      }).join("");
    }

    var host = $("#workIndex"); if (!host) return;
    var chips = { sm: "SM", creative: "Creative", cs: "CS" };
    var pages = { sm: "stage-management.html", creative: "creative.html", cs: "cs.html" };

    host.innerHTML = (SITE.works || []).map(function (w) {
      var line = [w.role, w.venue].filter(Boolean).join(" · ");
      var href = w.link ? w.link : (w.project && w.id ? "project.html?id=" + w.id : (pages[w.discipline] || ""));
      var chip = chips[w.discipline] ? '<span class="chip">' + chips[w.discipline] + "</span>" : "";
      var flag = w.status === "upcoming" ? '<span class="up">Upcoming</span>' : "";
      var tag = href ? "a" : "article";
      var attr = href ? ' href="' + esc(href) + '"' : "";
      return "<" + tag + ' class="row rv"' + attr + ">"
        + '<span class="yr">' + esc(w.year) + "</span>"
        + '<span class="ti">' + esc(w.title) + "</span>"
        + '<span class="end">' + flag + chip + '<span class="arr" aria-hidden="true">&rarr;</span></span>'
        + (line ? '<span class="rl">' + esc(line) + "</span>" : "")
        + "</" + tag + ">";
    }).join("");
    revealScan();
  })();

  /* ---------- Home: masthead photos cycling behind the type ---------- */
  (function () {
    var host = $("#mastPhotos"), hero = $("#hero");
    if (!host) return;

    var works = SITE.works || [];
    var picks = works.filter(function (w) { return w.hero && w.image; });
    if (!picks.length) picks = works.filter(function (w) { return w.featured && w.image; });
    if (!picks.length) { host.parentNode.removeChild(host); return; } /* no photos yet: plain dark masthead */

    host.innerHTML = picks.map(function (w) {
      return '<div class="mslide"><img src="' + esc(w.image) + '" alt="" decoding="async"></div>';
    }).join("") + '<div class="mast-scrim"></div>';

    var slides = $$(".mslide", host);
    $$("img", host).forEach(function (img) {
      if (img.complete && img.naturalWidth) img.classList.add("ld");
      else img.addEventListener("load", function () { img.classList.add("ld"); });
    });

    var i = 0;
    function show(n) {
      slides.forEach(function (s, k) { s.classList.toggle("on", k === n); });
      i = n;
    }
    show(0);
    if (reduce || slides.length < 2) return;

    var timer = null, seen = false;
    function start() { if (!timer && seen && !document.hidden) timer = setInterval(function () { show((i + 1) % slides.length); }, 5600); }
    function stop() { clearInterval(timer); timer = null; }

    if ("IntersectionObserver" in window && hero) {
      new IntersectionObserver(function (es) {
        es.forEach(function (en) { seen = en.isIntersecting; if (seen) start(); else stop(); });
      }, { threshold: .08 }).observe(hero);
    } else { seen = true; start(); }
    document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); else start(); });
  })();

  /* ---------- Home: featured sample work ---------- */
  (function () {
    var grid = $("#featGrid"), sec = $("#featured");
    if (!grid) return;
    var picks = (SITE.works || []).filter(function (w) { return w.featured; });
    if (!picks.length) { if (sec) sec.remove(); return; }

    var pages = { sm: "stage-management.html", creative: "creative.html", cs: "cs.html" };
    grid.innerHTML = picks.map(function (w) {
      var line = [w.role, w.venue].filter(Boolean).join(" · ");
      var alt = [w.title, line].filter(Boolean).join(" — ");
      var href = w.link ? w.link : (pages[w.discipline] || "");
      var shot = w.image
        ? '<img src="' + esc(w.image) + '" alt="' + esc(alt) + '" loading="lazy" decoding="async">'
        : '<span class="guide">Drop photo · ' + esc(w.title) + "</span>";
      var tag = href ? "a" : "article";
      var attr = href ? ' href="' + esc(href) + '"' : "";
      return "<" + tag + ' class="feat rv"' + attr + ">"
        + '<div class="shot">' + shot + "</div>"
        + '<div class="cap"><h3>' + esc(w.title) + "</h3>"
        + (line ? "<p>" + esc(line) + "</p>" : "") + "</div></" + tag + ">";
    }).join("");

    $$(".shot img", grid).forEach(function (img) {
      if (img.complete && img.naturalWidth) img.classList.add("ld");
      else img.addEventListener("load", function () { img.classList.add("ld"); });
    });
    revealScan();
  })();

  /* ---------- Home: dreamy bokeh on masthead click ---------- */
  (function () {
    var canvas = $("#fw"), hero = $("#hero");
    if (!canvas || !hero) return;
    var ctx = canvas.getContext("2d"); if (!ctx) return;
    var W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    function size() {
      W = hero.clientWidth; H = hero.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + "px"; canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    var soft = ["#F6E1B0", "#F3C9D6", "#C6D8F0", "#FFF4E0", "#E8C89A"];
    var motes = [], running = false, last = 0;
    function emit() {
      for (var i = 0; i < 100; i++) {
        var rr = Math.random();
        motes.push({
          x: W * 0.5 + (Math.random() - .5) * W * 0.94, y: H * 0.5 + (Math.random() - .5) * H * 0.72,
          vx: (Math.random() - .5) * 0.35, vy: -(0.05 + Math.random() * 0.38),
          life: 1, decay: 0.0022 + Math.random() * 0.0038, size: 1.5 + rr * rr * 7,
          color: soft[(Math.random() * soft.length) | 0], tw: Math.random() * 6.28, tws: 0.015 + Math.random() * 0.035
        });
      }
    }
    function loop(now) {
      var dt = Math.min((now - last) / 16.67, 2.4); last = now;
      ctx.clearRect(0, 0, W, H); ctx.globalCompositeOperation = "lighter";
      for (var i = motes.length - 1; i >= 0; i--) {
        var m = motes[i]; m.tw += m.tws * dt; m.vy *= 0.995;
        m.x += m.vx * dt + Math.sin(m.tw) * 0.3 * dt; m.y += m.vy * dt; m.life -= m.decay * dt;
        if (m.life <= 0) { motes.splice(i, 1); continue; }
        ctx.globalAlpha = Math.max(m.life, 0) * (0.42 + 0.5 * Math.abs(Math.sin(m.tw)));
        ctx.fillStyle = m.color; ctx.shadowColor = m.color; ctx.shadowBlur = 8 + m.size * 2.4;
        ctx.beginPath(); ctx.arc(m.x, m.y, m.size, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1; ctx.shadowBlur = 0; ctx.globalCompositeOperation = "source-over";
      if (motes.length) requestAnimationFrame(loop); else { ctx.clearRect(0, 0, W, H); running = false; }
    }
    hero.addEventListener("click", function (e) {
      if (reduce) return;
      if (e.target.closest && e.target.closest("a")) return; /* let links be links */
      size(); emit();
      if (!running) { running = true; last = performance.now(); requestAnimationFrame(loop); }
    });
  })();

  /* ---------- Project pages: project.html?id=slug ---------- */
  (function () {
    var host = $("#project"); if (!host) return;

    var id = (location.search.match(/[?&]id=([^&]+)/) || [])[1];
    id = id ? decodeURIComponent(id) : "";
    var works = SITE.works || [];
    var w = null, k;
    for (k = 0; k < works.length; k++) { if (works[k].id === id) { w = works[k]; break; } }

    if (!w || !w.project) {
      host.innerHTML = '<section class="about"><div class="wrap"><h1>Not found</h1>'
        + '<div class="body"><p>That project isn\u2019t here.</p>'
        + '<p><a class="show-all" href="index.html">Back to home</a></p></div></div></section>';
      document.title = "Not found — Alvin Wang";
      return;
    }

    var p = w.project;
    var pages = { sm: "stage-management.html", creative: "creative.html", cs: "cs.html" };
    document.title = w.title + " — Alvin Wang";

    function img(src, alt) {
      return '<img src="' + esc(src) + '" alt="' + esc(alt || "") + '" loading="lazy" decoding="async">';
    }
    function cap(t) { return t ? '<p class="cap">' + esc(t) + "</p>" : ""; }

    var html = '<section class="proj-head"><div class="wrap">'
      + (p.keyart ? '<div class="proj-keyart">' + img(p.keyart, p.keyartAlt || (w.title + " key art")) + "</div>" : "")
      + (p.eyebrow ? '<div class="proj-eyebrow">' + esc(p.eyebrow) + "</div>" : "")
      + "<h1>" + esc(w.title) + "</h1>"
      + (p.sub ? '<p class="proj-sub">' + esc(p.sub) + "</p>" : "")
      + "</div></section>";

    if (p.hero) {
      html += '<section class="proj-hero"><div class="wrap">' + img(p.hero, w.title + " — " + (p.heroAlt || "production image"))
        + cap(p.heroCap) + "</div></section>";
    }

    if (p.facts && p.facts.length) {
      html += '<section><div class="wrap"><dl class="facts">'
        + p.facts.map(function (f) {
          return '<div class="fact"><dt>' + esc(f[0]) + "</dt><dd>" + esc(f[1]) + "</dd></div>";
        }).join("")
        + "</dl></div></section>";
    }

    if (p.statement && p.statement.length) {
      html += '<section><div class="wrap"><div class="statement">'
        + p.statement.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("")
        + "</div></div></section>";
    }

    if (p.blocks && p.blocks.length) {
      html += '<section class="blocks"><div class="wrap">' + p.blocks.map(function (b) {
        var head = b.heading ? '<div class="blk-h">' + esc(b.heading) + "</div>" : "";
        if (b.type === "full") {
          return '<div class="blk rv">' + head + img(b.src, b.alt || b.cap) + cap(b.cap) + "</div>";
        }
        if (b.type === "pair" || b.type === "grid") {
          var cls = b.type === "pair" ? "pair" : "gridimgs";
          return '<div class="blk rv">' + head + '<div class="' + cls + '">'
            + (b.items || []).map(function (it) {
              return "<div>" + img(it.src, it.alt || it.cap) + cap(it.cap) + "</div>";
            }).join("") + "</div></div>";
        }
        if (b.type === "trio") {
          return '<div class="blk rv">' + head + '<div class="trio">'
            + (b.items || []).map(function (it) {
              return "<div>" + img(it.src, it.alt || it.title)
                + (it.title ? '<div class="t-title">' + esc(it.title) + "</div>" : "")
                + (it.text ? '<div class="t-text">' + esc(it.text) + "</div>" : "") + "</div>";
            }).join("") + "</div></div>";
        }
        if (b.type === "scroll") {
          return '<div class="blk rv">' + head
            + '<div class="hscroll" tabindex="0" role="group" aria-label="' + esc(b.label || "Scrollable document") + '">'
            + img(b.src, b.alt || b.cap) + "</div>"
            + '<p class="cap scroll-hint">' + esc(b.cap || "") + "</p></div>";
        }
        if (b.type === "files") {
          return '<div class="blk rv">' + head + '<ul class="files">'
            + (b.items || []).map(function (it) {
              return '<li><a href="' + esc(it.href) + '" target="_blank" rel="noopener">'
                + '<span class="f-name">' + esc(it.label) + "</span>"
                + (it.meta ? '<span class="f-meta">' + esc(it.meta) + "</span>" : "")
                + "</a></li>";
            }).join("") + "</ul></div>";
        }
        if (b.type === "note") {
          return '<div class="blk rv"><div class="note">' + head
            + (b.text || []).map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") + "</div></div>";
        }
        return "";
      }).join("")
      + '<div class="proj-nav"><a href="' + esc(pages[w.discipline] || "index.html") + '">&larr; All work</a>'
      + '<a href="index.html">Home</a></div>'
      + "</div></section>";
    }

    host.innerHTML = html;
    $$("img", host).forEach(function (im) {
      if (im.complete && im.naturalWidth) im.classList.add("ld");
      else im.addEventListener("load", function () { im.classList.add("ld"); });
    });
    revealScan();
  })();

  /* ---------- Sub-pages: render a discipline gallery from SITE.works ---------- */
  (function () {
    var grid = $("[data-discipline]"); if (!grid) return;
    var disc = grid.getAttribute("data-discipline");
    var works = (SITE.works || []).filter(function (w) { return w.discipline === disc; });
    works.sort(function (a, b) { return (a.status === "upcoming") - (b.status === "upcoming"); });

    if (!works.length) { grid.innerHTML = '<p class="empty-note">Work coming soon.</p>'; return; }
    grid.innerHTML = works.map(function (w) {
      var line = [w.role, w.venue, w.year].filter(Boolean).join(" · ");
      var alt = [w.title, line].filter(Boolean).join(" — ");
      var thumb = w.image
        ? '<img src="' + esc(w.image) + '" alt="' + esc(alt) + '" loading="lazy" decoding="async">'
        : '<span class="guide">Drop photo · ' + esc(w.title) + "</span>";
      var tag = w.status === "upcoming" ? '<span class="tag">Upcoming</span>' : "";
      var blurb = w.blurb ? '<p class="blurb">' + esc(w.blurb) + "</p>" : "";
      var to = w.link ? w.link : (w.project && w.id ? "project.html?id=" + w.id : "");
      var t = to ? "a" : "article";
      var href = to ? ' href="' + esc(to) + '"' : "";
      return "<" + t + ' class="work-card rv"' + href + ">"
        + '<div class="thumb">' + thumb + tag + "</div>"
        + '<div class="meta"><h3>' + esc(w.title) + "</h3>"
        + (line ? "<p>" + esc(line) + "</p>" : "") + blurb + "</div></" + t + ">";
    }).join("");

    $$(".thumb img", grid).forEach(function (img) {
      if (img.complete && img.naturalWidth) img.classList.add("ld");
      else img.addEventListener("load", function () { img.classList.add("ld"); });
    });
    revealScan();
  })();

})();
