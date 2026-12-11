import {
  CATALOG_BOOKS,
  filterAccessibleBooks,
  getNextTabIndex,
  logA11yError,
} from './a11yLogic.js';

let activeStatus = 'all';
let searchQuery = '';

const searchInput = document.getElementById('a11y-search');
const searchErrorEl = document.getElementById('search-error');
const gridEl = document.getElementById('catalog-grid');
const statusEl = document.getElementById('a11y-status');
const panelEl = document.getElementById('catalog-panel');
const tabs = Array.from(document.querySelectorAll('[role="tab"]'));

function activateTab(tab) {
  activeStatus = tab.getAttribute('data-status') || 'all';
  tabs.forEach((btn) => {
    const selected = btn === tab;
    btn.setAttribute('aria-selected', String(selected));
    btn.setAttribute('tabindex', selected ? '0' : '-1');
    btn.classList.toggle('is-active', selected);
  });
  if (panelEl) panelEl.setAttribute('aria-labelledby', tab.id);
  render();
}

function render() {
  try {
    searchErrorEl.classList.add('hidden');
    const visible = filterAccessibleBooks(CATALOG_BOOKS, {
      status: activeStatus,
      query: searchQuery,
    });
    if (statusEl) statusEl.textContent = `${visible.length} title${visible.length === 1 ? '' : 's'} shown`;
    gridEl.innerHTML = visible
      .map(
        (b) => `
          <article class="book-card">
            <div>
              <h3>${b.title}</h3>
              <p class="book-meta">${b.author} · ${b.status}</p>
            </div>
            <button type="button" class="btn" aria-label="View details for ${b.title}">
              Inspect Title
            </button>
          </article>
        `,
      )
      .join('');
  } catch (err) {
    const entry = logA11yError('render', err);
    searchErrorEl.textContent = entry.message;
    searchErrorEl.classList.remove('hidden');
  }
}

tabs.forEach((tab, idx) => {
  tab.addEventListener('click', () => activateTab(tab));
  tab.addEventListener('keydown', (e) => {
    if (['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) {
      e.preventDefault();
      const nextIdx = getNextTabIndex(idx, e.key, tabs.length);
      tabs[nextIdx].focus();
      activateTab(tabs[nextIdx]);
    }
  });
});

searchInput?.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  render();
});

render();
