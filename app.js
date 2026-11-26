(function () {
  "use strict";

  var entries = Array.isArray(window.NV_ATLAS_DATA) ? window.NV_ATLAS_DATA : [];

  var searchInput = document.getElementById("search-input");
  var clearButton = document.getElementById("clear-button");
  var resultsMeta = document.getElementById("results-meta");
  var resultsEl = document.getElementById("results");
  var noResultsEl = document.getElementById("no-results");
  var noResultsQuery = document.getElementById("no-results-query");
  var noResultsClear = document.getElementById("no-results-clear");

  function normalize(value) {
    return String(value == null ? "" : value).trim().toLowerCase();
  }

  function matches(entry, query) {
    if (!query) {
      return true;
    }
    return (
      String(entry.id).indexOf(query) !== -1 ||
      normalize(entry.English).indexOf(query) !== -1 ||
      normalize(entry.Chinese).indexOf(query) !== -1 ||
      normalize(entry.English_Nominal).indexOf(query) !== -1 ||
      normalize(entry.Chinese_Verb).indexOf(query) !== -1
    );
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text != null) {
      node.textContent = text;
    }
    return node;
  }

  function buildEntry(entry) {
    var article = el("article", "entry");

    var head = el("div", "entry-head");
    head.appendChild(el("span", "entry-id", "#" + entry.id));

    var term = el("span", "entry-term");
    var termEn = el("span", null, entry.English_Nominal);
    termEn.lang = "en";
    var arrow = el("span", "arrow", "→");
    var termZh = el("span", null, entry.Chinese_Verb);
    termZh.lang = "zh-Hans";
    term.appendChild(termEn);
    term.appendChild(arrow);
    term.appendChild(termZh);
    head.appendChild(term);
    article.appendChild(head);

    var englishField = el("div", "field");
    englishField.appendChild(el("span", "field-label", "English"));
    var englishValue = el("p", "field-value en", entry.English);
    englishValue.lang = "en";
    englishField.appendChild(englishValue);
    article.appendChild(englishField);

    var chineseField = el("div", "field");
    chineseField.appendChild(el("span", "field-label", "Chinese"));
    var chineseValue = el("p", "field-value zh", entry.Chinese);
    chineseValue.lang = "zh-Hans";
    chineseField.appendChild(chineseValue);
    article.appendChild(chineseField);

    return article;
  }

  function render() {
    var query = normalize(searchInput.value);
    var matchesList = entries.filter(function (entry) {
      return matches(entry, query);
    });

    resultsEl.textContent = "";
    noResultsEl.hidden = true;

    if (matchesList.length === 0) {
      noResultsQuery.textContent = searchInput.value.trim();
      noResultsEl.hidden = false;
      resultsMeta.textContent = query
        ? "0 of " + entries.length + " entries match"
        : "";
      clearButton.hidden = !query;
      return;
    }

    var fragment = document.createDocumentFragment();
    matchesList.forEach(function (entry) {
      fragment.appendChild(buildEntry(entry));
    });
    resultsEl.appendChild(fragment);

    if (query) {
      resultsMeta.textContent =
        "Showing " + matchesList.length + " of " + entries.length + " entries";
    } else {
      resultsMeta.textContent = "Showing all " + entries.length + " entries";
    }
    clearButton.hidden = !query;
  }

  function clearSearch() {
    searchInput.value = "";
    searchInput.focus();
    render();
  }

  searchInput.addEventListener("input", render);
  clearButton.addEventListener("click", clearSearch);
  noResultsClear.addEventListener("click", clearSearch);

  render();
})();
