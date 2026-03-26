const dom = {
  titleInput: document.getElementById('titleInput'),
  addBtn: document.getElementById('addBtn'),
  bookList: document.getElementById('bookList'),
  searchInput: document.getElementById('searchInput'),
  clearSearchBtn: document.getElementById('clearSearchBtn'),
  usernameInput: document.getElementById('usernameInput'),
  passwordInput: document.getElementById('passwordInput'),
  loginBtn: document.getElementById('loginBtn'),
  logoutBtn: document.getElementById('logoutBtn'),
  authStatus: document.getElementById('authStatus'),
  statsTotal: document.getElementById('statsTotal'),
  statsAvailable: document.getElementById('statsAvailable'),
  statsBorrowed: document.getElementById('statsBorrowed'),
  statsVisible: document.getElementById('statsVisible')
};

export function getDOM() {
  return dom;
}

export function renderAll({ stats, isAdmin }) {
  renderStats(stats);
  renderList(stats.visible, isAdmin);
  renderAuth(isAdmin);
  renderControls(isAdmin);
}

function renderStats(stats) {
  dom.statsTotal.textContent = `总数: ${stats.total}`;
  dom.statsAvailable.textContent = `在馆: ${stats.available}`;
  dom.statsBorrowed.textContent = `借出: ${stats.borrowed}`;
  dom.statsVisible.textContent = `当前显示: ${stats.visibleCount}`;
}

function renderAuth(isAdmin) {
  dom.authStatus.textContent = isAdmin ? '已登录' : '未登录';
}

function renderControls(isAdmin) {
  dom.addBtn.disabled = !isAdmin;
  dom.logoutBtn.disabled = !isAdmin;
}

function renderList(books, isAdmin) {
  dom.bookList.innerHTML = '';

  books.forEach((book) => {
    const li = document.createElement('li');
    const disabledAttr = isAdmin ? '' : 'disabled';
    const toggleText = book.status === 'available' ? '借出' : '归还';
    const borrowerText = book.borrower ? `借阅人: ${book.borrower}` : '借阅人: -';

    li.innerHTML = `
      <div class="book-main">
        <div class="book-title">编号: ${book.id} | 书名: ${book.title}</div>
        <div class="book-meta">状态: ${book.status === 'available' ? '在馆' : '借出'} | ${borrowerText}</div>
      </div>
      <div class="book-actions">
        <button data-action="toggle" data-id="${book.id}" ${disabledAttr}>${toggleText}</button>
        <button data-action="edit" data-id="${book.id}" ${disabledAttr}>编辑</button>
        <button data-action="delete" data-id="${book.id}" ${disabledAttr}>删除</button>
      </div>
    `;

    dom.bookList.appendChild(li);
  });
}
