const events = [
  { id: 1,  title: 'Republic Day',               date: '2026-01-26', type: 'Holiday',  description: 'National holiday'                        },
  { id: 2,  title: 'Q1 Planning Meeting',         date: '2026-01-08', type: 'Meeting',  description: 'All-hands Q1 planning session at 10 AM'  },
  { id: 3,  title: 'Holi',                        date: '2026-03-02', type: 'Holiday',  description: 'Festival of colours — office closed'     },
  { id: 4,  title: 'Product Launch Deadline',     date: '2026-03-15', type: 'Deadline', description: 'v2.0 feature freeze'                     },
  { id: 5,  title: "Divyansh's Birthday",         date: '2026-03-22', type: 'Birthday', description: 'Celebrate with the team!'                },
  { id: 6,  title: 'Sprint Review',               date: '2026-04-03', type: 'Meeting',  description: 'Sprint 12 review with stakeholders'      },
  { id: 7,  title: 'Good Friday',                 date: '2026-04-10', type: 'Holiday',  description: 'Office closed'                           },
  { id: 8,  title: "Neha's Birthday",             date: '2026-04-14', type: 'Birthday', description: 'Team lunch at 1 PM'                      },
  { id: 9,  title: 'API v3 Deadline',             date: '2026-04-18', type: 'Deadline', description: 'Backend API v3 must be deployed'         },
  { id: 10, title: 'HR Policy Briefing',          date: '2026-04-22', type: 'Meeting',  description: 'Updated leave and WFH policies review'   },
  { id: 11, title: "Arjun's Birthday",            date: '2026-04-29', type: 'Birthday', description: 'Celebration at 5 PM'                     },
  { id: 12, title: 'Labour Day',                  date: '2026-05-01', type: 'Holiday',  description: 'National holiday'                        },
  { id: 13, title: 'Q2 Review',                   date: '2026-05-12', type: 'Meeting',  description: 'Quarterly business review with leadership'},
  { id: 14, title: 'Design System Deadline',      date: '2026-05-20', type: 'Deadline', description: 'Design tokens and components finalized'   },
  { id: 15, title: 'Independence Day',            date: '2026-08-15', type: 'Holiday',  description: 'National holiday'                        },
  { id: 16, title: 'Diwali',                      date: '2026-10-28', type: 'Holiday',  description: 'Festival of lights — office closed'      },
];

export const getEvents = async (req, res) => {
  const { month, year } = req.query;
  let result = events;
  if (month && year) {
    result = events.filter(e => {
      const d = new Date(e.date);
      return d.getMonth() + 1 === Number(month) && d.getFullYear() === Number(year);
    });
  }
  res.json(result);
};
