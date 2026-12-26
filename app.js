(function () {
  "use strict";

  var data = window.IMPERIUM_DATA;
  if (!data) {
    console.error("IMPERIUM_DATA failed to load");
    return;
  }

  var state = {
    query: "",
    filters: {},
    galleryTab: "all",
    lightboxIndex: 0,
    visibleGallery: data.gallery.slice()
  };

  data.filters.forEach(function (filter) {
    state.filters[filter.id] = false;
  });

  function $(id) {
    return document.getElementById(id);
  }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (key) {
      if (key === "className") node.className = attrs[key];
      else if (key === "text") node.textContent = attrs[key];
      else if (key.slice(0, 2) === "on") node.addEventListener(key.slice(2).toLowerCase(), attrs[key]);
      else if (attrs[key] !== undefined && attrs[key] !== null) node.setAttribute(key, attrs[key]);
    });
    (children || []).forEach(function (child) {
      if (child == null) return;
      node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    });
    return node;
  }

  function matchesQuery(row, query) {
    if (!query) return true;
    var hay = [
      row.name,
      row.need,
      row.stack,
      row.camera,
      row.license,
      row.fit,
      row.what,
      row.use,
      row.notes,
      row.stars,
      row.search
    ].join(" ").toLowerCase();
    return hay.indexOf(query) !== -1;
  }

  function matchesFilters(row) {
    return data.filters.every(function (filter) {
      if (!state.filters[filter.id]) return true;
      return (row.tags || []).indexOf(filter.id) !== -1;
    });
  }

  function renderStats() {
    var root = $("stats");
    data.meta.stats.forEach(function (stat) {
      root.appendChild(
        el("div", { className: "stat" }, [
          el("strong", { text: stat.value }),
          el("span", { text: stat.label })
        ])
      );
    });
  }

  function renderFindings() {
    var root = $("findings-grid");
    data.findings.forEach(function (finding, index) {
      root.appendChild(
        el("article", { className: "finding " + finding.severity }, [
          el("span", { className: "pill " + finding.severity, text: "Finding " + (index + 1) }),
          el("h3", { text: finding.title }),
          el("p", { text: finding.body }),
          el("a", { href: finding.href, target: "_blank", rel: "noopener noreferrer", text: finding.linkLabel })
        ])
      );
    });
  }

  function renderPipeline() {
    var steps = $("pipeline-steps");
    data.pipeline.steps.forEach(function (step) {
      steps.appendChild(
        el("li", {}, [
          el("span", { className: "step-n", text: step.n }),
          el("h3", { text: step.title }),
          el("p", { text: step.body })
        ])
      );
    });

    var models = $("model-rows");
    data.pipeline.models.forEach(function (model) {
      models.appendChild(
        el("tr", {}, [
          el("td", { text: model.name }),
          el("td", { text: model.source }),
          el("td", { text: model.notes })
        ])
      );
    });

    $("persian-note").textContent = data.pipeline.persian;
    var accuracy = $("accuracy-list");
    data.pipeline.accuracy.forEach(function (item) {
      accuracy.appendChild(el("li", { text: item }));
    });
    $("bench-note").textContent = data.pipeline.bench;
  }

  function renderPacks() {
    var root = $("pack-grid");
    data.packs.forEach(function (pack) {
      var list = el("ul");
      pack.points.forEach(function (point) {
        list.appendChild(el("li", { text: point }));
      });
      var links = el("div", { className: "pack-links" });
      pack.links.forEach(function (link) {
        links.appendChild(el("a", { href: link.href, target: "_blank", rel: "noopener noreferrer", text: link.label }));
      });
      root.appendChild(
        el("article", { className: "pack" }, [
          el("div", { className: "kicker", text: pack.kicker }),
          el("h3", { text: pack.title }),
          el("span", { className: "pill ok", text: pack.badge }),
          el("p", { text: pack.summary }),
          list,
          links
        ])
      );
    });
  }

  function renderFilters() {
    var root = $("filter-chips");
    data.filters.forEach(function (filter) {
      var button = el("button", {
        className: "chip",
        type: "button",
        "aria-pressed": "false",
        text: filter.label
      });
      button.addEventListener("click", function () {
        state.filters[filter.id] = !state.filters[filter.id];
        button.setAttribute("aria-pressed", state.filters[filter.id] ? "true" : "false");
        renderTables();
      });
      root.appendChild(button);
    });
  }

  function cellValue(row, key) {
    if (key === "name") {
      if (row.href) {
        return el("a", {
          href: row.href,
          target: "_blank",
          rel: "noopener noreferrer",
          text: row.name
        });
      }
      return document.createTextNode(row.name || "—");
    }
    return document.createTextNode(row[key] || "—");
  }

  function renderTables() {
    var query = state.query.trim().toLowerCase();
    var root = $("tables-root");
    root.innerHTML = "";
    var visible = 0;
    var total = 0;

    data.categories.forEach(function (category) {
      total += category.rows.length;
      var rows = category.rows.filter(function (row) {
        return matchesQuery(row, query) && matchesFilters(row);
      });
      visible += rows.length;

      var block = el("section", { className: "table-block", id: "table-" + category.id });
      block.appendChild(el("h3", { text: category.title + " · " + rows.length + " shown" }));

      if (!rows.length) {
        block.appendChild(el("p", { className: "empty", text: "No repositories match the current search and filters." }));
        root.appendChild(block);
        return;
      }

      var table = el("table");
      var thead = el("thead");
      var headRow = el("tr");
      category.columns.forEach(function (column) {
        headRow.appendChild(el("th", { text: column.label }));
      });
      thead.appendChild(headRow);
      table.appendChild(thead);

      var tbody = el("tbody");
      rows.forEach(function (row) {
        var tr = el("tr");
        category.columns.forEach(function (column) {
          var td = el("td");
          td.appendChild(cellValue(row, column.key));
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });
      table.appendChild(tbody);

      var wrap = el("div", { className: "table-wrap" }, [table]);
      block.appendChild(wrap);
      root.appendChild(block);
    });

    $("result-count").textContent = visible + " of " + total + " rows match.";
  }

  function galleryItems() {
    if (state.galleryTab === "all") return data.gallery.slice();
    return data.gallery.filter(function (item) {
      return item.category === state.galleryTab;
    });
  }

  function renderGalleryTabs() {
    var root = $("gallery-tabs");
    data.galleryTabs.forEach(function (tab) {
      var button = el("button", {
        className: "tab",
        type: "button",
        role: "tab",
        "aria-selected": tab.id === state.galleryTab ? "true" : "false",
        text: tab.label
      });
      button.addEventListener("click", function () {
        state.galleryTab = tab.id;
        Array.prototype.forEach.call(root.querySelectorAll(".tab"), function (node, index) {
          node.setAttribute("aria-selected", data.galleryTabs[index].id === tab.id ? "true" : "false");
        });
        renderGallery();
      });
      root.appendChild(button);
    });
  }

  function renderGallery() {
    var root = $("gallery-grid");
    root.innerHTML = "";
    state.visibleGallery = galleryItems();
    state.visibleGallery.forEach(function (item, index) {
      var button = el("button", {
        className: "gallery-card",
        type: "button"
      });
      var img = el("img", {
        src: item.src,
        alt: item.title
      });
      button.appendChild(el("div", { className: "thumb" }, [img]));
      button.appendChild(
        el("div", { className: "gallery-meta" }, [
          el("h3", { text: item.title }),
          el("p", { text: item.license + " · " + item.source })
        ])
      );
      button.addEventListener("click", function () {
        openLightbox(index);
      });
      root.appendChild(button);
    });
  }

  function renderSources() {
    var root = $("source-grid");
    var groups = {};
    data.sources.forEach(function (source) {
      if (!groups[source.group]) groups[source.group] = [];
      groups[source.group].push(source);
    });
    Object.keys(groups).forEach(function (group) {
      var list = el("ul");
      groups[group].forEach(function (source) {
        list.appendChild(
          el("li", {}, [
            el("a", { href: source.href, target: "_blank", rel: "noopener noreferrer", text: source.name })
          ])
        );
      });
      root.appendChild(el("article", { className: "source-card" }, [
        el("h3", { text: group }),
        list
      ]));
    });
  }

  function renderCredits() {
    var root = $("credit-list");
    data.credits.forEach(function (credit) {
      root.appendChild(
        el("li", {}, [
          el("a", { href: credit.href, target: "_blank", rel: "noopener noreferrer" }, [
            el("strong", { text: credit.name })
          ]),
          el("span", { text: credit.note })
        ])
      );
    });
  }

  function openLightbox(index) {
    state.lightboxIndex = index;
    updateLightbox();
    $("lightbox").hidden = false;
    document.body.style.overflow = "hidden";
    $("lightbox").querySelector(".lightbox-close").focus();
  }

  function closeLightbox() {
    $("lightbox").hidden = true;
    document.body.style.overflow = "";
  }

  function updateLightbox() {
    var item = state.visibleGallery[state.lightboxIndex];
    if (!item) return;
    $("lightbox-image").src = item.src;
    $("lightbox-image").alt = item.title;
    $("lightbox-title").textContent = item.title;
    $("lightbox-caption").textContent = item.caption;
    $("lightbox-license").textContent = item.license;
    $("lightbox-source").href = item.href;
    $("lightbox-source").textContent = item.source;
  }

  function stepLightbox(delta) {
    if (!state.visibleGallery.length) return;
    var next = state.lightboxIndex + delta;
    if (next < 0) next = state.visibleGallery.length - 1;
    if (next >= state.visibleGallery.length) next = 0;
    state.lightboxIndex = next;
    updateLightbox();
  }

  function bindLightbox() {
    $("lightbox").addEventListener("click", function (event) {
      if (event.target && event.target.hasAttribute("data-close-lightbox")) closeLightbox();
    });
    $("lightbox-prev").addEventListener("click", function () { stepLightbox(-1); });
    $("lightbox-next").addEventListener("click", function () { stepLightbox(1); });
    document.addEventListener("keydown", function (event) {
      if ($("lightbox").hidden) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") stepLightbox(-1);
      if (event.key === "ArrowRight") stepLightbox(1);
    });
  }

  function bindSearch() {
    $("repo-search").addEventListener("input", function (event) {
      state.query = event.target.value || "";
      renderTables();
    });
  }

  renderStats();
  renderFindings();
  renderPipeline();
  renderPacks();
  renderFilters();
  renderTables();
  renderGalleryTabs();
  renderGallery();
  renderSources();
  renderCredits();
  bindLightbox();
  bindSearch();
})();
