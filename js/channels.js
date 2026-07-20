// Channels feed — sidebar + posts

const Channels = {
  // Filter visible channels based on current user
  visibleChannels() {
    const u = Auth.currentUser();
    if (!u) return [];
    const all = getChannels();
    return all.filter(c => {
      // Hostel-only
      if (c.hostelerOnly && u.role !== 'hosteler') return false;
      // Gender-only
      if (c.gender && c.gender !== u.gender) return false;
      // Branch-specific
      if (c.branch && c.branch !== u.branch) return false;
      // Hostel-specific (e.g. ladies mess)
      if (c.hostelerGender && c.hostelerGender !== u.gender) return false;
      return true;
    });
  },

  grouped() {
    const visible = this.visibleChannels();
    return {
      general:  visible.filter(c => c.category === 'general'),
      branch:   visible.filter(c => c.category === 'branch'),
      academic: visible.filter(c => c.category === 'academic'),
      clubs:    visible.filter(c => c.category === 'clubs'),
      sports:   visible.filter(c => c.category === 'sports'),
      gender:   visible.filter(c => c.category === 'gender'),
      hostel:   visible.filter(c => c.category === 'hostel')
    };
  },

  getById(id) { return getChannels().find(c => c.id === id); },

  // Posts for a channel
  postsIn(channelId) {
    return getPosts()
      .filter(p => p.channelId === channelId)
      .sort((a, b) => b.createdAt - a.createdAt);
  },

  // Render sidebar
  renderSidebar(activeChannelId) {
    const u = Auth.currentUser();
    const groups = this.grouped();
    const labels = {
      general:  '📢 General',
      branch:   '🎓 Branch',
      academic: '📚 Academic',
      clubs:    '🎭 Clubs',
      sports:   '🏀 Sports',
      gender:   '🚻 Gender',
      hostel:   '🏠 Hostel'
    };

    let html = '';
    for (const [key, list] of Object.entries(groups)) {
      if (list.length === 0) continue;
      html += `<div class="mb-4">
        <div class="px-3 mb-1 text-xs font-bold uppercase tracking-wide" style="color:var(--text-muted)">${labels[key]}</div>`;
      list.forEach(c => {
        const active = c.id === activeChannelId ? 'active' : '';
        html += `<a class="channel-link ${active}" href="home.html?channel=${c.id}">
          <span>${c.icon || '#'}</span>
          <span class="truncate">${escapeHtml(c.name)}</span>
        </a>`;
      });
      html += `</div>`;
    }
    return html;
  },

  // Render a single post
  renderPost(p, currentUser) {
    const author = getUsers().find(u => u.id === p.authorId);
    const authorName = author ? author.name : 'Unknown';
    const authorInitial = authorName.charAt(0).toUpperCase();
    const isUpvoted = p.upvotedBy && p.upvotedBy.includes(currentUser.id);
    const isDownvoted = p.downvotedBy && p.downvotedBy.includes(currentUser.id);

    let img = '';
    if (p.image) {
      img = `<img src="${p.image}" class="mt-3 rounded-lg max-h-96 w-full object-cover" />`;
    }

    let commentsHtml = '';
    if (p.comments && p.comments.length) {
      commentsHtml = `<div class="mt-3 space-y-2">` + p.comments.map(c => {
        const ca = getUsers().find(u => u.id === c.authorId);
        return `<div class="flex gap-2 text-sm">
          ${avatarHtml(ca ? ca.name : '?', 28)}
          <div>
            <span class="font-semibold">${escapeHtml(ca ? ca.name : 'User')}</span>
            <span class="ml-2" style="color:var(--text-muted)">${timeAgo(c.createdAt)}</span>
            <div>${escapeHtml(c.text)}</div>
          </div>
        </div>`;
      }).join('') + `</div>`;
    }

    return `
      <article class="post-card" data-post-id="${p.id}">
        <div class="flex items-start gap-3">
          ${avatarHtml(authorName, 40)}
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="font-semibold">${escapeHtml(authorName)}</span>
              <span class="text-xs" style="color:var(--text-muted)">${author ? escapeHtml(author.email) : ''}</span>
              <span class="text-xs" style="color:var(--text-muted)">· ${timeAgo(p.createdAt)}</span>
            </div>
            <div class="mt-1 whitespace-pre-wrap">${escapeHtml(p.text)}</div>
            ${img}
            <div class="mt-3 flex items-center gap-2 flex-wrap">
              <button class="vote-btn ${isUpvoted ? 'upvoted' : ''}" data-action="up" data-post-id="${p.id}">▲ <span>${p.upvotes}</span></button>
              <button class="vote-btn ${isDownvoted ? 'downvoted' : ''}" data-action="down" data-post-id="${p.id}">▼ <span>${p.downvotes}</span></button>
              <button class="vote-btn" data-action="comment" data-post-id="${p.id}">💬 Reply</button>
              <button class="vote-btn" data-action="share" data-post-id="${p.id}">🔗 Share</button>
              <button class="vote-btn" data-action="report" data-post-id="${p.id}">🚩 Report</button>
            </div>
            ${commentsHtml}
            <div class="comment-form mt-3 hidden" data-post-id="${p.id}">
              <div class="flex gap-2">
                ${avatarHtml(currentUser.name, 32)}
                <input type="text" placeholder="Write a reply…" class="flex-1 px-3 py-2 border rounded-lg text-sm" style="background:var(--surface); border-color:var(--border); color:var(--text)" />
                <button class="px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-sm font-medium" data-action="submit-comment" data-post-id="${p.id}">Reply</button>
              </div>
            </div>
          </div>
        </div>
      </article>
    `;
  },

  // Create a post
  create({ channelId, text, image }) {
    const u = Auth.currentUser();
    if (!u) return;
    const posts = getPosts();
    posts.unshift({
      id: 'p' + DB.uid(),
      channelId, authorId: u.id, text, image: image || null,
      upvotes: 0, downvotes: 0,
      upvotedBy: [], downvotedBy: [],
      comments: [],
      createdAt: Date.now()
    });
    setPosts(posts);
  },

  vote(postId, dir) {
    const u = Auth.currentUser();
    const posts = getPosts();
    const p = posts.find(x => x.id === postId);
    if (!p) return;
    p.upvotedBy = p.upvotedBy || [];
    p.downvotedBy = p.downvotedBy || [];

    if (dir === 'up') {
      if (p.upvotedBy.includes(u.id)) {
        p.upvotedBy = p.upvotedBy.filter(x => x !== u.id);
        p.upvotes = Math.max(0, p.upvotes - 1);
      } else {
        p.upvotedBy.push(u.id);
        p.upvotes += 1;
        if (p.downvotedBy.includes(u.id)) {
          p.downvotedBy = p.downvotedBy.filter(x => x !== u.id);
          p.downvotes = Math.max(0, p.downvotes - 1);
        }
      }
    } else if (dir === 'down') {
      if (p.downvotedBy.includes(u.id)) {
        p.downvotedBy = p.downvotedBy.filter(x => x !== u.id);
        p.downvotes = Math.max(0, p.downvotes - 1);
      } else {
        p.downvotedBy.push(u.id);
        p.downvotes += 1;
        if (p.upvotedBy.includes(u.id)) {
          p.upvotedBy = p.upvotedBy.filter(x => x !== u.id);
          p.upvotes = Math.max(0, p.upvotes - 1);
        }
      }
    }
    setPosts(posts);
  },

  addComment(postId, text) {
    const u = Auth.currentUser();
    const posts = getPosts();
    const p = posts.find(x => x.id === postId);
    if (!p || !text.trim()) return;
    p.comments = p.comments || [];
    p.comments.push({
      id: 'cm' + DB.uid(),
      authorId: u.id,
      text: text.trim(),
      createdAt: Date.now()
    });
    setPosts(posts);
  }
};
