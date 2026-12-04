/* Shared search + category filtering.
   Used by: PKS Publication, Technical Blog, Skills and Education (certificates).

   Markup contract (everything is optional except items):
     <div data-filter-scope>                      groups one search box, its chips and its items.
                                                  Pages without a scope wrapper use the whole page.
       <input data-search>                        free-text search (all words must match)
       <button data-filter-chip="all|<category>"> category chips
       <article data-searchable data-cat="a b">   items; data-cat may hold several categories
       <p data-empty hidden>                      shown when nothing matches
       <p data-count data-count-label="skills">   "Showing X of Y skills"

   After every update the scope fires a "filtered" event with { visible, total }.
   Optional URL parameters: ?q=text pre-fills the search, ?cat=<category> pre-selects a chip. */
(function () {
  const scopes = [...document.querySelectorAll("[data-filter-scope]")];
  if (!scopes.length) scopes.push(document.body);
  scopes.forEach(initScope);

  function initScope(scope) {
    const input = scope.querySelector("[data-search]");
    const chips = [...scope.querySelectorAll("[data-filter-chip]")];
    const items = [...scope.querySelectorAll("[data-searchable]")];
    const empty = scope.querySelector("[data-empty]");
    const count = scope.querySelector("[data-count]");
    if (!items.length || (!input && !chips.length)) return;

    let activeCategory = "all";

    const normalise = text => text.toLowerCase().replace(/\s+/g, " ").trim();

    function applyFilters() {
      const tokens = input ? normalise(input.value).split(" ").filter(Boolean) : [];
      let visible = 0;

      items.forEach(item => {
        const categories = (item.dataset.cat || "").split(" ");
        const inCategory = activeCategory === "all" || categories.includes(activeCategory);
        const text = item._searchText || (item._searchText = normalise(item.textContent));
        const matchesText = tokens.every(token => text.includes(token));
        item.hidden = !(inCategory && matchesText);
        if (!item.hidden) visible += 1;
      });

      if (empty) empty.hidden = visible > 0;
      if (count) {
        const label = count.dataset.countLabel || "items";
        count.textContent = visible === items.length
          ? `Showing all ${items.length} ${label}`
          : `Showing ${visible} of ${items.length} ${label}`;
      }
      scope.dispatchEvent(new CustomEvent("filtered", { detail: { visible, total: items.length } }));
    }

    function selectChip(chip) {
      activeCategory = chip.dataset.filterChip;
      chips.forEach(other => {
        const on = other === chip;
        other.classList.toggle("is-active", on);
        other.setAttribute("aria-pressed", String(on));
      });
    }

    // Chips can be added after load (the Skills page builds them), so listen on the scope
    scope.addEventListener("click", event => {
      const chip = event.target.closest("[data-filter-chip]");
      if (!chip || !scope.contains(chip)) return;
      selectChip(chip);
      applyFilters();
    });

    if (input) {
      input.addEventListener("input", applyFilters);
      // Enter should never submit or reload the page
      input.addEventListener("keydown", event => { if (event.key === "Enter") event.preventDefault(); });
    }

    // Optional URL parameters
    const params = new URLSearchParams(location.search);
    if (input && params.get("q")) input.value = params.get("q");
    const wantedCat = params.get("cat");
    if (wantedCat) {
      const chip = chips.find(c => c.dataset.filterChip === wantedCat);
      if (chip) selectChip(chip);
    }

    applyFilters();
  }
})();
