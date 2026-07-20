// localStorage CRUD wrapper
const DB = {
  get(key, fallback = null) {
    try {
      const v = localStorage.getItem(key);
      return v === null ? fallback : JSON.parse(v);
    } catch { return fallback; }
  },
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },
  remove(key) { localStorage.removeItem(key); },
  uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
};

// Convenience getters
const getUsers       = () => DB.get('users', []);
const setUsers       = (v) => DB.set('users', v);
const getCurrentUser = () => DB.get('currentUser', null);
const setCurrentUser = (v) => DB.set('currentUser', v);
const getChannels    = () => DB.get('channels', []);
const setChannels    = (v) => DB.set('channels', v);
const getPosts       = () => DB.get('posts', []);
const setPosts       = (v) => DB.set('posts', v);
const getEvents      = () => DB.get('events', []);
const setEvents      = (v) => DB.set('events', v);
const getBuildings   = () => DB.get('buildings', []);
const setBuildings   = (v) => DB.set('buildings', v);
const getHostelInfo  = () => DB.get('hostelInfo', null);
const setHostelInfo  = (v) => DB.set('hostelInfo', v);
const getMessMenu    = () => DB.get('messMenu', []);
const setMessMenu    = (v) => DB.set('messMenu', v);
const getComplaints  = () => DB.get('complaints', []);
const setComplaints  = (v) => DB.set('complaints', v);
const getReps        = () => DB.get('reps', []);
const setReps        = (v) => DB.set('reps', v);
const getDirectory   = () => DB.get('directory', []);
const setDirectory   = (v) => DB.set('directory', v);
const getNotifs      = (userId) => DB.get(`notifs_${userId}`, []);
const setNotifs      = (userId, v) => DB.set(`notifs_${userId}`, v);
const getMessages    = (userId) => DB.get(`messages_${userId}`, []);
const setMessages    = (userId, v) => DB.set(`messages_${userId}`, v);
const getTheme       = () => DB.get('theme', 'light');
const setTheme       = (v) => DB.set('theme', v);

// Add a notification to a user
function addNotif(userId, text, link = '#') {
  const n = getNotifs(userId);
  n.unshift({ id: DB.uid(), text, link, read: false, createdAt: Date.now() });
  setNotifs(userId, n.slice(0, 50)); // keep latest 50
}

// Toast
function toast(message, type = 'info') {
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.textContent = message;
  document.body.appendChild(t);
  setTimeout(() => {
    t.style.opacity = '0';
    t.style.transition = 'opacity 0.3s';
    setTimeout(() => t.remove(), 300);
  }, 2500);
}

// Format relative time
function timeAgo(ts) {
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60) return 'just now';
  if (s < 3600) return `${Math.floor(s/60)}m ago`;
  if (s < 86400) return `${Math.floor(s/3600)}h ago`;
  if (s < 604800) return `${Math.floor(s/86400)}d ago`;
  return new Date(ts).toLocaleDateString();
}

// Format date for input[type=date]
function isoDate(d) {
  const dt = d instanceof Date ? d : new Date(d);
  return dt.toISOString().slice(0, 10);
}
