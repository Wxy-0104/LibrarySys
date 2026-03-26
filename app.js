import { initData, getBooks, getBookById, addBook, deleteBook, updateBookTitle, toggleBorrow } from './data.js';
import { login, logout, isLoggedIn } from './auth.js';
import { deriveStats } from './derive.js';
import { getDOM, renderAll } from './ui.js';

initData();

const dom = getDOM();

function updateView() {
  const books = getBooks();
  const keyword = dom.searchInput.value;
  const stats = deriveStats(books, keyword);
  renderAll({ stats, isAdmin: isLoggedIn() });
}

function requireAdmin() {
  if (isLoggedIn()) return true;
  alert('需要管理员登录才能操作');
  return false;
}

dom.addBtn.addEventListener('click', () => {
  if (!requireAdmin()) return;

  const title = dom.titleInput.value.trim();
  if (!title) return;

  addBook(title);
  dom.titleInput.value = '';
  updateView();
});

dom.searchInput.addEventListener('input', () => {
  updateView();
});

dom.clearSearchBtn.addEventListener('click', () => {
  dom.searchInput.value = '';
  updateView();
});

dom.loginBtn.addEventListener('click', () => {
  const username = dom.usernameInput.value.trim();
  const password = dom.passwordInput.value;

  const ok = login(username, password);
  if (!ok) {
    alert('账号或密码错误');
    return;
  }

  dom.passwordInput.value = '';
  updateView();
});

dom.logoutBtn.addEventListener('click', () => {
  logout();
  updateView();
});

dom.bookList.addEventListener('click', (event) => {
  const target = event.target;
  if (!target.matches('button[data-action]')) return;
  if (!requireAdmin()) return;

  const id = Number(target.dataset.id);
  const action = target.dataset.action;

  if (action === 'delete') {
    deleteBook(id);
    updateView();
    return;
  }

  if (action === 'edit') {
    const book = getBookById(id);
    if (!book) return;

    const newTitle = prompt('请输入新的书名', book.title);
    if (newTitle === null) return;

    const trimmed = newTitle.trim();
    if (!trimmed) return;

    updateBookTitle(id, trimmed);
    updateView();
    return;
  }

  if (action === 'toggle') {
    const book = getBookById(id);
    if (!book) return;

    if (book.status === 'available') {
      const borrower = prompt('请输入借阅人姓名');
      if (borrower === null) return;

      const trimmed = borrower.trim();
      if (!trimmed) return;

      toggleBorrow(id, trimmed);
    } else {
      const ok = confirm('确认归还该书？');
      if (!ok) return;
      toggleBorrow(id, '');
    }

    updateView();
  }
});

updateView();
