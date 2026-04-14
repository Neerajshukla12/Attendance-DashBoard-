import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'oodles_dashboard_secret';

// In-memory user store (seeded with a demo account)
const users = [
  {
    id: 1,
    name: 'Atul Nagar',
    email: 'atul@neecorp.io',
    password: bcrypt.hashSync('password123', 10),
    role: 'Senior React Developer',
    avatar: 'AN',
  },
];
let nextId = 2;

const makeToken = (user) =>
  jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });

const safeUser = (u) => ({ id: u.id, name: u.name, email: u.email, role: u.role, avatar: u.avatar });

export const register = async (req, res) => {
  const { name, email, password, role = 'Employee' } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ error: 'Name, email and password are required.' });
  if (users.find((u) => u.email.toLowerCase() === email.toLowerCase()))
    return res.status(409).json({ error: 'Email is already registered.' });

  const hash = await bcrypt.hash(password, 10);
  const avatar = name.trim().split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2);
  const user = { id: nextId++, name, email, password: hash, role, avatar };
  users.push(user);

  res.status(201).json({ token: makeToken(user), user: safeUser(user) });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ error: 'Email and password are required.' });

  const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user) return res.status(401).json({ error: 'Invalid email or password.' });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ error: 'Invalid email or password.' });

  res.json({ token: makeToken(user), user: safeUser(user) });
};
