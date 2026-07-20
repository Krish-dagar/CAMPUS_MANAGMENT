// Campus map — render SVG buildings, handle clicks + filters + search

const MapView = {
  typeColors: {
    academic: '#4f46e5',  // indigo
    service:  '#0ea5e9',  // sky
    food:     '#f59e0b',  // amber
    sports:   '#16a34a',  // green
    hostel:   '#ec4899'   // pink
  },

  render() {
    const u = Auth.currentUser();
    const buildings = getBuildings();
    const filter = MapView._filter || 'all';
    const search = (MapView._search || '').toLowerCase();

    let svg = `
      <svg id="campusMap" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 980" style="width:100%; height:auto; background:#e0f2fe; border-radius:12px;">
        <defs>
          <pattern id="grass" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <rect width="40" height="40" fill="#dcfce7"/>
            <circle cx="10" cy="15" r="2" fill="#86efac" opacity="0.5"/>
            <circle cx="30" cy="25" r="2" fill="#86efac" opacity="0.5"/>
          </pattern>
        </defs>
        <rect width="1080" height="980" fill="url(#grass)"/>

        <!-- Roads -->
        <rect x="50" y="270" width="980" height="20" fill="#cbd5e1"/>
        <rect x="50" y="470" width="980" height="20" fill="#cbd5e1"/>
        <rect x="50" y="630" width="980" height="20" fill="#cbd5e1"/>
        <rect x="50" y="790" width="980" height="20" fill="#cbd5e1"/>
        <rect x="290" y="60"  width="20" height="900" fill="#cbd5e1"/>
        <rect x="510" y="60"  width="20" height="900" fill="#cbd5e1"/>
        <rect x="730" y="60"  width="20" height="900" fill="#cbd5e1"/>
        <rect x="950" y="60"  width="20" height="900" fill="#cbd5e1"/>

        <!-- Campus boundary -->
        <rect x="50" y="60" width="980" height="900" fill="none" stroke="#475569" stroke-width="3" stroke-dasharray="8,4" rx="10"/>

        <!-- Title -->
        <text x="540" y="40" text-anchor="middle" font-size="20" font-weight="bold" fill="#1e3a8a">VIT Chennai — Campus Map</text>

        <!-- Trees -->
        <g fill="#16a34a" opacity="0.5">
          <circle cx="60" cy="50" r="14"/><circle cx="60" cy="50" r="8" fill="#22c55e"/>
          <circle cx="1020" cy="50" r="14"/><circle cx="1020" cy="50" r="8" fill="#22c55e"/>
          <circle cx="60" cy="970" r="14"/><circle cx="60" cy="970" r="8" fill="#22c55e"/>
          <circle cx="1020" cy="970" r="14"/><circle cx="1020" cy="970" r="8" fill="#22c55e"/>
          <circle cx="500" cy="640" r="20"/><circle cx="500" cy="640" r="12" fill="#22c55e"/>
          <circle cx="600" cy="660" r="18"/><circle cx="600" cy="660" r="10" fill="#22c55e"/>
        </g>
    `;

    buildings.forEach(b => {
      // Filter
      if (filter !== 'all' && b.type !== filter) return;

      // Search highlight
      const matchesSearch = !search || b.name.toLowerCase().includes(search);

      const color = this.typeColors[b.type] || '#6b7280';
      const opacity = matchesSearch ? '1' : '0.25';
      const isRestricted = b.hostelerOnly && !Auth.isHosteler();

      svg += `
        <g class="building" data-building-id="${b.id}" opacity="${opacity}">
          <polygon points="${b.polygon}" fill="${color}" stroke="white" stroke-width="2" />
          ${isRestricted ? `<text x="${b.labelX}" y="${b.labelY + 5}" class="building-label">🔒</text>` : ''}
          <text x="${b.labelX}" y="${b.labelY}" class="building-label">${escapeHtml(b.name.split(' ')[0])}</text>
        </g>
      `;
    });

    svg += `</svg>`;
    return svg;
  },

  setFilter(f) {
    this._filter = f;
    this.refresh();
  },

  setSearch(q) {
    this._search = q;
    this.refresh();
  },

  refresh() {
    const container = document.getElementById('mapContainer');
    if (!container) return;
    container.innerHTML = this.render();
    this.attachHandlers();
  },

  attachHandlers() {
    document.querySelectorAll('.building').forEach(g => {
      g.addEventListener('click', () => {
        const id = g.dataset.buildingId;
        this.showInfo(id);
      });
    });
  },

  showInfo(id) {
    const b = getBuildings().find(x => x.id === id);
    if (!b) return;
    const u = Auth.currentUser();
    const isRestricted = b.hostelerOnly && !Auth.isHosteler();

    let restrictedBanner = '';
    if (isRestricted) {
      restrictedBanner = `<div class="mb-3 p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-sm">
        🔒 <strong>Restricted to hostelers.</strong> Switch your role in profile to a hosteler to view full info.
      </div>`;
    }

    const info = b.info || {};
    const blocks = [
      { title: '🏢 Departments', items: info.departments || [] },
      { title: '🚪 Rooms & Facilities', items: info.rooms || [] },
      { title: '🛍️ Shops & Services', items: info.shops || [] },
      { title: '🏀 Sports', items: info.sports || [] }
    ];

    let body = restrictedBanner;
    blocks.forEach(blk => {
      if (!blk.items || blk.items.length === 0) return;
      if (isRestricted && (blk.title.includes('Rooms') || blk.title.includes('Sports'))) {
        // Even restricted, show that there are rooms/sports, but not details
        body += `<div class="mb-3">
          <div class="font-semibold text-sm mb-1" style="color:var(--text-muted)">${blk.title}</div>
          <div class="text-sm" style="color:var(--text-muted)">🔒 Hidden — hosteler access required</div>
        </div>`;
        return;
      }
      body += `<div class="mb-3">
        <div class="font-semibold text-sm mb-1" style="color:var(--text-muted)">${blk.title}</div>
        <ul class="text-sm space-y-1">
          ${blk.items.map(i => `<li>• ${escapeHtml(i)}</li>`).join('')}
        </ul>
      </div>`;
    });

    body += `<a href="https://www.google.com/maps/search/?api=1&query=VIT+Chennai" target="_blank"
      class="mt-3 inline-block w-full text-center px-3 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700">
      📍 Get directions (Google Maps)
    </a>`;

    document.getElementById('infoContent').innerHTML = `
      <div class="flex items-start justify-between mb-3">
        <div>
          <div class="text-2xl font-bold" style="color:var(--text)">${escapeHtml(b.name)}</div>
          <div class="text-xs mt-1">
            <span class="px-2 py-0.5 rounded-full text-white" style="background:${this.typeColors[b.type]}">${b.type}</span>
          </div>
        </div>
        <button id="closeInfo" class="text-2xl" style="color:var(--text-muted)">×</button>
      </div>
      ${body}
    `;

    document.getElementById('infoPanel').classList.add('open');

    document.getElementById('closeInfo').addEventListener('click', () => {
      document.getElementById('infoPanel').classList.remove('open');
    });

    // Mark selected
    document.querySelectorAll('.building polygon').forEach(p => p.classList.remove('selected'));
    const sel = document.querySelector(`.building[data-building-id="${id}"] polygon`);
    if (sel) sel.classList.add('selected');
  }
};
