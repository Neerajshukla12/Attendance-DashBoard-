const jobs = [
  { id: 1, title: 'Senior Frontend Developer', department: 'Engineering', location: 'Bangalore', type: 'Full-time', status: 'Open',   applicants: 24, posted: '2026-03-10' },
  { id: 2, title: 'DevOps Engineer',            department: 'Engineering', location: 'Remote',    type: 'Full-time', status: 'Open',   applicants: 15, posted: '2026-03-18' },
  { id: 3, title: 'Product Designer',           department: 'Product',     location: 'Bangalore', type: 'Full-time', status: 'Open',   applicants: 31, posted: '2026-03-22' },
  { id: 4, title: 'HR Business Partner',        department: 'HR',          location: 'Mumbai',    type: 'Full-time', status: 'Closed', applicants: 18, posted: '2026-02-15' },
  { id: 5, title: 'Sales Executive',            department: 'Sales',       location: 'Delhi',     type: 'Full-time', status: 'Open',   applicants: 42, posted: '2026-04-01' },
  { id: 6, title: 'Backend Developer (Node)',   department: 'Engineering', location: 'Remote',    type: 'Contract',  status: 'Open',   applicants: 19, posted: '2026-04-05' },
];

const pipeline = [
  { id: 1, jobId: 1, name: 'Aarav Joshi',    stage: 'Interview', appliedDate: '2026-03-12', avatar: 'AJ' },
  { id: 2, jobId: 1, name: 'Tanvi Mehta',    stage: 'Offer',     appliedDate: '2026-03-14', avatar: 'TM' },
  { id: 3, jobId: 1, name: 'Rahul Gupta',    stage: 'Screening', appliedDate: '2026-03-20', avatar: 'RG' },
  { id: 4, jobId: 1, name: 'Pooja Nair',     stage: 'Applied',   appliedDate: '2026-03-28', avatar: 'PN' },
  { id: 5, jobId: 1, name: 'Karan Singh',    stage: 'Hired',     appliedDate: '2026-03-11', avatar: 'KS' },
  { id: 6, jobId: 2, name: 'Aryan Patel',    stage: 'Applied',   appliedDate: '2026-03-19', avatar: 'AP' },
  { id: 7, jobId: 2, name: 'Meera Iyer',     stage: 'Interview', appliedDate: '2026-03-21', avatar: 'MI' },
  { id: 8, jobId: 3, name: 'Dev Sharma',     stage: 'Screening', appliedDate: '2026-03-24', avatar: 'DS' },
  { id: 9, jobId: 3, name: 'Nisha Kapoor',   stage: 'Applied',   appliedDate: '2026-04-02', avatar: 'NK' },
  { id: 10,jobId: 5, name: 'Vikrant Rao',    stage: 'Interview', appliedDate: '2026-04-03', avatar: 'VR' },
  { id: 11,jobId: 5, name: 'Ritesh Kumar',   stage: 'Offer',     appliedDate: '2026-04-04', avatar: 'RK' },
  { id: 12,jobId: 6, name: 'Simran Kaur',    stage: 'Applied',   appliedDate: '2026-04-06', avatar: 'SK' },
];

export const getJobs = async (req, res) => {
  const { status } = req.query;
  let result = jobs;
  if (status && status !== 'All') result = jobs.filter(j => j.status === status);
  res.json(result);
};

export const getPipeline = async (req, res) => {
  const { jobId } = req.query;
  let result = pipeline;
  if (jobId) result = pipeline.filter(p => p.jobId === Number(jobId));
  res.json(result);
};
