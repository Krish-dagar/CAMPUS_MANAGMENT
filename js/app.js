// Shared utilities — theme, nav, search, notifications, top bar

// Apply theme before paint to avoid flash
(function applyThemeEarly() {
  const t = getTheme();
  if (t === 'dark') document.documentElement.classList.add('dark');
})();

const App = {
  // Initialize top nav on a page
  initNav(opts = {}) {
    const u = Auth.currentUser();
    if (!u) return;

    // Theme toggle
    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => this.toggleTheme());
      this.refreshThemeIcon();
    }

    // User menu / logout
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) logoutBtn.addEventListener('click', () => Auth.logout());

    // Notifications bell
    this.renderNotifBell();

    // Mobile menu toggle
    const mobBtn = document.getElementById('mobileMenuBtn');
    const sidebar = document.getElementById('sidebar');
    if (mobBtn && sidebar) {
      mobBtn.addEventListener('click', () => sidebar.classList.toggle('open'));
    }

    // User avatar initial
    const avatar = document.getElementById('userAvatar');
    if (avatar) avatar.textContent = (u.name || 'U').charAt(0).toUpperCase();

    // User name in nav
    const userName = document.getElementById('userName');
    if (userName) userName.textContent = u.name;

    // Page title (for active nav)
    document.querySelectorAll('.nav-link[data-page]').forEach(a => {
      if (a.dataset.page === opts.page) a.classList.add('active');
    });
  },

  toggleTheme() {
    const isDark = document.documentElement.classList.toggle('dark');
    setTheme(isDark ? 'dark' : 'light');
    this.refreshThemeIcon();
  },

  refreshThemeIcon() {
    const btn = document.getElementById('themeToggle');
    if (!btn) return;
    btn.textContent = document.documentElement.classList.contains('dark') ? '☀️' : '🌙';
    btn.title = btn.textContent === '☀️' ? 'Switch to light mode' : 'Switch to dark mode';
  },

  renderNotifBell() {
    const u = Auth.currentUser();
    if (!u) return;
    const notifs = getNotifs(u.id);
    const unread = notifs.filter(n => !n.read).length;
    const dot = document.getElementById('notifDot');
    if (dot) dot.style.display = unread > 0 ? 'block' : 'none';

    const list = document.getElementById('notifList');
    if (list) {
      if (notifs.length === 0) {
        list.innerHTML = '<div class="p-4 text-sm text-center" style="color:var(--text-muted)">No notifications yet</div>';
      } else {
        list.innerHTML = notifs.slice(0, 5).map(n => `
          <a href="${n.link}" class="block px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 border-b" style="border-color:var(--border)">
            <div class="text-sm">${escapeHtml(n.text)}</div>
            <div class="text-xs mt-1" style="color:var(--text-muted)">${timeAgo(n.createdAt)}</div>
          </a>
        `).join('');
      }
    }
  },

  // Global search
  initSearch() {
    const input = document.getElementById('globalSearch');
    const dropdown = document.getElementById('searchDropdown');
    if (!input || !dropdown) return;

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      if (q.length < 2) { dropdown.classList.add('hidden'); return; }

      const results = { posts: [], buildings: [], people: [], events: [] };

      // posts
      getPosts().forEach(p => {
        if (p.text.toLowerCase().includes(q)) {
          results.posts.push({ id: p.id, text: p.text, channelId: p.channelId });
        }
      });

      // buildings
      getBuildings().forEach(b => {
        if (b.name.toLowerCase().includes(q)) {
          results.buildings.push({ id: b.id, name: b.name });
        }
      });

      // people
      getUsers().forEach(usr => {
        if (usr.name.toLowerCase().includes(q) || usr.email.toLowerCase().includes(q)) {
          results.people.push({ id: usr.id, name: usr.name, email: usr.email });
        }
      });

      // events
      getEvents().forEach(e => {
        if (e.title.toLowerCase().includes(q)) {
          results.events.push({ id: e.id, title: e.title, date: e.date });
        }
      });

      this.renderSearchResults(results, dropdown);
    });

    // close on outside click
    document.addEventListener('click', e => {
      if (!input.contains(e.target) && !dropdown.contains(e.target)) {
        dropdown.classList.add('hidden');
      }
    });

    input.addEventListener('focus', () => {
      if (input.value.trim().length >= 2) input.dispatchEvent(new Event('input'));
    });
  },

  renderSearchResults(results, dropdown) {
    let html = '';
    if (results.posts.length) {
      html += `<div class="p-2 text-xs font-semibold uppercase" style="color:var(--text-muted)">Posts</div>`;
      results.posts.slice(0,3).forEach(p => {
        html += `<a href="home.html?channel=${p.channelId}" class="block px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded text-sm">${escapeHtml(p.text.slice(0,80))}…</a>`;
      });
    }
    if (results.buildings.length) {
      html += `<div class="p-2 text-xs font-semibold uppercase" style="color:var(--text-muted)">Buildings</div>`;
      results.buildings.slice(0,3).forEach(b => {
        html += `<a href="map.html?b=${b.id}" class="block px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded text-sm">🏢 ${escapeHtml(b.name)}</a>`;
      });
    }
    if (results.people.length) {
      html += `<div class="p-2 text-xs font-semibold uppercase" style="color:var(--text-muted)">People</div>`;
      results.people.slice(0,3).forEach(p => {
        html += `<div class="block px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded text-sm">👤 ${escapeHtml(p.name)} <span class="text-xs" style="color:var(--text-muted)">${escapeHtml(p.email)}</span></div>`;
      });
    }
    if (results.events.length) {
      html += `<div class="p-2 text-xs font-semibold uppercase" style="color:var(--text-muted)">Events</div>`;
      results.events.slice(0,3).forEach(e => {
        html += `<a href="events.html" class="block px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded text-sm">📅 ${escapeHtml(e.title)} <span class="text-xs" style="color:var(--text-muted)">${e.date}</span></a>`;
      });
    }
    if (!html) html = `<div class="p-4 text-sm text-center" style="color:var(--text-muted)">No results found</div>`;
    dropdown.innerHTML = html;
    dropdown.classList.remove('hidden');
  }
};

// HTML escape helper
function escapeHtml(s) {
  if (s == null) return '';
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Avatar helper
function avatarHtml(name, size = 36) {
  const initial = (name || '?').charAt(0).toUpperCase();
  return `<div class="avatar" style="width:${size}px; height:${size}px; font-size:${size/2.5}px">${initial}</div>`;
}

// Open modal
function openModal(html) {
  closeModal();
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.id = 'modalBackdrop';
  backdrop.innerHTML = `<div class="modal">${html}</div>`;
  backdrop.addEventListener('click', e => { if (e.target === backdrop) closeModal(); });
  document.body.appendChild(backdrop);
  document.body.classList.add('modal-open');
}

function closeModal() {
  const m = document.getElementById('modalBackdrop');
  if (m) m.remove();
  document.body.classList.remove('modal-open');
}
