// Seed data for VIT Chennai campus
// Initializes localStorage on first load with realistic data.

function initSeed() {
  if (DB.get('seeded')) return;

  // ---- USERS (demo accounts) ----
  const users = [
    {
      id: 'u1',
      name: 'Rahul Sharma',
      email: 'rahul.sharma2024@vitstudent.ac.in',
      password: 'password',
      role: 'dayscholar',  // 'dayscholar' | 'hosteler' | 'rep' | 'admin'
      gender: 'male',      // 'male' | 'female' | 'other'
      branch: 'CSE',
      year: '2',
      hostel: null,
      avatar: null
    },
    {
      id: 'u2',
      name: 'Priya Patel',
      email: 'priya.patel2024@vitstudent.ac.in',
      password: 'password',
      role: 'hosteler',
      gender: 'female',
      branch: 'ECE',
      year: '3',
      hostel: 'LH-2',
      avatar: null
    },
    {
      id: 'u3',
      name: 'Admin VIT',
      email: 'admin.vit2024@vitstudent.ac.in',
      password: 'password',
      role: 'admin',
      gender: 'male',
      branch: 'Admin',
      year: 'Staff',
      hostel: null,
      avatar: null
    },
    {
      id: 'u4',
      name: 'Arjun Kumar',
      email: 'arjun.kumar2024@vitstudent.ac.in',
      password: 'password',
      role: 'hosteler',
      gender: 'male',
      branch: 'Mech',
      year: '2',
      hostel: 'MH-A',
      avatar: null
    }
  ];
  setUsers(users);

  // ---- CHANNELS ----
  const channels = [
    // General
    { id: 'c1',  name: 'Campus Announcements', category: 'general', icon: '📢', description: 'Official campus news and updates' },
    { id: 'c2',  name: 'Lost & Found',         category: 'general', icon: '🔍', description: 'Lost something? Found something?' },
    { id: 'c3',  name: 'Events & Hangouts',    category: 'general', icon: '🎉', description: 'Plan meetups and discover events' },
    { id: 'c4',  name: 'Buy & Sell',           category: 'general', icon: '🛒', description: 'Textbooks, cycles, gadgets' },

    // Branch groups
    { id: 'c5',  name: 'CSE Branch',           category: 'branch',  branch: 'CSE',   icon: '💻', description: 'Computer Science discussions' },
    { id: 'c6',  name: 'ECE Branch',           category: 'branch',  branch: 'ECE',   icon: '📡', description: 'Electronics & Communication' },
    { id: 'c7',  name: 'Mechanical',           category: 'branch',  branch: 'Mech',  icon: '⚙️', description: 'Mechanical Engineering' },
    { id: 'c8',  name: 'EEE',                  category: 'branch',  branch: 'EEE',   icon: '⚡', description: 'Electrical & Electronics' },
    { id: 'c9',  name: 'Civil',                category: 'branch',  branch: 'Civil', icon: '🏗️', description: 'Civil Engineering' },
    { id: 'c10', name: 'BioTech',              category: 'branch',  branch: 'Bio',   icon: '🧬', description: 'Biotechnology' },

    // Academic
    { id: 'c11', name: 'Study Group — DSA',          category: 'academic', icon: '📚', description: 'Data Structures & Algorithms' },
    { id: 'c12', name: 'Study Group — DBMS',         category: 'academic', icon: '🗄️', description: 'Database Management Systems' },
    { id: 'c13', name: 'Exam Prep',                  category: 'academic', icon: '📝', description: 'CATs, FATs, semester prep' },
    { id: 'c14', name: 'Question Papers',            category: 'academic', icon: '📄', description: 'Previous year question papers' },
    { id: 'c15', name: 'Projects & Collaboration',   category: 'academic', icon: '🤝', description: 'Find teammates for projects' },
    { id: 'c16', name: 'Teacher Reviews',            category: 'academic', icon: '👨‍🏫', description: 'Honest, moderated teacher reviews' },

    // Clubs & Sports
    { id: 'c17', name: 'Cultural Clubs',        category: 'clubs', icon: '🎭', description: 'Dance, music, drama, art' },
    { id: 'c18', name: 'Technical Clubs',       category: 'clubs', icon: '🤖', description: 'IEEE, ACM, coding clubs' },
    { id: 'c19', name: 'Social Service',        category: 'clubs', icon: '🤲', description: 'Rotaract, NSS, volunteering' },
    { id: 'c20', name: 'Sports — Cricket',      category: 'sports', icon: '🏏', description: 'Cricket team & matches' },
    { id: 'c21', name: 'Sports — Football',     category: 'sports', icon: '⚽', description: 'Football team & matches' },
    { id: 'c22', name: 'Sports — Basketball',   category: 'sports', icon: '🏀', description: 'Basketball team & matches' },
    { id: 'c23', name: 'Practice Timings',      category: 'sports', icon: '⏰', description: 'Coordinate practice slots' },

    // Gender
    { id: 'c24', name: 'Girls Only',            category: 'gender',  gender: 'female', icon: '👩', description: 'Girls-only safe space' },
    { id: 'c25', name: 'Boys Only',             category: 'gender',  gender: 'male',   icon: '👨', description: 'Boys-only discussions' },

    // Hostel
    { id: 'c26', name: 'A-Mess Discussion',     category: 'hostel', hostelerOnly: true, icon: '🍽️', description: 'A-Mess food and timings' },
    { id: 'c27', name: 'B-Mess Discussion',     category: 'hostel', hostelerOnly: true, icon: '🍽️', description: 'B-Mess food and timings' },
    { id: 'c28', name: 'Ladies Mess',           category: 'hostel', hostelerOnly: true, hostelerGender: 'female', icon: '🍽️', description: 'Ladies mess chat' },
    { id: 'c29', name: 'Hostel General',        category: 'hostel', hostelerOnly: true, icon: '🏠', description: 'All hostel-related discussions' },
    { id: 'c30', name: 'Gym Buddies',           category: 'hostel', hostelerOnly: true, icon: '💪', description: 'Find workout partners' }
  ];
  setChannels(channels);

  // ---- POSTS (seed conversations) ----
  const now = Date.now();
  const posts = [
    {
      id: 'p1', channelId: 'c1', authorId: 'u3',
      text: '📣 Semester registrations are now open on VTOP. Deadline: 25th of this month. Late registrations will attract a fine.',
      image: null, upvotes: 24, downvotes: 0,
      upvotedBy: [], downvotedBy: [],
      comments: [
        { id: 'cm1', authorId: 'u1', text: 'Thanks for the heads up!', createdAt: now - 1000 * 60 * 60 }
      ],
      createdAt: now - 1000 * 60 * 60 * 2
    },
    {
      id: 'p2', channelId: 'c2', authorId: 'u1',
      text: 'Lost my black Casio watch near the AB1 canteen yesterday evening. If anyone found it, please DM me! Reward guaranteed 🎁',
      image: null, upvotes: 12, downvotes: 0,
      upvotedBy: [], downvotedBy: [],
      comments: [],
      createdAt: now - 1000 * 60 * 60 * 5
    },
    {
      id: 'p3', channelId: 'c5', authorId: 'u1',
      text: 'Anyone interested in a hackathon team for Smart India Hackathon 2026? We need 2 more members — preferably with web dev or ML skills. DM me!',
      image: null, upvotes: 8, downvotes: 0,
      upvotedBy: [], downvotedBy: [],
      comments: [
        { id: 'cm2', authorId: 'u4', text: 'I can do ML, count me in!', createdAt: now - 1000 * 60 * 30 }
      ],
      createdAt: now - 1000 * 60 * 60 * 8
    },
    {
      id: 'p4', channelId: 'c14', authorId: 'u2',
      text: 'Sharing CAT-1 papers for Data Structures (CSE2003) — 2023, 2024, 2025 batches. PDF link in comments.',
      image: null, upvotes: 35, downvotes: 0,
      upvotedBy: [], downvotedBy: [],
      comments: [],
      createdAt: now - 1000 * 60 * 60 * 10
    },
    {
      id: 'p5', channelId: 'c20', authorId: 'u4',
      text: '🏏 Inter-department cricket tournament trials this Saturday at 6 AM on the main ground. Be there!',
      image: null, upvotes: 18, downvotes: 0,
      upvotedBy: [], downvotedBy: [],
      comments: [],
      createdAt: now - 1000 * 60 * 60 * 12
    },
    {
      id: 'p6', channelId: 'c24', authorId: 'u2',
      text: 'Hey girls! Self-defense workshop this Saturday at 4 PM in the auditorium. Free entry — sign up at the sports office. Stay safe! 💪',
      image: null, upvotes: 22, downvotes: 0,
      upvotedBy: [], downvotedBy: [],
      comments: [],
      createdAt: now - 1000 * 60 * 60 * 14
    }
  ];
  setPosts(posts);

  // ---- EVENTS (OD eligible) ----
  const today = new Date();
  const ev = (offset, daysFromMonday) => {
    const d = new Date(today);
    d.setDate(d.getDate() + offset);
    return isoDate(d);
  };
  const events = [
    {
      id: 'e1',
      title: 'Hackathon — CodeFest 2026',
      date: ev(2), time: '09:00 - 18:00',
      venue: 'CDMM Building',
      organizer: 'ACM VIT',
      odEligible: true,
      registered: [],
      description: '24-hour hackathon. Form a team of 4. Cash prizes worth ₹50,000.'
    },
    {
      id: 'e2',
      title: 'Workshop — React & Next.js',
      date: ev(2), time: '14:00 - 17:00',
      venue: 'SJT 401',
      organizer: 'DevClub',
      odEligible: true,
      registered: [],
      description: 'Hands-on workshop on building production apps with Next.js.'
    },
    {
      id: 'e3',
      title: 'Cultural Night — Vibes 2026',
      date: ev(5), time: '18:00 - 22:00',
      venue: 'Main Auditorium',
      organizer: 'Cultural Committee',
      odEligible: true,
      registered: [],
      description: 'Dance, music, drama performances from all clubs.'
    },
    {
      id: 'e4',
      title: 'Inter-College Football Tournament',
      date: ev(7), time: '08:00 - 17:00',
      venue: 'Sports Ground',
      organizer: 'Sports Board',
      odEligible: true,
      registered: [],
      description: 'Team trials + matches. Register with the sports office.'
    },
    {
      id: 'e5',
      title: 'AI/ML Guest Lecture',
      date: ev(10), time: '11:00 - 12:30',
      venue: 'AB1 301',
      organizer: 'CSE Department',
      odEligible: false,
      registered: [],
      description: 'Industry expert talk on LLMs in production.'
    },
    {
      id: 'e6',
      title: 'IEEE Tech Talk — Edge Computing',
      date: ev(14), time: '15:00 - 16:30',
      venue: 'SJT 201',
      organizer: 'IEEE VIT',
      odEligible: true,
      registered: [],
      description: 'Guest lecture by Dr. Ramesh on edge computing trends.'
    }
  ];
  setEvents(events);

  // ---- BUILDINGS (VIT Chennai layout) ----
  // Each building: id, name, type, info, polygon (SVG points), labelX, labelY
  const buildings = [
    {
      id: 'b1', name: 'AB1', type: 'academic',
      polygon: '100,100 280,100 280,260 100,260',
      labelX: 190, labelY: 185,
      info: {
        departments: ['CSE', 'IT', 'Data Science'],
        rooms: ['Lecture Halls 101-110', 'Lab 1, Lab 2, Lab 3', 'Faculty Cabins 4th Floor'],
        shops: ['Stationery shop (Ground Floor)', 'Coffee Kiosk'],
        sports: []
      }
    },
    {
      id: 'b2', name: 'AB2', type: 'academic',
      polygon: '320,100 500,100 500,260 320,260',
      labelX: 410, labelY: 185,
      info: {
        departments: ['ECE', 'EEE'],
        rooms: ['Lecture Halls 201-210', 'Electronics Lab', 'Circuits Lab'],
        shops: ['Print-out shop (1st Floor)'],
        sports: []
      }
    },
    {
      id: 'b3', name: 'AB3', type: 'academic',
      polygon: '540,100 720,100 720,260 540,260',
      labelX: 630, labelY: 185,
      info: {
        departments: ['Mechanical', 'Civil', 'Architecture'],
        rooms: ['Workshops', 'CAD Lab', 'Drawing Hall'],
        shops: [],
        sports: []
      }
    },
    {
      id: 'b4', name: 'SJT (SJT Block)', type: 'academic',
      polygon: '100,300 280,300 280,460 100,460',
      labelX: 190, labelY: 385,
      info: {
        departments: ['BioTech', 'Chemical', 'Physics Dept'],
        rooms: ['Research Labs', 'Lecture Halls 301-310'],
        shops: ['Canteen (Ground Floor)', 'ATM (Near entrance)'],
        sports: ['Table Tennis (Common Area)']
      }
    },
    {
      id: 'b5', name: 'SMV', type: 'academic',
      polygon: '320,300 500,300 500,460 320,460',
      labelX: 410, labelY: 385,
      info: {
        departments: ['Mathematics', 'English', 'Humanities'],
        rooms: ['Lecture Halls', 'Seminar Hall', 'Tutor Rooms'],
        shops: ['Stationery', 'Juice Shop'],
        sports: []
      }
    },
    {
      id: 'b6', name: 'CDMM', type: 'academic',
      polygon: '540,300 720,300 720,460 540,460',
      labelX: 630, labelY: 385,
      info: {
        departments: ['Center for Digital Media & Marketing'],
        rooms: ['Smart Classrooms', 'Recording Studio', 'Mac Lab'],
        shops: ['Cafe'],
        sports: []
      }
    },
    {
      id: 'b7', name: 'GDN (G.D. Naidu)', type: 'academic',
      polygon: '100,500 280,500 280,620 100,620',
      labelX: 190, labelY: 565,
      info: {
        departments: ['M.Tech Programs', 'Research Centers'],
        rooms: ['Research Labs', 'Seminar Hall', 'Conference Room'],
        shops: [],
        sports: []
      }
    },
    {
      id: 'b8', name: 'Library', type: 'service',
      polygon: '320,500 500,500 500,620 320,620',
      labelX: 410, labelY: 565,
      info: {
        departments: ['Central Library'],
        rooms: ['Reading Hall', 'E-Library', 'Discussion Rooms', 'Periodicals Section'],
        shops: ['Coffee Vending Machine'],
        sports: []
      }
    },
    {
      id: 'b9', name: 'Admin Block', type: 'service',
      polygon: '540,500 720,500 720,620 540,620',
      labelX: 630, labelY: 565,
      info: {
        departments: ['Administration', 'Examination Cell', 'Accounts'],
        rooms: ['Dean Offices', 'Registrar', 'Placement Office'],
        shops: [],
        sports: []
      }
    },
    {
      id: 'b10', name: 'Food Court', type: 'food',
      polygon: '760,100 940,100 940,300 760,300',
      labelX: 850, labelY: 200,
      info: {
        departments: [],
        rooms: [],
        shops: ['Subway', 'Chinese Corner', 'South Indian', 'Juice Shop', 'Chat Counter', 'Pizza Outlet'],
        sports: []
      }
    },
    {
      id: 'b11', name: 'Sports Complex', type: 'sports',
      polygon: '760,340 940,340 940,560 760,560',
      labelX: 850, labelY: 450,
      info: {
        departments: ['Physical Education'],
        rooms: ['Gym (Boys)', 'Gym (Girls)', 'Indoor Stadium'],
        shops: ['Sports Equipment Shop'],
        sports: ['Basketball Court', 'Badminton Courts', 'Table Tennis', 'Volleyball', 'Squash']
      }
    },
    {
      id: 'b12', name: 'Main Ground', type: 'sports',
      polygon: '760,600 940,600 940,720 760,720',
      labelX: 850, labelY: 660,
      info: {
        departments: [],
        rooms: [],
        shops: [],
        sports: ['Cricket Ground', 'Football Field', 'Athletics Track', 'Tennis Courts']
      }
    },
    // Hostels
    {
      id: 'b13', name: 'MH-A (Mens Hostel A)', type: 'hostel', hostelerOnly: true,
      polygon: '100,660 230,660 230,780 100,780',
      labelX: 165, labelY: 720,
      info: {
        departments: ['Mens Hostel Block A'],
        rooms: ['Reception', 'Common Room', 'Study Room', 'Warden Office'],
        shops: ['Tuckshop'],
        sports: ['Indoor Games', 'TT Room'],
        restricted: 'Full info visible only to hostelers'
      }
    },
    {
      id: 'b14', name: 'MH-B (Mens B)', type: 'hostel', hostelerOnly: true,
      polygon: '250,660 380,660 380,780 250,780',
      labelX: 315, labelY: 720,
      info: {
        departments: ['Mens Hostel Block B'],
        rooms: ['Common Room', 'Reading Room', 'Gym'],
        shops: ['Stationery'],
        sports: ['Gym (24/7 for hostelers)'],
        restricted: 'Full info visible only to hostelers'
      }
    },
    {
      id: 'b15', name: 'MH-C (Mens C)', type: 'hostel', hostelerOnly: true,
      polygon: '400,660 530,660 530,780 400,780',
      labelX: 465, labelY: 720,
      info: {
        departments: ['Mens Hostel Block C'],
        rooms: ['Common Room', 'TV Room', 'Laundry'],
        shops: [],
        sports: [],
        restricted: 'Full info visible only to hostelers'
      }
    },
    {
      id: 'b16', name: 'LH-1 (Ladies Hostel 1)', type: 'hostel', hostelerOnly: true,
      polygon: '100,820 230,820 230,940 100,940',
      labelX: 165, labelY: 880,
      info: {
        departments: ['Ladies Hostel Block 1'],
        rooms: ['Common Room', 'Reading Room', 'Salon'],
        shops: ['Tuck Shop'],
        sports: ['Indoor Games'],
        restricted: 'Full info visible only to hostelers'
      }
    },
    {
      id: 'b17', name: 'LH-2 (Ladies Hostel 2)', type: 'hostel', hostelerOnly: true,
      polygon: '250,820 380,820 380,940 250,940',
      labelX: 315, labelY: 880,
      info: {
        departments: ['Ladies Hostel Block 2'],
        rooms: ['Gym (Girls)', 'Yoga Room', 'Recreation Room'],
        shops: [],
        sports: ['Gym (Girls only)'],
        restricted: 'Full info visible only to hostelers'
      }
    },
    {
      id: 'b18', name: 'LH-3 (Ladies Hostel 3)', type: 'hostel', hostelerOnly: true,
      polygon: '400,820 530,820 530,940 400,940',
      labelX: 465, labelY: 880,
      info: {
        departments: ['Ladies Hostel Block 3'],
        rooms: ['Reading Room', 'TV Room', 'Laundry'],
        shops: [],
        sports: [],
        restricted: 'Full info visible only to hostelers'
      }
    },
    // A-Mess, B-Mess
    {
      id: 'b19', name: 'A-Mess', type: 'food', hostelerOnly: true,
      polygon: '550,660 680,660 680,780 550,780',
      labelX: 615, labelY: 720,
      info: {
        departments: ['A-Mess Dining Hall'],
        rooms: ['Dining Hall', 'Kitchen', 'Store'],
        shops: [],
        sports: [],
        restricted: 'Full info visible only to hostelers'
      }
    },
    {
      id: 'b20', name: 'B-Mess', type: 'food', hostelerOnly: true,
      polygon: '700,660 830,660 830,780 700,780',
      labelX: 765, labelY: 720,
      info: {
        departments: ['B-Mess Dining Hall'],
        rooms: ['Dining Hall', 'Kitchen', 'Store'],
        shops: [],
        sports: [],
        restricted: 'Full info visible only to hostelers'
      }
    },
    {
      id: 'b21', name: 'Ladies Mess', type: 'food', hostelerOnly: true,
      polygon: '550,820 680,820 680,940 550,940',
      labelX: 615, labelY: 880,
      info: {
        departments: ['Ladies Mess Dining Hall'],
        rooms: ['Dining Hall', 'Kitchen'],
        shops: [],
        sports: [],
        restricted: 'Full info visible only to hostelers'
      }
    },
    {
      id: 'b22', name: 'Main Gate', type: 'service',
      polygon: '880,820 980,820 980,900 880,900',
      labelX: 930, labelY: 860,
      info: {
        departments: ['Security Office'],
        rooms: ['Visitor Lounge', 'Information Desk'],
        shops: ['Taxi Stand outside'],
        sports: []
      }
    }
  ];
  setBuildings(buildings);

  // ---- HOSTEL INFO ----
  const hostelInfo = {
    gym: {
      boys: {
        name: 'Boys Gym',
        timings: '5:00 AM - 9:00 AM, 5:00 PM - 10:00 PM',
        rules: [
          'Sports attire mandatory',
          'Wipe equipment after use',
          'No outdoor shoes on the floor',
          'Maximum 90 minutes per slot during peak hours'
        ],
        equipment: ['Treadmills (4)', 'Bench Press', 'Pull-up Bar', 'Free Weights', 'Cable Machine', 'Bicycle', 'Rowing Machine']
      },
      girls: {
        name: 'Girls Gym',
        timings: '6:00 AM - 8:00 AM, 4:00 PM - 9:00 PM',
        rules: [
          'Female hostelers only',
          'Trainer available 6 PM - 8 PM',
          'Carry your ID'
        ],
        equipment: ['Treadmills (3)', 'Cross Trainer', 'Yoga Mats', 'Pilates Equipment', 'Dumbbells', 'Kettlebells']
      }
    },
    studyRooms: [
      { id: 'sr1', block: 'MH-A', number: 2, capacity: 20, location: 'Ground Floor, opposite reception', open: '6 AM - 11 PM' },
      { id: 'sr2', block: 'MH-B', number: 1, capacity: 15, location: '1st Floor', open: '24/7 (with ID)' },
      { id: 'sr3', block: 'MH-C', number: 1, capacity: 25, location: '2nd Floor', open: '6 AM - 12 AM' },
      { id: 'sr4', block: 'LH-1', number: 1, capacity: 18, location: 'Ground Floor', open: '6 AM - 10 PM' },
      { id: 'sr5', block: 'LH-2', number: 2, capacity: 20, location: '1st & 2nd Floor', open: '6 AM - 11 PM' },
      { id: 'sr6', block: 'LH-3', number: 1, capacity: 15, location: 'Ground Floor', open: '24/7 (with ID)' }
    ],
    vending: [
      { id: 'v1', block: 'MH-A', location: 'Ground floor next to tuckshop',  lastRefill: 'Today 9:00 AM', nextRefill: 'Tomorrow 9:00 AM', items: ['Coca-Cola', 'Pepsi', 'Water', 'Juice'] },
      { id: 'v2', block: 'MH-A', location: '2nd floor corridor',             lastRefill: 'Today 6:00 AM',  nextRefill: 'Tomorrow 6:00 AM',  items: ['Chips', 'Biscuits', 'Cold drinks'] },
      { id: 'v3', block: 'MH-B', location: 'Ground floor near reception',     lastRefill: 'Today 10:00 AM', nextRefill: 'Tomorrow 10:00 AM', items: ['Water', 'Juice', 'Energy drinks'] },
      { id: 'v4', block: 'MH-C', location: '1st floor common area',           lastRefill: 'Yesterday 8 PM', nextRefill: 'Today 8 PM',       items: ['Snacks', 'Cold drinks'] },
      { id: 'v5', block: 'LH-1', location: 'Ground floor',                    lastRefill: 'Today 11:00 AM', nextRefill: 'Tomorrow 11:00 AM', items: ['Water', 'Juice', 'Biscuits'] },
      { id: 'v6', block: 'LH-2', location: '1st floor',                       lastRefill: 'Today 7:00 AM',  nextRefill: 'Tomorrow 7:00 AM',  items: ['Sanitary napkins', 'Cold drinks', 'Snacks'] },
      { id: 'v7', block: 'LH-3', location: 'Ground floor',                    lastRefill: 'Today 9:00 AM',  nextRefill: 'Tomorrow 9:00 AM',  items: ['Water', 'Juice', 'Snacks'] }
    ],
    wardens: [
      { id: 'w1', block: 'MH-A', name: 'Dr. Suresh Babu',   phone: '+91 98765 43210', office: 'MH-A Ground Floor', email: 'warden.mha@vit.ac.in' },
      { id: 'w2', block: 'MH-B', name: 'Dr. Ramesh K',      phone: '+91 98765 43211', office: 'MH-B Ground Floor', email: 'warden.mhb@vit.ac.in' },
      { id: 'w3', block: 'MH-C', name: 'Prof. Anita Rao',   phone: '+91 98765 43212', office: 'MH-C Ground Floor', email: 'warden.mhc@vit.ac.in' },
      { id: 'w4', block: 'LH-1', name: 'Dr. Lakshmi Devi',  phone: '+91 98765 43213', office: 'LH-1 Ground Floor', email: 'warden.lh1@vit.ac.in' },
      { id: 'w5', block: 'LH-2', name: 'Dr. Kavitha M',     phone: '+91 98765 43214', office: 'LH-2 Ground Floor', email: 'warden.lh2@vit.ac.in' },
      { id: 'w6', block: 'LH-3', name: 'Prof. Meena S',     phone: '+91 98765 43215', office: 'LH-3 Ground Floor', email: 'warden.lh3@vit.ac.in' }
    ],
    emergency: [
      { name: 'Campus Security', phone: '0416 220 2200', available: '24/7' },
      { name: 'Ambulance',        phone: '108',           available: '24/7' },
      { name: 'Fire Emergency',   phone: '101',           available: '24/7' },
      { name: 'Women Helpline',   phone: '1091',          available: '24/7' },
      { name: 'VIT Health Center',phone: '0416 220 2400', available: '8 AM - 10 PM' },
      { name: 'Anti-Ragging Helpline', phone: '1800-180-5522', available: '24/7' }
    ],
    announcements: [
      { id: 'a1', text: '🏋️ Gym will be closed on Sunday for maintenance', date: '2 days ago', pinned: true },
      { id: 'a2', text: '📚 Study rooms will remain open 24/7 during the FAT period (next month)', date: '1 day ago', pinned: true },
      { id: 'a3', text: '🍽️ Sunday special menu in all messes — Pongal & biryani!', date: '3 hours ago', pinned: false },
      { id: 'a4', text: '⚠️ No outsiders allowed in hostel premises after 9 PM', date: '1 week ago', pinned: false }
    ]
  };
  setHostelInfo(hostelInfo);

  // ---- MESS MENU ----
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const messMenu = [];
  const sampleMenu = {
    'A-Mess':   { breakfast: 'Idli, Sambar, Chutney, Bread, Jam, Tea', lunch: 'Rice, Dal, Sambar, Rasam, 2 Veg, Curd', snacks: 'Samosa + Tea', dinner: 'Chapati, Veg Kurma, Rice, Dal, Poriyal' },
    'B-Mess':   { breakfast: 'Pongal, Vada, Chutney, Bread, Tea',     lunch: 'Rice, Sambar, Rasam, Egg Curry, Curd',     snacks: 'Bajji + Tea',  dinner: 'Chapati, Paneer Butter Masala, Rice, Dal' },
    'Ladies':   { breakfast: 'Upma, Chutney, Bread, Tea',               lunch: 'Rice, Dal, Sambar, Rasam, Salad, Curd',    snacks: 'Sandwich + Juice', dinner: 'Chapati, Veg Biryani, Raita, Dal' }
  };
  days.forEach(d => {
    Object.entries(sampleMenu).forEach(([mess, menu]) => {
      messMenu.push({ messId: mess, day: d, ...menu });
    });
  });
  setMessMenu(messMenu);

  // ---- COMPLAINTS (sample) ----
  const complaints = [
    {
      id: 'co1', userId: 'u2', category: 'mess',
      text: 'The lunch in B-Mess today was served cold. Please ensure hot food.',
      image: null, status: 'progress',
      updates: [{ ts: now - 1000*60*60*5, text: 'Acknowledged. Speaking with the mess manager.' }],
      createdAt: now - 1000 * 60 * 60 * 8
    },
    {
      id: 'co2', userId: 'u4', category: 'maintenance',
      text: 'The hot water in MH-B 2nd floor is not working since yesterday.',
      image: null, status: 'submitted',
      updates: [],
      createdAt: now - 1000 * 60 * 60 * 12
    }
  ];
  setComplaints(complaints);

  // ---- REPS ----
  const reps = [
    { id: 'r1', name: 'Karthik R',     block: 'MH-A',   role: 'Hostel Secretary',   phone: '+91 90000 11111', email: 'karthik.r2024@vitstudent.ac.in' },
    { id: 'r2', name: 'Vivek S',       block: 'MH-B',   role: 'Sports Captain',     phone: '+91 90000 22222', email: 'vivek.s2024@vitstudent.ac.in' },
    { id: 'r3', name: 'Divya M',       block: 'LH-2',   role: 'Hostel Secretary',   phone: '+91 90000 33333', email: 'divya.m2024@vitstudent.ac.in' },
    { id: 'r4', name: 'Rohit K',       block: 'MH-C',   role: 'Mess Representative',phone: '+91 90000 44444', email: 'rohit.k2024@vitstudent.ac.in' }
  ];
  setReps(reps);

  // ---- DIRECTORY (near-us shops) ----
  const directory = [
    { id: 'd1',  category: 'restaurants', name: 'Sangeetha Restaurant',     distance: '0.5 km',  contact: '+91 95000 11111', address: 'Near Main Gate, Vandalur' },
    { id: 'd2',  category: 'restaurants', name: 'Adyar Ananda Bhavan',      distance: '1.2 km',  contact: '+91 95000 22222', address: 'Kelambakkam Road' },
    { id: 'd3',  category: 'restaurants', name: 'Dominos Pizza',            distance: '0.8 km',  contact: '+91 95000 33333', address: 'Vandalur Main Road' },
    { id: 'd4',  category: 'restaurants', name: 'Chai Kings',               distance: '0.3 km',  contact: '+91 95000 44444', address: 'Opposite Campus Gate' },
    { id: 'd5',  category: 'repair',      name: 'Mobile Repair Hub',        distance: '0.7 km',  contact: '+91 96000 11111', address: 'Vandalur Bus Stop' },
    { id: 'd6',  category: 'repair',      name: 'Laptop Service Center',    distance: '1.0 km',  contact: '+91 96000 22222', address: 'Padur' },
    { id: 'd7',  category: 'repair',      name: 'Cycle Repair Shop',        distance: '0.4 km',  contact: '+91 96000 33333', address: 'Campus Back Gate' },
    { id: 'd8',  category: 'electrical',  name: 'Vivek Electricals',        distance: '0.9 km',  contact: '+91 97000 11111', address: 'Vandalur Main Road' },
    { id: 'd9',  category: 'electrical',  name: 'Sri Balaji Electricals',   distance: '1.4 km',  contact: '+91 97000 22222', address: 'Kelambakkam' },
    { id: 'd10', category: 'electrical',  name: 'Power Tools Shop',         distance: '0.6 km',  contact: '+91 97000 33333', address: 'Near Main Gate' },
    { id: 'd11', category: 'stationery',  name: 'Sri Lakshmi Stationery',   distance: '0.2 km',  contact: '+91 98000 11111', address: 'Inside campus, AB1' },
    { id: 'd12', category: 'printout',    name: 'VIT Print Center',         distance: '0.1 km',  contact: '+91 98000 22222', address: 'AB2 1st Floor' },
    { id: 'd13', category: 'laundry',     name: 'Wash & Wear Laundry',      distance: '0.8 km',  contact: '+91 99000 11111', address: 'Vandalur' },
    { id: 'd14', category: 'medical',     name: 'Apollo Pharmacy',          distance: '0.5 km',  contact: '+91 99000 22222', address: 'Near Main Gate' },
    { id: 'd15', category: 'medical',     name: 'VIT Health Center',        distance: '0.1 km',  contact: '0416 220 2400',   address: 'Inside campus' }
  ];
  setDirectory(directory);

  // ---- Mark seeded ----
  DB.set('seeded', true);
}

// Run on load
initSeed();
