
// Helper utility function for escaping HTML
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// Helper utility function for rendering links
function renderLink(url, data, text) {
  return `<a href="${url}${data}">${text}</a>`
}

// Helper utility function for rendering event dates
function eventDateFormat(event) {
  if (!event) return '';

  const date = new Date(`${event.date} 00:00` || event);
  const dayText = date.toLocaleDateString('en-US', { weekday: 'long' });
  var dateItem;

  if (event.early_late) {
    dateItem = `<span class="text-primary">${event.date}</span><br><small>${event.early_late} • ${dayText}</small>`
  } else {
    dateItem = `<span class="text-primary">${event.date || event}</span><br><small>${dayText}</small>`
  }

  return event.event_id ? `<a href="/events/${event.event_id}">${dateItem}</a>` : event;
};

// Helper utility function for generating slugs
function slugify(str) {
  if (!str) return '';
  return String(str)
    .toLowerCase() // Convert to lowercase
    .trim() // Trim leading/trailing whitespace
    .replace(/[^a-z0-9]+/g, '-') // Replace all spaces, underscores, and multiple hyphens with a single hyphen
    .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
}

set_names = [
  "Show",
  "Set 1",
  "Set 2",
  "Encore",
  "Pre-Show",
  "Post-Show",
  "Public Rehearsal",
];

function reloadTooltips() {
  // Tooltip initialization was already Vanilla JS
  let tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));

  tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
  });
}

function formUpdate(data, messageDiv) {
  if (messageDiv.innerHTML === "") {
    // Container is empty: show the card immediately
    messageDiv.classList.add("mb-3");
    messageDiv.innerHTML = `<div class="card profile message ${data.tags}">${data.message}</div>`;
    messageDiv.parentElement.style.display = "";
  } else {
    // Container is not empty: hide parent and clear content
    messageDiv.innerHTML = ""; // Safely clears the old card

    // Wait 200ms before showing the new card
    setTimeout(() => {
      messageDiv.classList.add("mb-3");
      messageDiv.innerHTML = `<div class="card profile message ${data.tags}">${data.message}</div>`;
      messageDiv.parentElement.style.display = "";
    }, 200);
  }
}

function applyDateMask(selector) {
  const fields = document.querySelectorAll(selector);

  fields.forEach(field => {
    // Set standard properties
    field.setAttribute('maxlength', '10');
    if (!field.getAttribute('placeholder')) {
      field.setAttribute('placeholder', 'YYYY-MM-DD');
    }

    field.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, ''); // Strip all non-digits

      // Re-insert hyphens based on string length
      if (value.length > 4 && value.length <= 6) {
        value = `${value.slice(0, 4)}-${value.slice(4)}`;
      } else if (value.length > 6) {
        value = `${value.slice(0, 4)}-${value.slice(4, 6)}-${value.slice(6, 10)}`;
      }

      e.target.value = value;
    });
  });
}

const createBadge = (cls, text, title) =>
  `<span class="badge ${cls} align-middle d-inline-block ms-1" data-bs-toggle="tooltip" data-bs-html="true" data-bs-title="${title}">${text}</span>`;

const SONG_BADGES = [
  { key: 'instrumental', class: 'badge-info', label: 'Inst.', title: 'Instrumental' },
  { key: 'sign_request', class: 'badge-info', label: 'Sign', title: 'Sign Request' },
  { key: 'nobruce', class: 'badge-warning', label: 'No Boss', title: 'Song Played Without Bruce' },
  { key: 'debut', class: 'badge-primary d-md-none d-lg-none', label: 'Tour Debut', title: 'Tour Debut' },
  { key: 'premiere', class: 'badge-secondary d-md-none d-lg-none', label: 'First', title: 'First Time Played' },
];

function getTourPositionBadge(row) {
  const { tour_num: num, tour_total: total } = row;

  if (num && total && num === total) {
    return total === 1
      ? createBadge('badge-secondary d-md-none d-lg-none', 'Tour Only', 'Only Tour Performance')
      : createBadge('badge-warning d-md-none d-lg-none', `Tour Last`, `Final Tour Performance<br>(${num}/${total})`);
  }
  return null;
}

// Helper function to sync all pagination UI elements
function updatePaginationUI(api) {
  const pageInfo = api.page.info();
  const isFirstPage = pageInfo.page === 0;
  const isLastPage = pageInfo.page >= pageInfo.pages - 1;

  prevBtns.forEach(btn => btn.disabled = isFirstPage);
  nextBtns.forEach(btn => btn.disabled = isLastPage);

  inputs.forEach(el => {
    el.value = pageInfo.page + 1;
    el.max = pageInfo.pages || 1;
  });

  totalSpans.forEach(el => {
    el.textContent = `of ${pageInfo.pages || 1}`;
  });

  if (tableInfo) {
    const start = pageInfo.recordsDisplay === 0 ? 0 : pageInfo.start + 1;
    tableInfo.textContent = `Showing ${start} to ${pageInfo.end} of ${pageInfo.recordsDisplay} entries`;
  }
}