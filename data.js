const STORAGE_KEY = 'librarysys:books:v2';

let books = [];
let nextId = 1;

export function initData() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return;

  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.books)) books = parsed.books;
    if (Number.isInteger(parsed.nextId)) nextId = parsed.nextId;
  } catch {
    books = [];
    nextId = 1;
  }
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ books, nextId }));
}

export function getBooks() {
  return books;
}

export function getBookById(id) {
  return books.find((book) => book.id === id);
}

export function addBook(title) {
  const book = {
    id: nextId,
    title,
    status: 'available',
    borrower: '',
    borrowedAt: null,
    createdAt: Date.now()
  };

  books.push(book);
  nextId += 1;
  save();
  return book;
}

export function deleteBook(id) {
  const index = books.findIndex((book) => book.id === id);
  if (index === -1) return false;

  books.splice(index, 1);
  save();
  return true;
}

export function updateBookTitle(id, newTitle) {
  const book = getBookById(id);
  if (!book) return false;

  book.title = newTitle;
  save();
  return true;
}

export function toggleBorrow(id, borrowerName) {
  const book = getBookById(id);
  if (!book) return null;

  if (book.status === 'available') {
    book.status = 'borrowed';
    book.borrower = borrowerName;
    book.borrowedAt = Date.now();
  } else {
    book.status = 'available';
    book.borrower = '';
    book.borrowedAt = null;
  }

  save();
  return book;
}
