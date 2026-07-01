/* ===========================================================
   CAFFEINE — SITE BEHAVIOR
   -----------------------------------------------------------
   Reads window.CAFFEINE_MENU and window.CAFFEINE_REVIEWS
   (defined in menu-data.js) and builds the menu, review
   marquee, and click-to-view modal. You shouldn't need to
   edit this file to change prices or copy — see menu-data.js
   and price-editor.html for that.
   =========================================================== */

(function () {
  "use strict";

  var MAPS_URL = "https://www.google.com/maps/place/Caffeine+caf%C3%A9/data=!4m2!3m1!1s0x0:0xe0405bfee0d80163?sa=X&ved=1t:2428&ictx=111";
  var liked = {}; // in-memory only, resets on reload — purely a fun visual toggle

  // ---- helpers ----
  function slugify(str) {
    return String(str)
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // strip accents
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function imagePathFor(catId, name) {
    return "images/" + catId + "--" + slugify(name) + ".jpg";
  }
  window.imagePathFor = imagePathFor; // exposed for price-editor.html / PHOTOS list

  function el(tag, className, html) {
    var e = document.createElement(tag);
    if (className) e.className = className;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }

  // ---- maps links ----
  ["mapsLinkHero", "mapsLinkLocation", "mapsLinkFooter"].forEach(function (id) {
    var a = document.getElementById(id);
    if (a) a.href = MAPS_URL;
  });

  // ---- build quick-jump chips + menu categories ----
  var quickJump = document.getElementById("quickJump");
  var menuCategories = document.getElementById("menuCategories");
  var categories = window.CAFFEINE_MENU || [];

  categories.forEach(function (cat) {
    var chip = el("a", "chip", cat.fr);
    chip.href = "#" + cat.id;
    quickJump.appendChild(chip);

    var section = el("section", "category");
    section.id = cat.id;

    var header = el("div", "category-header");
    var titleRow = el("div", "category-title-row");
    titleRow.appendChild(el("h3", "category-title", cat.fr));
    titleRow.appendChild(el("span", "category-title-en", cat.en));
    header.appendChild(titleRow);

    var navBtns = el("div", "category-nav-buttons");
    var prevBtn = el("button", "nav-btn", "‹");
    var nextBtn = el("button", "nav-btn next", "›");
    navBtns.appendChild(prevBtn);
    navBtns.appendChild(nextBtn);
    header.appendChild(navBtns);
    section.appendChild(header);

    var row = el("div", "scroll-row");
    prevBtn.addEventListener("click", function () { row.scrollBy({ left: -320, behavior: "smooth" }); });
    nextBtn.addEventListener("click", function () { row.scrollBy({ left: 320, behavior: "smooth" }); });

    cat.items.forEach(function (item) {
      var key = cat.id + "::" + item.name;
      var card = el("div", "card");

      var photo = el("div", "card-photo");
      photo.appendChild(el("span", "cup-emoji", "☕"));
      photo.appendChild(el("span", "ribbon", "Photo bientôt"));

      var img = document.createElement("img");
      img.loading = "lazy";
      img.alt = item.name;
      img.src = imagePathFor(cat.id, item.name);
      img.addEventListener("error", function () { img.style.display = "none"; });
      img.addEventListener("load", function () {
        photo.querySelector(".cup-emoji").style.display = "none";
        photo.querySelector(".ribbon").style.display = "none";
      });
      photo.appendChild(img);

      var heart = el("button", "heart-btn", "♥");
      heart.addEventListener("click", function (e) {
        e.stopPropagation();
        liked[key] = !liked[key];
        heart.classList.toggle("liked", !!liked[key]);
      });
      photo.appendChild(heart);
      card.appendChild(photo);

      var body = el("div", "card-body");
      body.appendChild(el("div", "card-name", item.name));
      if (item.desc) body.appendChild(el("div", "card-desc", item.desc));
      body.appendChild(el("div", "card-price", item.price + " DT"));
      card.appendChild(body);

      card.addEventListener("click", function () { openModal(cat, item, key); });

      row.appendChild(card);
    });

    section.appendChild(row);
    menuCategories.appendChild(section);
  });

  // ---- reviews marquee ----
  var track = document.getElementById("reviewsTrack");
  var reviews = window.CAFFEINE_REVIEWS || [];
  var marqueeReviews = reviews.concat(reviews); // duplicate for seamless loop

  marqueeReviews.forEach(function (rev) {
    var card = el("div", "review-card");
    var top = el("div", "review-top");
    top.appendChild(el("div", "review-avatar", rev.initials));
    var nameCol = el("div");
    nameCol.appendChild(el("div", "review-name", rev.name));
    nameCol.appendChild(el("div", "review-stars", rev.stars));
    top.appendChild(nameCol);
    card.appendChild(top);
    card.appendChild(el("div", "review-text", "\u201c" + rev.text + "\u201d"));
    track.appendChild(card);
  });

  // ---- modal ----
  var overlay = document.getElementById("modalOverlay");
  var modalPhoto = document.getElementById("modalPhoto");
  var modalEyebrow = document.getElementById("modalEyebrow");
  var modalName = document.getElementById("modalName");
  var modalDesc = document.getElementById("modalDesc");
  var modalPrice = document.getElementById("modalPrice");
  var modalClose = document.getElementById("modalClose");
  var modalHeart = document.getElementById("modalHeart");
  var activeKey = null;

  function openModal(cat, item, key) {
    activeKey = key;
    modalEyebrow.textContent = cat.fr + " \u00b7 " + cat.en;
    modalName.textContent = item.name;
    modalDesc.textContent = item.desc || "";
    modalDesc.style.display = item.desc ? "block" : "none";
    modalPrice.textContent = item.price + " DT";
    modalHeart.classList.toggle("liked", !!liked[key]);

    // reset photo state then try to load
    var existingImg = modalPhoto.querySelector("img");
    if (existingImg) existingImg.remove();
    modalPhoto.querySelector(".cup-emoji").style.display = "";
    modalPhoto.querySelector(".ribbon").style.display = "";
    var img = document.createElement("img");
    img.alt = item.name;
    img.src = imagePathFor(cat.id, item.name);
    img.addEventListener("error", function () { img.remove(); });
    img.addEventListener("load", function () {
      modalPhoto.querySelector(".cup-emoji").style.display = "none";
      modalPhoto.querySelector(".ribbon").style.display = "none";
    });
    modalPhoto.insertBefore(img, modalClose);

    overlay.classList.add("open");
  }

  function closeModal() {
    overlay.classList.remove("open");
    activeKey = null;
  }

  overlay.addEventListener("click", closeModal);
  modalClose.addEventListener("click", closeModal);
  modalHeart.addEventListener("click", function (e) {
    e.stopPropagation();
    if (!activeKey) return;
    liked[activeKey] = !liked[activeKey];
    modalHeart.classList.toggle("liked", !!liked[activeKey]);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
  });
})();
