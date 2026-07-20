// Auth helpers — login, register, session, role-based guards

const VIT_EMAIL_RE = /^[a-zA-Z0-9._%+-]+@vitstudent\.ac\.in$/;

const Auth = {
  currentUser() { return getCurrentUser(); },

  isLoggedIn() { return !!getCurrentUser(); },

  isHosteler() {
    const u = this.currentUser();
    return u && u.role === 'hosteler';
  },

  isAdmin() {
    const u = this.currentUser();
    return u && (u.role === 'admin' || u.role === 'rep');
  },

  register({ name, email, password, role, gender, branch, year, hostel }) {
    email = (email || '').trim().toLowerCase();
    name  = (name  || '').trim();

    if (!name) return { ok: false, error: 'Name is required' };
    if (!VIT_EMAIL_RE.test(email)) return { ok: false, error: 'Use a valid @vitstudent.ac.in email' };
    if (!password || password.length < 4) return { ok: false, error: 'Password must be at least 4 characters' };
    if (!['dayscholar','hosteler'].includes(role)) return { ok: false, error: 'Pick a role' };
    if (!['male','female','other'].includes(gender)) return { ok: false, error: 'Pick a gender' };

    const users = getUsers();
    if (users.find(u => u.email === email)) {
      return { ok: false, error: 'An account with this email already exists' };
    }
    const user = {
      id: 'u' + DB.uid(),
      name, email, password, role, gender,
      branch: branch || '',
      year: year || '1',
      hostel: role === 'hosteler' ? (hostel || 'MH-A') : null
    };
    users.push(user);
    setUsers(users);
    setCurrentUser(user);
    addNotif(user.id, 'Welcome to VIT Community! 👋', 'home.html');
    return { ok: true, user };
  },

  login(email, password) {
    email = (email || '').trim().toLowerCase();
    const user = getUsers().find(u => u.email === email);
    if (!user) return { ok: false, error: 'No account with that email' };
    if (user.password !== password) return { ok: false, error: 'Wrong password' };
    setCurrentUser(user);
    return { ok: true, user };
  },

  logout() {
    const u = this.currentUser();
    setCurrentUser(null);
    // Don't clear DB — just session
    window.location.href = 'index.html';
  },

  // Update user (in users list + currentUser session)
  update(updates) {
    const u = this.currentUser();
    if (!u) return;
    const users = getUsers();
    const idx = users.findIndex(x => x.id === u.id);
    if (idx < 0) return;
    Object.assign(users[idx], updates);
    setUsers(users);
    setCurrentUser(users[idx]);
  },

  // Page guards
  requireLogin() {
    if (!this.isLoggedIn()) {
      window.location.href = 'index.html';
      return false;
    }
    return true;
  },

  requireHosteler() {
    if (!this.requireLogin()) return false;
    if (!this.isHosteler()) {
      toast('Hostel access is restricted to hostelers only.', 'error');
      setTimeout(() => window.location.href = 'home.html', 800);
      return false;
    }
    return true;
  },

  requireAdmin() {
    if (!this.requireLogin()) return false;
    if (!this.isAdmin()) {
      toast('Admin access only.', 'error');
      setTimeout(() => window.location.href = 'home.html', 800);
      return false;
    }
    return true;
  }
};
