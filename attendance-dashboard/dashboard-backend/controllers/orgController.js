const employees = [
  { id: 1,  name: 'Arjun Mehta',     role: 'Engineering Manager',     department: 'Engineering',  email: 'arjun@neecorp.in',    avatar: 'AM', managerId: null },
  { id: 2,  name: 'Divyansh Sharma', role: 'Senior Frontend Dev',     department: 'Engineering',  email: 'divyansh@neecorp.in', avatar: 'DS', managerId: 1    },
  { id: 3,  name: 'Neha Gupta',      role: 'Backend Developer',       department: 'Engineering',  email: 'neha@neecorp.in',     avatar: 'NG', managerId: 1    },
  { id: 4,  name: 'Harsh Verma',     role: 'DevOps Engineer',         department: 'Engineering',  email: 'harsh@neecorp.in',    avatar: 'HV', managerId: 1    },
  { id: 5,  name: 'Gaurang Patel',   role: 'QA Engineer',             department: 'Engineering',  email: 'gaurang@neecorp.in',  avatar: 'GP', managerId: 1    },
  { id: 6,  name: 'Priya Singh',     role: 'Product Manager',         department: 'Product',      email: 'priya@neecorp.in',    avatar: 'PS', managerId: null },
  { id: 7,  name: 'Rohit Das',       role: 'UX Designer',             department: 'Product',      email: 'rohit@neecorp.in',    avatar: 'RD', managerId: 6    },
  { id: 8,  name: 'Anjali Nair',     role: 'Product Analyst',         department: 'Product',      email: 'anjali@neecorp.in',   avatar: 'AN', managerId: 6    },
  { id: 9,  name: 'Sameer Khan',     role: 'HR Manager',              department: 'HR',           email: 'sameer@neecorp.in',   avatar: 'SK', managerId: null },
  { id: 10, name: 'Ritika Joshi',    role: 'HR Executive',            department: 'HR',           email: 'ritika@neecorp.in',   avatar: 'RJ', managerId: 9    },
  { id: 11, name: 'Vikram Rao',      role: 'Finance Head',            department: 'Finance',      email: 'vikram@neecorp.in',   avatar: 'VR', managerId: null },
  { id: 12, name: 'Sneha Pillai',    role: 'Accountant',              department: 'Finance',      email: 'sneha@neecorp.in',    avatar: 'SP', managerId: 11   },
  { id: 13, name: 'Manish Tiwari',   role: 'Sales Lead',              department: 'Sales',        email: 'manish@neecorp.in',   avatar: 'MT', managerId: null },
  { id: 14, name: 'Kavya Reddy',     role: 'Sales Executive',         department: 'Sales',        email: 'kavya@neecorp.in',    avatar: 'KR', managerId: 13   },
  { id: 15, name: 'Deepak Soni',     role: 'Sales Executive',         department: 'Sales',        email: 'deepak@neecorp.in',   avatar: 'DS', managerId: 13   },
];

export const getEmployees = async (req, res) => {
  const { department, search } = req.query;
  let result = employees;
  if (department && department !== 'All') {
    result = result.filter(e => e.department === department);
  }
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(e =>
      e.name.toLowerCase().includes(q) ||
      e.role.toLowerCase().includes(q) ||
      e.email.toLowerCase().includes(q)
    );
  }
  res.json(result);
};

export const getDepartments = async (_req, res) => {
  const deps = ['All', ...new Set(employees.map(e => e.department))];
  res.json(deps);
};
