// Hostel page — gym, study rooms, vending, mess, complaints, reps, wardens

const Hostel = {
  currentTab: 'gym',

  render() {
    const u = Auth.currentUser();
    const info = getHostelInfo();
    if (!info) return '<p>No hostel data</p>';

    const tabs = [
      { key: 'gym',          label: '🏋️ Gym',         render: () => this.renderGym(info.gym, u) },
      { key: 'study',        label: '📖 Study Rooms',  render: () => this.renderStudyRooms(info.studyRooms) },
      { key: 'vending',      label: '🥤 Vending',      render: () => this.renderVending(info.vending) },
      { key: 'mess',         label: '🍽️ Mess',         render: () => this.renderMess() },
      { key: 'announce',     label: '📣 Announcements', render: () => this.renderAnnouncements(info.announcements) },
      { key: 'wardens',      label: '👮 Wardens',      render: () => this.renderWardens(info.wardens, info.emergency) },
      { key: 'complaints',   label: '📝 Complaints',   render: () => this.renderComplaints(u) },
      { key: 'reps',         label: '🧑‍💼 Representatives', render: () => this.renderReps() }
    ];

    return `
      <div class="flex flex-wrap gap-2 mb-4 border-b pb-3" style="border-color:var(--border)">
        ${tabs.map(t => `<button class="tab ${t.key === this.currentTab ? 'active' : ''}" data-tab="${t.key}">${t.label}</button>`).join('')}
      </div>
      <div id="hostelTabContent">${tabs.find(t => t.key === this.currentTab).render()}</div>
    `;
  },

  setTab(key) {
    this.currentTab = key;
    document.getElementById('hostelContent').innerHTML = this.render();
    this.bindTabHandlers();
  },

  bindTabHandlers() {
    document.querySelectorAll('[data-tab]').forEach(b => {
      b.addEventListener('click', () => this.setTab(b.dataset.tab));
    });

    // Tab-specific handlers
    if (this.currentTab === 'complaints') this.bindComplaintForm();
    if (this.currentTab === 'reps') this.bindRepMessaging();
  },

  // ---- Renderers ----
  renderGym(gym, u) {
    const which = u.gender === 'female' ? 'girls' : 'boys';
    const g = gym[which];
    return `
      <h2 class="text-xl font-bold mb-3" style="color:var(--text)">${g.name}</h2>
      <div class="card p-4 mb-3">
        <div class="text-sm font-semibold mb-1" style="color:var(--text-muted)">Timings</div>
        <div>${escapeHtml(g.timings)}</div>
      </div>
      <div class="card p-4 mb-3">
        <div class="text-sm font-semibold mb-1" style="color:var(--text-muted)">Rules</div>
        <ul class="text-sm space-y-1">
          ${g.rules.map(r => `<li>• ${escapeHtml(r)}</li>`).join('')}
        </ul>
      </div>
      <div class="card p-4">
        <div class="text-sm font-semibold mb-1" style="color:var(--text-muted)">Equipment</div>
        <div class="flex flex-wrap gap-2">
          ${g.equipment.map(e => `<span class="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-sm">${escapeHtml(e)}</span>`).join('')}
        </div>
      </div>
    `;
  },

  renderStudyRooms(rooms) {
    return `
      <h2 class="text-xl font-bold mb-3" style="color:var(--text)">Study Rooms</h2>
      <p class="text-sm mb-3" style="color:var(--text-muted)">${rooms.length} study rooms across all hostel blocks</p>
      <div class="grid md:grid-cols-2 gap-3">
        ${rooms.map(r => `
          <div class="card p-4">
            <div class="flex items-center justify-between mb-2">
              <div class="font-semibold" style="color:var(--text)">${escapeHtml(r.block)}</div>
              <span class="text-xs px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700">${r.number} room${r.number > 1 ? 's' : ''}</span>
            </div>
            <div class="text-sm" style="color:var(--text-muted)">📍 ${escapeHtml(r.location)}</div>
            <div class="text-sm" style="color:var(--text-muted)">👥 Capacity: ${r.capacity}</div>
            <div class="text-sm" style="color:var(--text-muted)">⏰ ${escapeHtml(r.open)}</div>
          </div>
        `).join('')}
      </div>
    `;
  },

  renderVending(machines) {
    return `
      <h2 class="text-xl font-bold mb-3" style="color:var(--text)">Vending Machines</h2>
      <p class="text-sm mb-3" style="color:var(--text-muted)">${machines.length} machines across campus — refill times updated regularly</p>
      <div class="space-y-3">
        ${machines.map(m => `
          <div class="card p-4">
            <div class="flex items-start justify-between flex-wrap gap-2">
              <div>
                <div class="font-semibold" style="color:var(--text)">${escapeHtml(m.block)}</div>
                <div class="text-sm" style="color:var(--text-muted)">📍 ${escapeHtml(m.location)}</div>
                <div class="text-sm mt-1" style="color:var(--text)">Items: ${m.items.map(i => escapeHtml(i)).join(', ')}</div>
              </div>
              <div class="text-right">
                <div class="text-xs" style="color:var(--text-muted)">Last refill</div>
                <div class="text-sm font-medium" style="color:var(--text)">${escapeHtml(m.lastRefill)}</div>
                <div class="text-xs mt-2" style="color:var(--text-muted)">Next refill</div>
                <div class="text-sm font-medium text-indigo-600">${escapeHtml(m.nextRefill)}</div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  },

  renderMess() {
    const menu = getMessMenu();
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const messes = ['A-Mess', 'B-Mess', 'Ladies'];

    return `
      <h2 class="text-xl font-bold mb-3" style="color:var(--text)">Mess Menu</h2>
      <div class="flex gap-2 mb-3 flex-wrap">
        ${messes.map((m, i) => `<button class="tab mess-tab ${i === 0 ? 'active' : ''}" data-mess="${m}">${m}</button>`).join('')}
      </div>
      <div id="messContent">
        ${this.renderMessMenu('A-Mess', menu, days)}
      </div>
      <div class="mt-4 p-3 bg-indigo-50 rounded-lg text-sm">
        💬 <a href="home.html?channel=c26" class="text-indigo-600 font-semibold">Join the mess discussion channel</a> to share feedback.
      </div>
    `;
  },

  renderMessMenu(mess, menu, days) {
    const filtered = menu.filter(m => m.messId === mess);
    return `
      <div class="card overflow-hidden">
        <table class="w-full text-sm">
          <thead style="background:var(--bg)">
            <tr>
              <th class="px-3 py-2 text-left">Day</th>
              <th class="px-3 py-2 text-left">Breakfast</th>
              <th class="px-3 py-2 text-left">Lunch</th>
              <th class="px-3 py-2 text-left">Snacks</th>
              <th class="px-3 py-2 text-left">Dinner</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.map(m => `
              <tr class="border-t" style="border-color:var(--border)">
                <td class="px-3 py-2 font-semibold">${m.day}</td>
                <td class="px-3 py-2">${escapeHtml(m.breakfast)}</td>
                <td class="px-3 py-2">${escapeHtml(m.lunch)}</td>
                <td class="px-3 py-2">${escapeHtml(m.snacks)}</td>
                <td class="px-3 py-2">${escapeHtml(m.dinner)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  },

  renderAnnouncements(items) {
    return `
      <h2 class="text-xl font-bold mb-3" style="color:var(--text)">📣 Announcements</h2>
      <div class="space-y-3">
        ${items.map(a => `
          <div class="card p-4">
            <div class="flex items-start gap-2">
              ${a.pinned ? '<span class="text-amber-500">📌</span>' : '<span>•</span>'}
              <div class="flex-1">
                <div class="text-sm" style="color:var(--text)">${escapeHtml(a.text)}</div>
                <div class="text-xs mt-1" style="color:var(--text-muted)">${escapeHtml(a.date)}</div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  },

  renderWardens(wardens, emergency) {
    return `
      <h2 class="text-xl font-bold mb-3" style="color:var(--text)">👮 Wardens & Emergency</h2>
      <h3 class="text-sm font-semibold mb-2 mt-4" style="color:var(--text-muted)">WARDENS</h3>
      <div class="grid md:grid-cols-2 gap-3 mb-6">
        ${wardens.map(w => `
          <div class="card p-4">
            <div class="flex items-start gap-3">
              ${avatarHtml(w.name, 48)}
              <div class="flex-1 min-w-0">
                <div class="font-semibold" style="color:var(--text)">${escapeHtml(w.name)}</div>
                <div class="text-sm" style="color:var(--text-muted)">${escapeHtml(w.block)} Warden</div>
                <div class="text-sm mt-1">📞 <a href="tel:${w.phone}" class="text-indigo-600">${escapeHtml(w.phone)}</a></div>
                <div class="text-sm">📧 <a href="mailto:${w.email}" class="text-indigo-600">${escapeHtml(w.email)}</a></div>
                <div class="text-xs mt-1" style="color:var(--text-muted)">📍 ${escapeHtml(w.office)}</div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
      <h3 class="text-sm font-semibold mb-2" style="color:var(--text-muted)">EMERGENCY NUMBERS</h3>
      <div class="grid md:grid-cols-2 gap-2">
        ${emergency.map(e => `
          <div class="card p-3 flex items-center justify-between">
            <div>
              <div class="font-medium text-sm" style="color:var(--text)">${escapeHtml(e.name)}</div>
              <div class="text-xs" style="color:var(--text-muted)">${escapeHtml(e.available)}</div>
            </div>
            <a href="tel:${e.phone}" class="px-3 py-1.5 bg-red-100 text-red-700 rounded-md text-sm font-semibold">📞 ${escapeHtml(e.phone)}</a>
          </div>
        `).join('')}
      </div>
    `;
  },

  renderComplaints(u) {
    const mine = getComplaints().filter(c => c.userId === u.id).sort((a, b) => b.createdAt - a.createdAt);

    return `
      <h2 class="text-xl font-bold mb-3" style="color:var(--text)">📝 Complaints</h2>
      <div class="card p-4 mb-4">
        <h3 class="font-semibold mb-2" style="color:var(--text)">Submit a new complaint</h3>
        <form id="complaintForm" class="space-y-3">
          <div class="grid md:grid-cols-2 gap-3">
            <select id="cCategory" required class="px-3 py-2 border rounded-lg" style="background:var(--surface); border-color:var(--border); color:var(--text)">
              <option value="hostel">🏠 Hostel</option>
              <option value="mess">🍽️ Mess</option>
              <option value="maintenance">🔧 Maintenance</option>
              <option value="facility">🏢 Facility</option>
              <option value="other">Other</option>
            </select>
            <input id="cTitle" type="text" required placeholder="Brief title" class="px-3 py-2 border rounded-lg" style="background:var(--surface); border-color:var(--border); color:var(--text)" />
          </div>
          <textarea id="cText" rows="3" required placeholder="Describe the issue in detail…" class="w-full px-3 py-2 border rounded-lg" style="background:var(--surface); border-color:var(--border); color:var(--text)"></textarea>
          <div class="flex items-center justify-between">
            <label class="text-sm cursor-pointer px-3 py-1.5 border rounded-lg" style="border-color:var(--border); color:var(--text)">
              📎 Attach image
              <input id="cImage" type="file" accept="image/*" class="hidden" />
            </label>
            <button type="submit" class="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold">Submit complaint</button>
          </div>
        </form>
      </div>

      <h3 class="font-semibold mb-2" style="color:var(--text)">My complaints (${mine.length})</h3>
      <div class="space-y-3">
        ${mine.length === 0 ? '<p class="text-sm" style="color:var(--text-muted)">No complaints yet</p>' : ''}
        ${mine.map(c => `
          <div class="card p-4">
            <div class="flex items-start justify-between gap-2 mb-2">
              <div>
                <div class="font-semibold capitalize" style="color:var(--text)">${escapeHtml(c.category)}</div>
                <div class="text-xs" style="color:var(--text-muted)">${timeAgo(c.createdAt)}</div>
              </div>
              <span class="status-pill status-${c.status === 'progress' ? 'progress' : c.status}">${c.status === 'progress' ? 'In Progress' : c.status.charAt(0).toUpperCase() + c.status.slice(1)}</span>
            </div>
            <div class="text-sm" style="color:var(--text)">${escapeHtml(c.text)}</div>
            ${c.image ? `<img src="${c.image}" class="mt-2 rounded-lg max-h-48" />` : ''}
            ${c.updates && c.updates.length ? `
              <div class="mt-3 pt-3 border-t" style="border-color:var(--border)">
                <div class="text-xs font-semibold mb-1" style="color:var(--text-muted)">UPDATES</div>
                ${c.updates.map(u => `
                  <div class="text-sm" style="color:var(--text)">${escapeHtml(u.text)}</div>
                  <div class="text-xs" style="color:var(--text-muted)">${timeAgo(u.ts)}</div>
                `).join('')}
              </div>
            ` : ''}
          </div>
        `).join('')}
      </div>
    `;
  },

  renderReps() {
    const reps = getReps();
    return `
      <h2 class="text-xl font-bold mb-3" style="color:var(--text)">🧑‍💼 Hostel Representatives</h2>
      <p class="text-sm mb-3" style="color:var(--text-muted)">Reach out directly to your hostel reps</p>
      <div class="grid md:grid-cols-2 gap-3">
        ${reps.map(r => `
          <div class="card p-4">
            <div class="flex items-start gap-3">
              ${avatarHtml(r.name, 48)}
              <div class="flex-1">
                <div class="font-semibold" style="color:var(--text)">${escapeHtml(r.name)}</div>
                <div class="text-sm" style="color:var(--text-muted)">${escapeHtml(r.role)} · ${escapeHtml(r.block)}</div>
                <div class="text-sm mt-2">📞 <a href="tel:${r.phone}" class="text-indigo-600">${escapeHtml(r.phone)}</a></div>
                <div class="text-sm">📧 <a href="mailto:${r.email}" class="text-indigo-600 break-all">${escapeHtml(r.email)}</a></div>
                <button class="mt-2 w-full px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-sm font-semibold" data-rep-id="${r.id}" data-rep-name="${escapeHtml(r.name)}">💬 Send message</button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  },

  bindComplaintForm() {
    const form = document.getElementById('complaintForm');
    if (!form) return;
    form.addEventListener('submit', e => {
      e.preventDefault();
      const u = Auth.currentUser();
      const text = document.getElementById('cText').value.trim();
      const title = document.getElementById('cTitle').value.trim();
      const category = document.getElementById('cCategory').value;
      const file = document.getElementById('cImage').files[0];

      const submit = (imgData) => {
        const complaints = getComplaints();
        complaints.unshift({
          id: 'co' + DB.uid(),
          userId: u.id,
          category: `${category} — ${title}`,
          text,
          image: imgData,
          status: 'submitted',
          updates: [],
          createdAt: Date.now()
        });
        setComplaints(complaints);
        // Notify admin
        getUsers().filter(x => x.role === 'admin').forEach(a => {
          addNotif(a.id, `New ${category} complaint from ${u.name}: ${title}`, 'admin.html');
        });
        toast('Complaint submitted!', 'success');
        this.setTab('complaints');
      };

      if (!text || !title) { toast('Please fill in all fields', 'error'); return; }

      if (file) {
        if (file.size > 500 * 1024) { toast('Image must be under 500KB', 'error'); return; }
        const reader = new FileReader();
        reader.onload = e => submit(e.target.result);
        reader.readAsDataURL(file);
      } else {
        submit(null);
      }
    });
  },

  bindRepMessaging() {
    document.querySelectorAll('[data-rep-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const repId = btn.dataset.repId;
        const repName = btn.dataset.repName;
        const u = Auth.currentUser();
        const messages = getMessages(repId);
        const existing = messages.filter(m => m.fromUserId === u.id || m.toUserId === u.id);

        const html = `
          <h3 class="text-lg font-bold mb-3" style="color:var(--text)">💬 Message ${escapeHtml(repName)}</h3>
          <div id="chatBox" class="border rounded-lg p-3 mb-3 h-64 overflow-y-auto" style="border-color:var(--border); background:var(--bg)">
            ${existing.length === 0 ? '<p class="text-center text-sm" style="color:var(--text-muted)">No messages yet. Send the first one!</p>' : ''}
            ${existing.map(m => {
              const mine = m.fromUserId === u.id;
              return `<div class="mb-2 flex ${mine ? 'justify-end' : 'justify-start'}">
                <div class="max-w-[75%] px-3 py-2 rounded-lg text-sm ${mine ? 'bg-indigo-600 text-white' : ''}" style="${mine ? '' : 'background:var(--surface); border:1px solid var(--border); color:var(--text)'}">
                  ${escapeHtml(m.text)}
                  <div class="text-xs mt-1 ${mine ? 'text-indigo-100' : ''}" style="${mine ? '' : 'color:var(--text-muted)'}">${timeAgo(m.ts)}</div>
                </div>
              </div>`;
            }).join('')}
          </div>
          <div class="flex gap-2">
            <input id="msgInput" type="text" placeholder="Type your message…" class="flex-1 px-3 py-2 border rounded-lg" style="background:var(--surface); border-color:var(--border); color:var(--text)" />
            <button id="msgSend" class="px-4 py-2 bg-indigo-600 text-white rounded-lg font-semibold">Send</button>
          </div>
        `;
        openModal(html);

        document.getElementById('msgSend').addEventListener('click', () => {
          const input = document.getElementById('msgInput');
          const text = input.value.trim();
          if (!text) return;
          const m = getMessages(repId);
          m.push({ id: 'm' + DB.uid(), fromUserId: u.id, toUserId: repId, text, ts: Date.now() });
          setMessages(repId, m);
          input.value = '';
          addNotif(repId, `New message from ${u.name}`, '#');
          toast('Message sent!', 'success');
          // Refresh chat
          const updated = getMessages(repId).filter(x => x.fromUserId === u.id || x.toUserId === u.id);
          const box = document.getElementById('chatBox');
          if (box) {
            box.innerHTML = updated.map(mm => {
              const mine = mm.fromUserId === u.id;
              return `<div class="mb-2 flex ${mine ? 'justify-end' : 'justify-start'}">
                <div class="max-w-[75%] px-3 py-2 rounded-lg text-sm ${mine ? 'bg-indigo-600 text-white' : ''}" style="${mine ? '' : 'background:var(--surface); border:1px solid var(--border); color:var(--text)'}">
                  ${escapeHtml(mm.text)}
                  <div class="text-xs mt-1 ${mine ? 'text-indigo-100' : ''}" style="${mine ? '' : 'color:var(--text-muted)'}">${timeAgo(mm.ts)}</div>
                </div>
              </div>`;
            }).join('');
            box.scrollTop = box.scrollHeight;
          }
        });
      });
    });
  }
};
