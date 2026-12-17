/**
 * One page of `items`. `page` comes straight from the URL, so anything that
 * isn't a whole number from 1 to the last page gives `null` (the caller 404s).
 * No `?page` at all means page 1.
 */
export function paginate<T>(items: T[], rawPage: string | undefined, perPage: number) {
  const pageCount = Math.max(1, Math.ceil(items.length / perPage));
  const page = rawPage === undefined ? 1 : Number(rawPage);
  if (!Number.isInteger(page) || page < 1 || page > pageCount) return null;
  const start = (page - 1) * perPage;
  return { page, pageCount, items: items.slice(start, start + perPage), offset: start };
}
