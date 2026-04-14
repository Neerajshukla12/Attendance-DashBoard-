const CURRENT_USER_ID = 2;

const contacts = [
  { id: 1,  name: 'Arjun Mehta',     avatar: 'AM', role: 'Engineering Manager', online: true  },
  { id: 3,  name: 'Neha Gupta',      avatar: 'NG', role: 'Backend Developer',   online: true  },
  { id: 6,  name: 'Priya Singh',     avatar: 'PS', role: 'Product Manager',     online: false },
  { id: 9,  name: 'Sameer Khan',     avatar: 'SK', role: 'HR Manager',          online: true  },
  { id: 13, name: 'Manish Tiwari',   avatar: 'MT', role: 'Sales Lead',          online: false },
  { id: 7,  name: 'Rohit Das',       avatar: 'RD', role: 'UX Designer',         online: true  },
];

// In-memory message store: key = sorted userId pair, value = messages[]
const threads = {
  '1-2': [
    { id: 1, senderId: 1, text: 'Hey Divyansh, how is the sprint going?',       ts: '2026-04-14T09:00:00' },
    { id: 2, senderId: 2, text: 'Going well! Finishing the UI tasks today.',     ts: '2026-04-14T09:02:00' },
    { id: 3, senderId: 1, text: 'Great. Let me know if you need anything.',      ts: '2026-04-14T09:05:00' },
    { id: 4, senderId: 2, text: 'Will do. Thanks Arjun!',                        ts: '2026-04-14T09:06:00' },
  ],
  '2-3': [
    { id: 1, senderId: 3, text: 'Divyansh, can you review the API PR?',         ts: '2026-04-13T14:00:00' },
    { id: 2, senderId: 2, text: 'Sure, I will look at it this afternoon.',       ts: '2026-04-13T14:05:00' },
    { id: 3, senderId: 3, text: 'Thanks! Let me know if changes needed.',        ts: '2026-04-13T14:07:00' },
  ],
  '2-6': [
    { id: 1, senderId: 6, text: 'Hi! Are we on track for the product demo?',    ts: '2026-04-12T11:00:00' },
    { id: 2, senderId: 2, text: 'Yes, demo is ready. Just polishing the UI.',   ts: '2026-04-12T11:15:00' },
  ],
  '2-9': [
    { id: 1, senderId: 9, text: 'Please submit your monthly attendance report.', ts: '2026-04-10T10:00:00' },
    { id: 2, senderId: 2, text: 'Done! Just submitted via the portal.',          ts: '2026-04-10T10:30:00' },
    { id: 3, senderId: 9, text: 'Perfect, thank you!',                           ts: '2026-04-10T10:35:00' },
  ],
};

function threadKey(a, b) {
  return [a, b].sort((x, y) => x - y).join('-');
}

function lastMessage(contactId) {
  const key = threadKey(CURRENT_USER_ID, contactId);
  const msgs = threads[key] || [];
  return msgs[msgs.length - 1] || null;
}

export const getContacts = async (_req, res) => {
  const result = contacts.map(c => ({
    ...c,
    lastMessage: lastMessage(c.id)?.text || null,
    lastTs:      lastMessage(c.id)?.ts   || null,
  }));
  res.json(result);
};

export const getThread = async (req, res) => {
  const otherId = Number(req.params.id);
  const key = threadKey(CURRENT_USER_ID, otherId);
  res.json(threads[key] || []);
};

let msgCounter = 100;
export const sendMessage = async (req, res) => {
  const { toId, text } = req.body;
  if (!toId || !text?.trim()) return res.status(400).json({ error: 'toId and text required' });
  const key = threadKey(CURRENT_USER_ID, Number(toId));
  if (!threads[key]) threads[key] = [];
  const msg = { id: ++msgCounter, senderId: CURRENT_USER_ID, text: text.trim(), ts: new Date().toISOString() };
  threads[key].push(msg);
  res.json(msg);
};
