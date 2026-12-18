(function () {
  var cfg = window.SITE_CONFIG || {};
  var num = (cfg.whatsapp || "").replace(/\D/g, "");
  function wa(msg) { return "https://wa.me/" + num + "?text=" + encodeURIComponent(msg); }
  var waIcon = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><use href="#wa"/></svg>';
  var esc = function (s) { return s.replace(/[&<>"]/g, function (c) { return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); };

  document.querySelectorAll(".wa-general").forEach(function (a) {
    a.href = wa("Hi Hastakala Shatikaa, I would like to know more about your collection.");
  });
  var ig = "https://www.instagram.com/" + cfg.instagramHandle + "/";
  document.querySelectorAll(".ig-link").forEach(function (a) { a.href = ig; a.textContent = "@" + cfg.instagramHandle; });
  [["phone", cfg.phone, cfg.phone && "tel:" + cfg.phone.replace(/[^\d+]/g, "")], ["address", cfg.address], ["hours", cfg.hours]].forEach(function (f) {
    if (!f[1]) return;
    var row = document.querySelector('[data-field="' + f[0] + '"]'), el = row.querySelector("[data-value]");
    el.textContent = f[1]; if (f[2]) el.href = f[2]; row.hidden = false;
  });

  // Product grid
  var grid = document.getElementById("product-grid");
  var byId = {};
  window.PRODUCTS.forEach(function (p) {
    byId[p.id] = p;
    p.msg = "Hi Hastakala Shatikaa, I would like to order: " + p.name + " (product code " + p.id.toUpperCase() + "). Is it available? What is the price?";
    var el = document.createElement("article");
    el.className = "card";
    el.dataset.cat = p.cat;
    el.innerHTML =
      '<button class="card-img" data-id="' + p.id + '" aria-label="View ' + esc(p.name) + ' larger"><img src="images/' + p.id + '.jpg" alt="' + esc(p.name) + '" loading="lazy"></button>' +
      '<div class="card-body"><span class="tag">' + (p.cat === "saree" ? "Saree" : "Jewellery") + '</span>' +
      '<h3>' + esc(p.name) + '</h3><p>' + esc(p.note) + '</p>' +
      '<a class="btn btn-wa" target="_blank" rel="noopener" href="' + wa(p.msg) + '" aria-label="Order ' + esc(p.name) + ' on WhatsApp">' + waIcon + '<span>Order on WhatsApp</span></a></div>';
    grid.appendChild(el);
  });

  // Filters
  var filters = document.querySelectorAll(".filter");
  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filters.forEach(function (b) { b.classList.remove("active"); b.setAttribute("aria-selected", "false"); });
      btn.classList.add("active"); btn.setAttribute("aria-selected", "true");
      var f = btn.dataset.filter;
      grid.querySelectorAll(".card").forEach(function (c) { c.classList.toggle("is-hidden", f !== "all" && c.dataset.cat !== f); });
    });
  });

  // Lightbox
  var lb = document.getElementById("lightbox"), lbImg = lb.querySelector("img"), lbCap = lb.querySelector(".lightbox-caption"), lbWa = lb.querySelector(".lightbox-wa");
  grid.addEventListener("click", function (e) {
    var b = e.target.closest(".card-img"); if (!b) return;
    var p = byId[b.dataset.id];
    lbImg.src = "images/" + p.id + ".jpg"; lbImg.alt = p.name; lbCap.textContent = p.name; lbWa.href = wa(p.msg);
    lb.hidden = false; document.body.style.overflow = "hidden";
  });
  function closeLb() { lb.hidden = true; document.body.style.overflow = ""; }
  lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("lightbox-close")) closeLb(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !lb.hidden) closeLb(); });

  // Menu + year
  var toggle = document.querySelector(".nav-toggle"), nav = document.querySelector(".site-nav");
  toggle.addEventListener("click", function () { toggle.setAttribute("aria-expanded", nav.classList.toggle("open")); });
  nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }); });
  document.getElementById("year").textContent = new Date().getFullYear();
})();
