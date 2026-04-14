// Current user id (hardcoded for mock)
const CURRENT_USER_ID = 2; // Divyansh

const rows = ['A', 'B', 'C'];
const cols = 10;

// Initial slot state
let slots = [];
const occupiedBy = {
  'A-1': 1,  // Arjun
  'A-3': 9,  // Sameer
  'A-5': 6,  // Priya
  'A-7': 11, // Vikram
  'B-2': 2,  // Divyansh (current user)
  'B-4': 3,  // Neha
  'B-6': 4,  // Harsh
  'C-1': 13, // Manish
  'C-3': 7,  // Rohit
  'C-8': 10, // Ritika
};

const names = {
  1: 'Arjun M.',    2: 'Divyansh S.', 3: 'Neha G.',
  4: 'Harsh V.',    6: 'Priya S.',    7: 'Rohit D.',
  9: 'Sameer K.',  10: 'Ritika J.',  11: 'Vikram R.',
  13: 'Manish T.',
};

function buildSlots() {
  return rows.flatMap(row =>
    Array.from({ length: cols }, (_, i) => {
      const id = `${row}-${i + 1}`;
      const userId = occupiedBy[id] ?? null;
      return {
        id,
        row,
        col: i + 1,
        occupied: userId !== null,
        mine: userId === CURRENT_USER_ID,
        occupantName: userId ? names[userId] : null,
      };
    })
  );
}

export const getSlots = async (_req, res) => {
  res.json(buildSlots());
};

export const reserveSlot = async (req, res) => {
  const { slotId } = req.body;
  if (!slotId) return res.status(400).json({ error: 'slotId required' });

  // Release previous slot of current user
  for (const k of Object.keys(occupiedBy)) {
    if (occupiedBy[k] === CURRENT_USER_ID) delete occupiedBy[k];
  }
  // Reserve new
  occupiedBy[slotId] = CURRENT_USER_ID;
  res.json({ success: true, slots: buildSlots() });
};

export const releaseSlot = async (_req, res) => {
  for (const k of Object.keys(occupiedBy)) {
    if (occupiedBy[k] === CURRENT_USER_ID) delete occupiedBy[k];
  }
  res.json({ success: true, slots: buildSlots() });
};
