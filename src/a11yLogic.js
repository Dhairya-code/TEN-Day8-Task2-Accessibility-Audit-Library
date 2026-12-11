export const MAX_QUERY_LENGTH = 80;
export const ALLOWED_STATUSES = ['all', 'available', 'borrowed'];

export const CATALOG_BOOKS = [
  { id: 'a1', title: 'Inclusive Design Patterns', author: 'Heydon Pickering', status: 'available' },
  { id: 'a2', title: 'A Web for Everyone', author: 'Sarah Horton', status: 'available' },
  { id: 'a3', title: 'Clean Architecture', author: 'Robert C. Martin', status: 'borrowed' },
  { id: 'a4', title: 'Refactoring UI', author: 'Adam Wathan', status: 'available' },
];

export function logA11yError(context, err) {
  const msg = err instanceof Error ? err.message : String(err);
  console.error(`[AthenaeumA11y:${context}]`, msg);
  return { context, message: msg, timestamp: new Date().toISOString() };
}

export function validateA11yQuery(rawQuery) {
  if (typeof rawQuery !== 'string') {
    throw new TypeError('Search query must be a string.');
  }
  const trimmed = rawQuery.trim();
  if (trimmed.length > MAX_QUERY_LENGTH) {
    throw new RangeError(`Search query cannot exceed ${MAX_QUERY_LENGTH} characters.`);
  }
  return trimmed;
}

export function getNextTabIndex(currentIndex, key, totalTabs) {
  if (typeof currentIndex !== 'number' || typeof totalTabs !== 'number' || totalTabs <= 0) {
    throw new RangeError('Valid tab index and positive tab count are required.');
  }
  if (key === 'ArrowRight') return (currentIndex + 1) % totalTabs;
  if (key === 'ArrowLeft') return (currentIndex - 1 + totalTabs) % totalTabs;
  if (key === 'Home') return 0;
  if (key === 'End') return totalTabs - 1;
  return currentIndex;
}

export function filterAccessibleBooks(books, { status = 'all', query = '' } = {}) {
  if (!Array.isArray(books)) throw new TypeError('Books must be an array.');
  if (!ALLOWED_STATUSES.includes(status)) throw new RangeError(`Unsupported status "${status}".`);
  const q = validateA11yQuery(query).toLowerCase();
  return books.filter((b) => {
    const matchesStatus = status === 'all' || b.status === status;
    const matchesQuery = !q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });
}
