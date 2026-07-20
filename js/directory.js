// Directory — restaurants, repair, electrical, etc.

const Directory = {
  currentFilter: 'all',
  currentSearch: '',

  render() {
    const items = getDirectory();
    const filtered = items.filter(i => {
      if (this.currentFilter !== 'all' && i.category !== this.currentFilter) return false;
      if (this.currentSearch) {
        const q = this.currentSearch.toLowerCase();
        if (!i.name.toLowerCase().includes(q) && !i.address.toLowerCase().includes(q)) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      return `<div class="card p-8 text-center" style="color:var(--text-muted)">
        <div class="text-4xl mb-2">🔍</div>
        <p>No places match your search.</p>
      </div>`;
    }

    const categoryIcons = {
      restaurants: '🍴',
      repair: '🔧',
      electrical: '⚡',
      stationery: '📚',
      printout: '🖨️',
      laundry: '👔',
      medical: '💊'
    };
    const categoryLabels = {
      restaurants: 'Restaurants',
      repair: 'Repair Shops',
      electrical: 'Electrical Shops',
      stationery: 'Stationery',
      printout: 'Print-out',
      laundry: 'Laundry',
      medical: 'Medical'
    };

    return `<div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      ${filtered.map(i => `
        <div class="card p-4 hover:shadow-md transition">
          <div class="flex items-start gap-3">
            <div class="text-3xl">${categoryIcons[i.category] || '📍'}</div>
            <div class="flex-1 min-w-0">
              <div class="font-semibold" style="color:var(--text)">${escapeHtml(i.name)}</div>
              <div class="text-xs" style="color:var(--text-muted)">${categoryLabels[i.category] || i.category}</div>
              <div class="text-sm mt-2" style="color:var(--text)">📍 ${escapeHtml(i.address)}</div>
              <div class="text-sm" style="color:var(--text)">📏 ${escapeHtml(i.distance)}</div>
              <div class="text-sm" style="color:var(--text)">📞 <a href="tel:${i.contact}" class="text-indigo-600">${escapeHtml(i.contact)}</a></div>
              <div class="mt-3 flex gap-2">
                <a href="tel:${i.contact}" class="flex-1 text-center px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-sm font-semibold">📞 Call</a>
                <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(i.name + ' ' + i.address)}" target="_blank"
                  class="flex-1 text-center px-3 py-1.5 border rounded-lg text-sm font-semibold" style="border-color:var(--border); color:var(--text)">🧭 Directions</a>
              </div>
            </div>
          </div>
        </div>
      `).join('')}
    </div>`;
  },

  refresh() {
    const list = document.getElementById('dirList');
    if (list) list.innerHTML = this.render();
  },

  setFilter(f) {
    this.currentFilter = f;
    document.querySelectorAll('.dir-filter').forEach(b => {
      b.classList.toggle('active', b.dataset.filter === f);
    });
    this.refresh();
  },

  setSearch(q) {
    this.currentSearch = q;
    this.refresh();
  }
};
