export function deriveStats(books, keyword) {
  const total = books.length;
  const available = books.filter((b) => b.status === 'available').length;
  const borrowed = books.filter((b) => b.status === 'borrowed').length;

  const kw = keyword.trim().toLowerCase();
  const visible = kw
    ? books.filter((b) => b.title.toLowerCase().includes(kw))
    : books;

  //持久化
  return {
    total,
    available,
    borrowed,
    visibleCount: visible.length,
    visible
  };
}
