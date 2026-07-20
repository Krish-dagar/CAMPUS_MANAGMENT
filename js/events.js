// Events — custom month-view calendar with OD events

const Events = {
  cursor: new Date(),  // currently displayed month
  selectedDate: null,  // currently focused date (yyyy-mm-dd)

  render() {
    const monthStart = new Date(this.cursor.getFullYear(), this.cursor.getMonth(), 1);
    const monthEnd   = new Date(this.cursor.getFullYear(), this.cursor.getMonth() + 1, 0);
    const startDay   = monthStart.getDay(); // 0 = Sun
    const totalDays  = monthEnd.getDate();

    const today = isoDate(new Date());
    const events = getEvents();

    // Map date -> events
    const byDate = {};
    events.forEach(e => {
      if (!byDate[e.date]) byDate[e.date] = [];
      byDate[e.date].push(e);
    });

    const monthName = this.cursor.toLocaleString('default', { month: 'long', year: 'numeric' });

    let cells = '';
    // Leading blanks
    for (let i = 0; i < startDay; i++) {
      cells += `<div class="calendar-day empty"></div>`;
    }
    // Days
    for (let d = 1; d <= totalDays; d++) {
      const dt = new Date(this.cursor.getFullYear(), this.cursor.getMonth(), d);
      const iso = isoDate(dt);
      const has = (byDate[iso] || []).length > 0;
      const isToday = iso === today;
      const isSelected = iso === this.selectedDate;
      cells += `<div class="calendar-day ${has ? 'has-event' : ''} ${isToday ? 'today' : ''} ${isSelected ? 'ring-2 ring-indigo-500' : ''}" data-date="${iso}">
        <div>${d}</div>
        ${has ? `<div class="text-xs mt-1" style="color:var(--text-muted)">${byDate[iso].length} event${byDate[iso].length > 1 ? 's' : ''}</div>` : ''}
      </div>`;
    }

    return `
      <div class="card p-4">
        <div class="flex items-center justify-between mb-4">
          <button id="prevMonth" class="px-3 py-1 border rounded-lg" style="border-color:var(--border); color:var(--text)">‹</button>
          <div class="text-lg font-bold" style="color:var(--text)">${monthName}</div>
          <button id="nextMonth" class="px-3 py-1 border rounded-lg" style="border-color:var(--border); color:var(--text)">›</button>
        </div>
        <div class="calendar-grid mb-1">
          ${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => `<div class="text-center text-xs font-semibold" style="color:var(--text-muted)">${d}</div>`).join('')}
        </div>
        <div class="calendar-grid">${cells}</div>
      </div>
    `;
  },

  attachHandlers() {
    document.getElementById('prevMonth').addEventListener('click', () => {
      this.cursor.setMonth(this.cursor.getMonth() - 1);
      this.refresh();
    });
    document.getElementById('nextMonth').addEventListener('click', () => {
      this.cursor.setMonth(this.cursor.getMonth() + 1);
      this.refresh();
    });
    document.querySelectorAll('.calendar-day[data-date]').forEach(d => {
      d.addEventListener('click', () => {
        this.selectedDate = d.dataset.date;
        this.refresh();
        this.showDayEvents(d.dataset.date);
      });
    });
  },

  refresh() {
    const cal = document.getElementById('calendar');
    if (cal) {
      cal.innerHTML = this.render();
      this.attachHandlers();
    }
    this.renderUpcoming();
  },

  showDayEvents(iso) {
    const events = getEvents().filter(e => e.date === iso);
    const dt = new Date(iso);
    const dateStr = dt.toLocaleDateString('default', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    const u = Auth.currentUser();

    if (events.length === 0) {
      openModal(`
        <h3 class="text-lg font-bold mb-2" style="color:var(--text)">${dateStr}</h3>
        <p class="text-sm" style="color:var(--text-muted)">No events scheduled for this day.</p>
        <div class="mt-4 flex justify-end">
          <button onclick="closeModal()" class="px-3 py-1.5 border rounded-lg text-sm" style="border-color:var(--border); color:var(--text)">Close</button>
        </div>
      `);
      return;
    }

    const html = events.map(e => {
      const registered = e.registered.includes(u.id);
      return `
        <div class="card p-3 mb-3">
          <div class="flex items-start justify-between gap-2">
            <div>
              <div class="font-semibold" style="color:var(--text)">${escapeHtml(e.title)}</div>
              <div class="text-sm mt-1" style="color:var(--text-muted)">⏰ ${escapeHtml(e.time)}</div>
              <div class="text-sm" style="color:var(--text-muted)">📍 ${escapeHtml(e.venue)}</div>
              <div class="text-sm" style="color:var(--text-muted)">🎯 ${escapeHtml(e.organizer)}</div>
              <div class="text-sm mt-2" style="color:var(--text)">${escapeHtml(e.description || '')}</div>
            </div>
            <div class="text-right">
              ${e.odEligible ? '<div class="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700 mb-2">OD Eligible</div>' : '<div class="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-700 mb-2">No OD</div>'}
              <button class="px-3 py-1.5 ${registered ? 'bg-gray-300' : 'bg-indigo-600'} text-white rounded-lg text-sm font-semibold"
                ${registered ? 'disabled' : ''} data-event-id="${e.id}">
                ${registered ? '✓ Registered' : 'Register'}
              </button>
              <div class="text-xs mt-1" style="color:var(--text-muted)">${e.registered.length} registered</div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    openModal(`
      <h3 class="text-lg font-bold mb-3" style="color:var(--text)">${dateStr}</h3>
      <div>${html}</div>
      <div class="mt-4 flex justify-end">
        <button onclick="closeModal()" class="px-3 py-1.5 border rounded-lg text-sm" style="border-color:var(--border); color:var(--text)">Close</button>
      </div>
    `);

    document.querySelectorAll('[data-event-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const eid = btn.dataset.eventId;
        Events.register(eid);
      });
    });
  },

  register(eventId) {
    const u = Auth.currentUser();
    const events = getEvents();
    const e = events.find(x => x.id === eventId);
    if (!e) return;
    if (e.registered.includes(u.id)) { toast('Already registered', 'info'); return; }
    e.registered.push(u.id);
    setEvents(events);
    addNotif(u.id, `Registered for "${e.title}" on ${e.date}`, 'events.html');
    toast('Registered! See you there 🎉', 'success');
    closeModal();
    if (this.selectedDate) this.showDayEvents(this.selectedDate);
    this.renderUpcoming();
  },

  renderUpcoming() {
    const u = Auth.currentUser();
    const today = isoDate(new Date());
    const events = getEvents()
      .filter(e => e.date >= today)
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 5);

    const list = document.getElementById('upcomingList');
    if (!list) return;

    if (events.length === 0) {
      list.innerHTML = '<p class="text-sm" style="color:var(--text-muted)">No upcoming events</p>';
      return;
    }
    list.innerHTML = events.map(e => {
      const registered = e.registered.includes(u.id);
      return `<div class="card p-3 mb-2">
        <div class="flex items-start justify-between gap-2">
          <div>
            <div class="font-semibold text-sm" style="color:var(--text)">${escapeHtml(e.title)}</div>
            <div class="text-xs mt-1" style="color:var(--text-muted)">${e.date} · ${escapeHtml(e.time)}</div>
            <div class="text-xs" style="color:var(--text-muted)">${escapeHtml(e.venue)}</div>
          </div>
          ${e.odEligible ? '<div class="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700">OD</div>' : ''}
        </div>
      </div>`;
    }).join('');
  }
};
