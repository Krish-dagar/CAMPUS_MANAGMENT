// Test harness — all app code inlined for shared scope
const _store = {};
global.localStorage = {
  getItem: k => _store[k] === undefined ? null : _store[k],
  setItem: (k, v) => { _store[k] = String(v); },
  removeItem: k => { delete _store[k]; }
};
global.window = { location: { href: '' } };
global.document = { documentElement: { classList: { add:()=>{}, remove:()=>{}, toggle:()=>{}, contains:()=>false } } };

const fs = require('fs');

// Wrap each file's content in an IIFE that exposes to global
function loadExpose(path, names) {
  const code = fs.readFileSync(path, 'utf8');
  // Append "global.X = X;" for each named export
  const expose = names.map(n => `global.${n} = typeof ${n} !== 'undefined' ? ${n} : global.${n};`).join('\n');
  eval(code + '\n' + expose);
}

// Load scripts — order matters
loadExpose('js/storage.js', ['DB','getUsers','setUsers','getCurrentUser','setCurrentUser','getChannels','setChannels','getPosts','setPosts','getEvents','setEvents','getBuildings','setBuildings','getHostelInfo','setHostelInfo','getMessMenu','setMessMenu','getComplaints','setComplaints','getReps','setReps','getDirectory','setDirectory','getNotifs','setNotifs','getMessages','setMessages','getTheme','setTheme','addNotif','toast','timeAgo','isoDate']);
loadExpose('js/data.js', []);
loadExpose('js/auth.js', ['Auth']);
loadExpose('js/channels.js', ['Channels']);

let pass = 0, fail = 0;
function check(label, cond) {
  if (cond) { console.log('✓', label); pass++; }
  else      { console.log('✗', label); fail++; }
}

console.log('\n--- Seed data ---');
check('Users seeded (4)', getUsers().length === 4);
check('Channels seeded (30)', getChannels().length === 30);
check('Posts seeded (6)', getPosts().length === 6);
check('Events seeded (6)', getEvents().length === 6);
check('Buildings seeded (22)', getBuildings().length === 22);
check('Mess menu (21)', getMessMenu().length === 21);
check('Complaints (2)', getComplaints().length === 2);
check('Reps (4)', getReps().length === 4);
check('Directory (15)', getDirectory().length === 15);
check('Hostel study rooms (6)', getHostelInfo().studyRooms.length === 6);
check('Hostel vending (7)', getHostelInfo().vending.length === 7);
check('Hostel wardens (6)', getHostelInfo().wardens.length === 6);
check('Hostel emergency (6)', getHostelInfo().emergency.length === 6);

console.log('\n--- Login as Priya (hosteler female) ---');
const r = Auth.login('priya.patel2024@vitstudent.ac.in', 'password');
check('Login success', r.ok);
const visible = Channels.visibleChannels();
check('Boys-only hidden for female', !visible.some(c => c.name === 'Boys Only'));
check('Girls-only visible for female', visible.some(c => c.name === 'Girls Only'));
check('A-Mess visible (hosteler)', visible.some(c => c.name === 'A-Mess Discussion'));
check('Ladies Mess visible (hosteler female)', visible.some(c => c.name === 'Ladies Mess'));
check('ECE branch visible (her branch)', visible.some(c => c.name === 'ECE Branch'));
check('CSE branch hidden', !visible.some(c => c.name === 'CSE Branch'));

console.log('\n--- Login as Rahul (day scholar male) ---');
Auth.login('rahul.sharma2024@vitstudent.ac.in', 'password');
const v2 = Channels.visibleChannels();
check('A-Mess hidden for day scholar', !v2.some(c => c.name === 'A-Mess Discussion'));
check('Boys-only visible for male', v2.some(c => c.name === 'Boys Only'));
check('Girls-only hidden for male', !v2.some(c => c.name === 'Girls Only'));
check('CSE branch visible (his branch)', v2.some(c => c.name === 'CSE Branch'));
check('ECE branch hidden', !v2.some(c => c.name === 'ECE Branch'));

console.log('\n--- Register validation ---');
const r3 = Auth.register({ name: 'Test', email: 'test.user2024@vitstudent.ac.in', password: 'pwd1234', role: 'hosteler', gender: 'male', branch: 'CSE', year: '1', hostel: 'MH-A' });
check('Register new user', r3.ok);
check('User count is now 5', getUsers().length === 5);

const r4 = Auth.register({ name: 'X', email: 'bad@gmail.com', password: 'pwd' });
check('Reject non-VIT email', !r4.ok);

console.log('\n--- Posts & voting ---');
const before = getPosts().length;
Channels.create({ channelId: 'c1', text: 'Test post' });
check('Post created', getPosts().length === before + 1);
const newPost = getPosts()[0];
Channels.vote(newPost.id, 'up');
Channels.vote(newPost.id, 'up');
const updated = getPosts().find(p => p.id === newPost.id);
check('Toggle upvote works', updated.upvotes === 0 && updated.upvotedBy.length === 0);
Channels.vote(newPost.id, 'up');
const u2 = getPosts().find(p => p.id === newPost.id);
check('Upvote increments', u2.upvotes === 1 && u2.upvotedBy.length === 1);
Channels.vote(newPost.id, 'down');
const u3 = getPosts().find(p => p.id === newPost.id);
check('Switching to downvote removes upvote, adds downvote', u3.upvotes === 0 && u3.downvotes === 1);

Channels.addComment(newPost.id, 'Nice post!');
const withComm = getPosts().find(p => p.id === newPost.id);
check('Comment added', withComm.comments.length === 1);

console.log('\n--- Events ---');
const today = new Date().toISOString().slice(0,10);
const future = getEvents().filter(e => e.date >= today);
check('All events are in the future', future.length === getEvents().length);

console.log('\n--- Buildings/Map ---');
const academic = getBuildings().filter(b => b.type === 'academic');
const hostels = getBuildings().filter(b => b.type === 'hostel');
check('Academic buildings (9+)', academic.length >= 9);
check('Hostel buildings present (6+)', hostels.length >= 6);
check('Mess buildings on map', getBuildings().some(b => b.name === 'A-Mess' || b.name === 'Ladies Mess'));
check('All buildings have polygon', getBuildings().every(b => b.polygon && b.polygon.length > 0));
check('All buildings have info', getBuildings().every(b => b.info && b.info.departments !== undefined));

console.log('\n--- Auth guards ---');
check('isLoggedIn true after login', Auth.isLoggedIn());
check('isHosteler false for day scholar', !Auth.isHosteler());
Auth.login('priya.patel2024@vitstudent.ac.in', 'password');
check('isHosteler true for hosteler', Auth.isHosteler());
Auth.login('admin.vit2024@vitstudent.ac.in', 'password');
check('isAdmin true for admin', Auth.isAdmin());

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail === 0 ? 0 : 1);
