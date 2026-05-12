'use strict';

const API = '/api';
let currentLoanFilter = '';
let bookSearchTimer, memberSearchTimer;

// --- Navigation ---
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(`page-${name}`).classList.add('active');
  event.currentTarget.classList.add('active');

  if (name === 'dashboard') loadDashboard();
  if (name === 'books') loadBooks();
  if (name === 'members') loadMembers();
  if (name === 'loans') loadLoans();
}

// --- Toast ---
function showToast(msg, type = 'success') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = `toast ${type} show`;
  setTimeout(() => t.classList.remove('show'), 3000);
}

// --- Modal ---
function openModal(id) {
  document.getElementById(id).classList.add('open');
  if (id === 'loan-modal') prefillLoanSelects();
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}
window.addEventListener('click', e => {
  if (e.target.classList.contains('modal')) {
    e.target.classList.remove('open');
  }
});

// --- API helper ---
async function apiFetch(url, options = {}) {
  const res = await fetch(API + url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.error || data.errors?.[0]?.msg || 'Алдаа гарлаа');
  return data;
}

// =========== DASHBOARD ===========
async function loadDashboard() {
  try {
    const { data } = await apiFetch('/dashboard');
    document.querySelector('#stat-books .stat-value').textContent = data.totalBooks;
    document.querySelector('#stat-members .stat-value').textContent = data.totalMembers;
    document.querySelector('#stat-active .stat-value').textContent = data.activeLoans;
    document.querySelector('#stat-overdue .stat-value').textContent = data.overdueLoans;

    const list = document.getElementById('recent-loans-list');
    if (data.recentLoans.length === 0) {
      list.innerHTML = '<div class="empty-state">Зээл байхгүй байна</div>';
      return;
    }
    list.innerHTML = data.recentLoans.map(l => `
      <div class="loan-row ${l.status}">
        <div class="loan-book">📖 ${l.book?.title || '—'}</div>
        <div class="loan-member">👤 ${l.member?.name || '—'}</div>
        <div class="loan-date">Буцаах: ${formatDate(l.dueDate)}</div>
        <span class="status-badge status-${l.status}">${statusLabel(l.status)}</span>
      </div>`).join('');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

// =========== BOOKS ===========
async function loadBooks(search = '') {
  try {
    const q = search ? `?search=${encodeURIComponent(search)}` : '';
    const { data } = await apiFetch(`/books${q}`);
    const el = document.getElementById('books-list');
    if (data.length === 0) {
      el.innerHTML = '<div class="empty-state">Ном олдсонгүй</div>';
      return;
    }
    el.innerHTML = data.map(b => `
      <div class="card">
        <div class="card-title">${esc(b.title)}</div>
        <div class="card-subtitle">${esc(b.author)}</div>
        <div class="card-meta">
          ${b.genre ? `<span class="badge">${esc(b.genre)}</span>` : ''}
          ${b.publishedYear ? `<span class="badge">${b.publishedYear}</span>` : ''}
          <span class="badge ${b.availableCopies > 0 ? 'available' : 'unavailable'}">
            ${b.availableCopies}/${b.totalCopies} ширхэг
          </span>
        </div>
        <div class="card-actions">
          <button class="btn btn-secondary btn-sm" onclick="editBook('${b._id}')">Засах</button>
          <button class="btn btn-danger btn-sm" onclick="deleteBook('${b._id}', '${esc(b.title)}')">Устгах</button>
        </div>
      </div>`).join('');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

function searchBooks() {
  clearTimeout(bookSearchTimer);
  bookSearchTimer = setTimeout(() => loadBooks(document.getElementById('book-search').value), 400);
}

function editBook(id) {
  apiFetch(`/books/${id}`).then(({ data: b }) => {
    document.getElementById('book-modal-title').textContent = 'Ном засах';
    document.getElementById('book-id').value = b._id;
    document.getElementById('book-title').value = b.title;
    document.getElementById('book-author').value = b.author;
    document.getElementById('book-isbn').value = b.isbn || '';
    document.getElementById('book-genre').value = b.genre || '';
    document.getElementById('book-year').value = b.publishedYear || '';
    document.getElementById('book-copies').value = b.totalCopies;
    openModal('book-modal');
  }).catch(err => showToast(err.message, 'error'));
}

async function submitBook(e) {
  e.preventDefault();
  const id = document.getElementById('book-id').value;
  const body = {
    title: document.getElementById('book-title').value,
    author: document.getElementById('book-author').value,
    isbn: document.getElementById('book-isbn').value || undefined,
    genre: document.getElementById('book-genre').value || undefined,
    publishedYear: document.getElementById('book-year').value || undefined,
    totalCopies: parseInt(document.getElementById('book-copies').value),
  };
  try {
    if (id) {
      await apiFetch(`/books/${id}`, { method: 'PUT', body: JSON.stringify(body) });
      showToast('Ном амжилттай шинэчлэгдлээ');
    } else {
      await apiFetch('/books', { method: 'POST', body: JSON.stringify(body) });
      showToast('Ном амжилттай нэмэгдлээ');
    }
    closeModal('book-modal');
    document.getElementById('book-form').reset();
    document.getElementById('book-id').value = '';
    document.getElementById('book-modal-title').textContent = 'Ном нэмэх';
    loadBooks();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

async function deleteBook(id, title) {
  if (!confirm(`"${title}" номыг устгах уу?`)) return;
  try {
    await apiFetch(`/books/${id}`, { method: 'DELETE' });
    showToast('Ном устгагдлаа');
    loadBooks();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

// =========== MEMBERS ===========
async function loadMembers(search = '') {
  try {
    const q = search ? `?search=${encodeURIComponent(search)}` : '';
    const { data } = await apiFetch(`/members${q}`);
    const el = document.getElementById('members-list');
    if (data.length === 0) {
      el.innerHTML = '<div class="empty-state">Гишүүн олдсонгүй</div>';
      return;
    }
    el.innerHTML = data.map(m => `
      <div class="card">
        <div class="card-title">👤 ${esc(m.name)}</div>
        <div class="card-subtitle">${esc(m.email)}</div>
        <div class="card-meta">
          <span class="badge">${esc(m.membershipId)}</span>
          ${m.phone ? `<span class="badge">${esc(m.phone)}</span>` : ''}
        </div>
        <div class="card-actions">
          <button class="btn btn-secondary btn-sm" onclick="editMember('${m._id}')">Засах</button>
          <button class="btn btn-danger btn-sm" onclick="deleteMember('${m._id}', '${esc(m.name)}')">Устгах</button>
        </div>
      </div>`).join('');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

function searchMembers() {
  clearTimeout(memberSearchTimer);
  memberSearchTimer = setTimeout(() => loadMembers(document.getElementById('member-search').value), 400);
}

function editMember(id) {
  apiFetch(`/members/${id}`).then(({ data: m }) => {
    document.getElementById('member-modal-title').textContent = 'Гишүүн засах';
    document.getElementById('member-id').value = m._id;
    document.getElementById('member-name').value = m.name;
    document.getElementById('member-email').value = m.email;
    document.getElementById('member-phone').value = m.phone || '';
    openModal('member-modal');
  }).catch(err => showToast(err.message, 'error'));
}

async function submitMember(e) {
  e.preventDefault();
  const id = document.getElementById('member-id').value;
  const body = {
    name: document.getElementById('member-name').value,
    email: document.getElementById('member-email').value,
    phone: document.getElementById('member-phone').value || undefined,
  };
  try {
    if (id) {
      await apiFetch(`/members/${id}`, { method: 'PUT', body: JSON.stringify(body) });
      showToast('Гишүүн шинэчлэгдлээ');
    } else {
      await apiFetch('/members', { method: 'POST', body: JSON.stringify(body) });
      showToast('Гишүүн нэмэгдлээ');
    }
    closeModal('member-modal');
    document.getElementById('member-form').reset();
    document.getElementById('member-id').value = '';
    document.getElementById('member-modal-title').textContent = 'Гишүүн нэмэх';
    loadMembers();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

async function deleteMember(id, name) {
  if (!confirm(`"${name}"-г устгах уу?`)) return;
  try {
    await apiFetch(`/members/${id}`, { method: 'DELETE' });
    showToast('Гишүүн устгагдлаа');
    loadMembers();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

// =========== LOANS ===========
async function loadLoans(status = currentLoanFilter) {
  currentLoanFilter = status;
  try {
    const q = status ? `?status=${status}` : '';
    const { data } = await apiFetch(`/loans${q}`);
    const el = document.getElementById('loans-list');
    if (data.length === 0) {
      el.innerHTML = '<div class="empty-state">Зээл олдсонгүй</div>';
      return;
    }
    el.innerHTML = data.map(l => `
      <div class="loan-row ${l.status}">
        <div>
          <div class="loan-book">📖 ${esc(l.book?.title || '—')}</div>
          <div class="loan-member">${esc(l.book?.author || '')}</div>
        </div>
        <div>
          <div class="loan-book">👤 ${esc(l.member?.name || '—')}</div>
          <div class="loan-member">${esc(l.member?.membershipId || '')}</div>
        </div>
        <div class="loan-date">
          Зээлсэн: ${formatDate(l.loanDate)}<br>
          Буцаах: ${formatDate(l.dueDate)}
          ${l.returnDate ? `<br>Буцаасан: ${formatDate(l.returnDate)}` : ''}
        </div>
        <div style="display:flex;flex-direction:column;gap:0.4rem;align-items:flex-end">
          <span class="status-badge status-${l.status}">${statusLabel(l.status)}</span>
          ${l.status !== 'returned' ? `<button class="btn btn-secondary btn-sm" onclick="returnLoan('${l._id}')">Буцаах</button>` : ''}
        </div>
      </div>`).join('');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

function filterLoans(status) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  event.currentTarget.classList.add('active');
  loadLoans(status);
}

async function prefillLoanSelects() {
  try {
    const [books, members] = await Promise.all([
      apiFetch('/books'),
      apiFetch('/members'),
    ]);
    const bSel = document.getElementById('loan-book');
    bSel.innerHTML = '<option value="">— Ном сонгох —</option>' +
      books.data.filter(b => b.availableCopies > 0).map(b =>
        `<option value="${b._id}">${esc(b.title)} (${b.availableCopies} ширхэг)</option>`
      ).join('');
    const mSel = document.getElementById('loan-member');
    mSel.innerHTML = '<option value="">— Гишүүн сонгох —</option>' +
      members.data.map(m =>
        `<option value="${m._id}">${esc(m.name)} — ${esc(m.membershipId)}</option>`
      ).join('');
    // Minimum due date: tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    document.getElementById('loan-duedate').min = tomorrow.toISOString().split('T')[0];
  } catch (err) {
    showToast(err.message, 'error');
  }
}

async function submitLoan(e) {
  e.preventDefault();
  const body = {
    book: document.getElementById('loan-book').value,
    member: document.getElementById('loan-member').value,
    dueDate: document.getElementById('loan-duedate').value,
  };
  try {
    await apiFetch('/loans', { method: 'POST', body: JSON.stringify(body) });
    showToast('Ном амжилттай зээлдүүллээ');
    closeModal('loan-modal');
    document.getElementById('loan-form').reset();
    loadLoans();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

async function returnLoan(id) {
  if (!confirm('Номыг буцаасан гэж бүртгэх үү?')) return;
  try {
    await apiFetch(`/loans/${id}/return`, { method: 'PUT' });
    showToast('Ном буцаасан гэж бүртгэгдлээ');
    loadLoans();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

// --- Helpers ---
function formatDate(d) {
  if (!d) return '—';
  return new Date(d).toLocaleDateString('mn-MN', { year: 'numeric', month: '2-digit', day: '2-digit' });
}
function statusLabel(s) {
  return { active: 'Идэвхтэй', overdue: 'Хоцорсон', returned: 'Буцаасан' }[s] || s;
}
function esc(str) {
  if (!str) return '';
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// --- Init ---
loadDashboard();
