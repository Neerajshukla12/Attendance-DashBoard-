export const getScore = async (_req, res) => {
  res.json({
    overall: 87,
    punctuality: 92,
    productivity: 85,
    teamwork: 88,
    communication: 83,
    trend: [
      { month: 'Oct', score: 72 },
      { month: 'Nov', score: 75 },
      { month: 'Dec', score: 80 },
      { month: 'Jan', score: 82 },
      { month: 'Feb', score: 85 },
      { month: 'Mar', score: 87 },
      { month: 'Apr', score: 87 },
    ],
  });
};

// In-memory goal store so updates persist within a session
const goals = [
  { id: 1, title: 'Complete React certification',      due_date: '2026-05-30', progress: 65,  status: 'On Track'  },
  { id: 2, title: 'Improve code review turnaround',   due_date: '2026-04-30', progress: 40,  status: 'At Risk'   },
  { id: 3, title: 'Mentor 2 junior developers',       due_date: '2026-06-30', progress: 100, status: 'Completed' },
  { id: 4, title: 'Reduce bug count by 20%',          due_date: '2026-05-15', progress: 75,  status: 'On Track'  },
  { id: 5, title: 'Write 3 internal tech articles',   due_date: '2026-07-01', progress: 33,  status: 'On Track'  },
];

function deriveStatus(progress, due_date) {
  if (progress >= 100) return 'Completed';
  if (new Date(due_date) < new Date()) return 'Overdue';
  if (progress < 50) return 'At Risk';
  return 'On Track';
}

export const getGoals = async (_req, res) => res.json(goals);

export const updateGoalProgress = async (req, res) => {
  const id = parseInt(req.params.id);
  const progress = Math.min(100, Math.max(0, parseInt(req.body.progress) || 0));
  const goal = goals.find(g => g.id === id);
  if (!goal) return res.status(404).json({ error: 'Goal not found' });
  goal.progress = progress;
  goal.status = deriveStatus(progress, goal.due_date);
  res.json(goal);
};

export const getReviews = async (_req, res) => {
  res.json([
    { id: 1, reviewer: 'Divyansh',  rating: 4, comment: 'Great team player, always delivers on time.',              date: '2026-03-15' },
    { id: 2, reviewer: 'Neha',      rating: 5, comment: 'Excellent problem solver. Helped debug a critical issue.', date: '2026-03-10' },
    { id: 3, reviewer: 'Harsh',     rating: 4, comment: 'Good communication, very proactive in stand-ups.',         date: '2026-02-28' },
    { id: 4, reviewer: 'Gaurang',   rating: 3, comment: 'Solid contributor, could improve on documentation.',       date: '2026-02-15' },
  ]);
};
