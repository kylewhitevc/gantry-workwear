/* GANTRY: shared behavior. No dependencies, no trackers. */
(function () {
  "use strict";

  // Mobile nav
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.getElementById("primary-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.getAttribute("data-open") === "true";
      nav.setAttribute("data-open", String(!open));
      toggle.setAttribute("aria-expanded", String(!open));
    });
  }

  // Catalog pages
  var data = window.GANTRY;
  if (!data) return;

  var toSlug = function (s) {
    return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  };

  // Collection index
  var list = document.querySelector("[data-piece-list]");
  if (list) {
    var count = document.querySelector("[data-count]");
    var buttons = Array.prototype.slice.call(
      document.querySelectorAll("[data-filter]")
    );

    var renderRows = function (items) {
      list.innerHTML = items
        .map(function (p) {
          return (
            '<li><a class="piece-row" href="piece.html?id=' +
            encodeURIComponent(p.id) +
            '">' +
            '<span class="piece-row__no">' +
            String(p.no).padStart(2, "0") +
            "</span>" +
            '<span class="piece-row__name">' +
            p.name +
            "</span>" +
            '<span class="piece-row__mat">' +
            p.material +
            "</span>" +
            '<span class="piece-row__state">' +
            p.state +
            "</span>" +
            '<span class="piece-row__arrow" aria-hidden="true">&rarr;</span>' +
            '<span class="sr-only">View piece</span>' +
            "</a></li>"
          );
        })
        .join("");
      if (count) {
        count.textContent =
          items.length + (items.length === 1 ? " piece" : " pieces");
      }
    };

    var filter = function (cat) {
      var items = data.pieces.filter(function (p) {
        return cat === "All" || p.cat === cat;
      });
      renderRows(items);
      buttons.forEach(function (b) {
        b.setAttribute(
          "aria-pressed",
          String(b.getAttribute("data-filter") === cat)
        );
      });
    };

    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        filter(b.getAttribute("data-filter"));
      });
    });

    var initial = new URLSearchParams(window.location.search).get("cat");
    filter(initial && data.categories.indexOf(initial) > -1 ? initial : "All");
  }

  // Home grid: first six pieces
  var preview = document.querySelector("[data-preview]");
  if (preview) {
    preview.innerHTML = data.pieces
      .slice(0, 6)
      .map(function (p) {
        return (
          '<a class="card" href="piece.html?id=' +
          encodeURIComponent(p.id) +
          '">' +
          '<div class="card__swatch ' +
          p.swatch +
          '"><span class="card__plate">' +
          String(p.no).padStart(2, "0") +
          " / " +
          p.cat +
          "</span></div>" +
          '<h3 class="card__name">' +
          p.name +
          "</h3>" +
          '<div class="card__meta"><span>' +
          p.material +
          "</span><span>" +
          p.state +
          "</span></div>" +
          "</a>"
        );
      })
      .join("");
  }

  // Piece detail
  var article = document.querySelector("[data-piece]");
  if (article) {
    var id = new URLSearchParams(window.location.search).get("id");
    var piece = data.pieces.filter(function (p) {
      return p.id === id;
    })[0];

    if (!piece) {
      article.innerHTML =
        '<div class="wrap section"><p class="eyebrow">Not found</p>' +
        "<h1>That piece is not in the run.</h1>" +
        '<p class="lede mt-2">There are 24 pieces in the first run. <a href="collection.html">See the index</a>.</p></div>';
      return;
    }

    document.title = piece.name + " | GANTRY";
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", piece.intro);

    var prev = data.pieces[piece.no - 2];
    var next = data.pieces[piece.no];

    article.innerHTML =
      '<div class="wrap piece">' +
      '<div class="piece__plate ' +
      piece.swatch +
      '"><span class="piece__tag">Plate ' +
      String(piece.no).padStart(2, "0") +
      " / " +
      piece.cat +
      "</span></div>" +
      "<div>" +
      '<p class="eyebrow">' +
      piece.cat +
      " / " +
      piece.state +
      "</p>" +
      "<h1>" +
      piece.name +
      "</h1>" +
      '<p class="piece__intro">' +
      piece.intro +
      "</p>" +
      '<dl class="spec">' +
      "<div class='spec__row'><dt>Material</dt><dd>" +
      piece.material +
      "</dd></div>" +
      "<div class='spec__row'><dt>Cut</dt><dd>" +
      piece.fit +
      "</dd></div>" +
      "<div class='spec__row'><dt>Construction</dt><dd>" +
      piece.construction.join("<br>") +
      "</dd></div>" +
      "<div class='spec__row'><dt>Care</dt><dd>" +
      piece.care +
      "</dd></div>" +
      "<div class='spec__row'><dt>Origin</dt><dd>Shop named at release. <a href='standards.html'>The standard</a>.</dd></div>" +
      "<div class='spec__row'><dt>Price</dt><dd>Set when the first run lands. No money changes hands today.</dd></div>" +
      "<div class='spec__row'><dt>Bench note</dt><dd>" +
      piece.notes +
      "</dd></div>" +
      "</dl>" +
      '<p class="mono mt-2"><a href="collection.html">All 24 pieces</a></p>' +
      "</div></div>" +
      '<div class="wrap"><div class="two-col" style="border-top:1px solid var(--rule);padding-top:1.25rem">' +
      '<p class="mono mb-0">' +
      (prev
        ? '<a href="piece.html?id=' +
          encodeURIComponent(prev.id) +
          '">&larr; ' +
          prev.name +
          "</a>"
        : "&nbsp;") +
      "</p>" +
      '<p class="mono mb-0" style="text-align:right">' +
      (next
        ? '<a href="piece.html?id=' +
          encodeURIComponent(next.id) +
          '">' +
          next.name +
          " &rarr;</a>"
        : "&nbsp;") +
      "</p>" +
      "</div></div>";
  }
})();
