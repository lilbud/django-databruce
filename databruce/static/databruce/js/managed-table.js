// Shared column helpers
export const renderers = {
  text: (data) => data ?? '',

  link: (urlBuilder, { className = 'truncate d-block' } = {}) =>
    (data, type, row) => {
      const value = data ?? '';
      if (type !== 'display' || !value) return value;
      const href = urlBuilder(row);
      return href ? `<a class="${className}" href="${href}">${value}</a>` : value;
    },
};

export function initManagedTable(selectorOrEl, config = {}) {
  const tableEl =
    typeof selectorOrEl === "string"
      ? document.querySelector(selectorOrEl)
      : selectorOrEl;

  if (!tableEl) {
    throw new Error(`ManagedTable: target not found for ${selectorOrEl}`);
  }

  // Scope controls to the nearest shared layout container if present, else document
  const scope =
    tableEl.closest("[data-table-scope]") ||
    tableEl.closest(".container, .container-fluid") ||
    document;

  const {
    searchSelector = "#search",
    infoSelector = "#tableInfo",
    paginationSelector = ".table-pagination", // prefer a class over duplicate id="controls"
    filters = [], // optional overrides: [{ name, param, selector }]
    onInit,
    ajax,
    ...dtConfig
  } = config;

  // 1. Discover multiselect filters from DOM (matches your partial's table_id + name)
  const filterBindings = discoverMultiselectFilters(tableEl, scope, filters);

  // 2. Build merged ajax config without clobbering custom data hooks
  const userAjaxData = typeof ajax === "object" ? ajax.data : null;
  const mergedAjax =
    typeof ajax === "string"
      ? { url: ajax, data: (d) => attachFilterParams(d, filterBindings) }
      : {
        ...ajax,
        data(d) {
          userAjaxData?.call(this, d);
          attachFilterParams(d, filterBindings);
        },
      };

  let docClickHandler = null;

  const api = new DataTable(tableEl, {
    responsive: { details: false },
    pageLength: 100,
    ...dtConfig,
    ajax: mergedAjax,
    initComplete(settings, json) {
      const dt = this.api();

      docClickHandler = bindPagination(dt, scope, {
        paginationSelector,
        infoSelector,
      });

      bindSearch(dt, scope, searchSelector);
      bindMultiselectListeners(dt, filterBindings);

      onInit?.(dt, { tableEl, scope, settings, json });
    },
  });

  return api;
}

function discoverMultiselectFilters(tableEl, scope, overrides = []) {
  const tableId = tableEl.id;
  const roots = Array.from(
    scope.querySelectorAll(`.js-multiselect-dropdown[data-table-id="${tableId}"]`)
  );

  const bindings = roots.map((root) => {
    const name = root.dataset.filterName;
    const override = overrides.find((o) => o.name === name);
    return {
      name,
      param: override?.param || name,
      colIndex: Number.parseInt(root.dataset.columnIndex, 10),
      root,
    };
  });

  return bindings;
}

function getSelectedMultiselects(root) {
  return Array.from(root.querySelectorAll(".js-filter-checkbox:checked")).map((cb) => ({
    value: cb.value.trim(),
    label: cb.nextElementSibling?.textContent?.trim() || cb.value.trim(),
  }));
}

function updateMultiselectLabel(root) {
  const btn = root.querySelector(".js-filter-btn");
  if (!btn) return;

  const selected = getSelectedMultiselects(root).map((x) => x.label);
  if (selected.length === 0) btn.textContent = "All";
  else if (selected.length <= 2) btn.textContent = selected.join(", ");
  else btn.textContent = `${selected.length} selected`;
}

function getSelectedValues(root) {
  return Array.from(root.querySelectorAll('input[type="checkbox"]:checked'))
    .map((cb) => cb.value)
    .filter(Boolean);
}

function attachFilterParams(d, filterBindings) {
  for (const { param, root } of filterBindings) {
    const values = getSelectedMultiselects(root)
      .map((x) => x.value)
      .filter(Boolean);

    if (values.length) {
      // If your DRF/Django view expects comma-separated values instead of repeated keys,
      // swap this to: d[param] = values.join(",");
      d[param] = values;
    } else {
      delete d[param];
    }
  }
}

function bindMultiselectListeners(dt, filterBindings, serverSide = true) {
  const handlers = [];

  for (const binding of filterBindings) {
    const { root, colIndex } = binding;

    const onClick = (e) => {
      const applyBtn = e.target.closest(".js-filter-apply");
      const clearBtn = e.target.closest(".js-filter-clear");
      if (!applyBtn && !clearBtn) return;

      if (clearBtn) {
        root.querySelectorAll(".js-filter-checkbox").forEach((cb) => {
          cb.checked = false;
        });
      }

      updateMultiselectLabel(root);

      if (serverSide) {
        // Sends selected values via ajax.data on next reload and resets to page 0
        dt.ajax.reload(null, true);
      } else if (!Number.isNaN(colIndex)) {
        const escaped = getSelectedMultiselects(root).map((x) =>
          x.value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
        );
        const pattern = escaped.length ? `^(${escaped.join("|")})$` : "";
        dt.column(colIndex).search(pattern, true, false).draw();
      }

      const toggleBtn = root.querySelector(".js-filter-btn");
      if (toggleBtn && window.bootstrap?.Dropdown) {
        window.bootstrap.Dropdown.getOrCreateInstance(toggleBtn).hide();
      }
    };

    root.addEventListener("click", onClick);
    handlers.push(() => root.removeEventListener("click", onClick));
  }

  return () => handlers.forEach((fn) => fn());
}

function bindSearch(dt, scope, searchSelector) {
  const input =
    typeof searchSelector === "string"
      ? scope.querySelector(searchSelector)
      : searchSelector;
  if (!input) return;

  let timer = null;
  input.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      dt.search(input.value).draw();
    }, 200);
  });
}

function bindPagination(dt, scope, { paginationSelector, infoSelector }) {
  const containers = Array.from(scope.querySelectorAll(paginationSelector));
  const roots = containers.length ? containers : [scope];

  const inputs = roots.flatMap((r) => Array.from(r.querySelectorAll(".page-input")));
  const prevBtns = roots.flatMap((r) => Array.from(r.querySelectorAll(".btn-prev")));
  const nextBtns = roots.flatMap((r) => Array.from(r.querySelectorAll(".btn-next")));
  const totalSpans = roots.flatMap((r) => Array.from(r.querySelectorAll(".total-pages")));
  const infoEl = scope.querySelector(infoSelector);

  function syncUI() {
    const info = dt.page.info();
    const pages = info.pages || 1;

    prevBtns.forEach((btn) => (btn.disabled = info.page === 0));
    nextBtns.forEach((btn) => (btn.disabled = info.page >= pages - 1));

    inputs.forEach((el) => {
      el.value = info.page + 1;
      el.max = pages;
    });

    totalSpans.forEach((el) => {
      el.textContent = `of ${pages}`;
    });

    if (infoEl) {
      const start = info.recordsDisplay === 0 ? 0 : info.start + 1;
      infoEl.textContent = `Showing ${start} to ${info.end} of ${info.recordsDisplay} entries`;
    }
  }

  inputs.forEach((el) => {
    el.addEventListener("change", function () {
      const maxPage = Math.max(0, (dt.page.info().pages || 1) - 1);
      let pageIdx = parseInt(this.value, 10) - 1;
      if (Number.isNaN(pageIdx) || pageIdx < 0) pageIdx = 0;
      if (pageIdx > maxPage) pageIdx = maxPage;

      this.value = pageIdx + 1;
      dt.page(pageIdx).draw("page");
    });
  });

  // Named handler so it can be removed on destroy; scoped to avoid hijacking other tables
  const onDocClick = (e) => {
    const nextBtn = e.target.closest(`${paginationSelector} .btn-next`);
    const prevBtn = e.target.closest(`${paginationSelector} .btn-prev`);
    if (!nextBtn && !prevBtn) return;
    if (!scope.contains(e.target)) return;

    if (nextBtn && !nextBtn.disabled) dt.page("next").draw("page");
    else if (prevBtn && !prevBtn.disabled) dt.page("previous").draw("page");
  };

  document.addEventListener("click", onDocClick);
  dt.on("draw", syncUI);
  syncUI();

  return onDocClick;
}