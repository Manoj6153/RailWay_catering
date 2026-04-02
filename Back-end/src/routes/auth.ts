import { Router, Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { promises as fs } from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';

const router = Router();

const DATA_FILE = path.join(__dirname, '..', '..', 'data', 'users.json');
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret';

async function readUsers() {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf-8');
    return JSON.parse(raw) as any[];
  } catch (err) {
    return [];
  }
}

async function writeUsers(users: any[]) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(users, null, 2), 'utf-8');
}

router.post(
  '/register',
  body('name').isString().notEmpty(),
  body('email').isEmail(),
  body('password').isLength({ min: 4 }),
  body('role').isIn(['admin', 'supplier', 'staff']),
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, password, role } = req.body;
    const users = await readUsers();
    const exists = users.find((u) => u.email === email.toLowerCase());
    if (exists) {
      return res.status(409).json({ error: 'Email already registered' });
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = {
      id: randomUUID(),
      name,
      email: email.toLowerCase(),
      password: hashed,
      role,
      createdAt: new Date().toISOString(),
    };

    users.push(user);
    await writeUsers(users);

    // create token
    const token = jwt.sign({ sub: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1h' });
    res.cookie('token', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production' });

    const { password: _p, ...safe } = user;
    return res.status(201).json({ user: safe, token });
  }
);

router.post(
  '/login',
  body('email').isEmail(),
  body('password').isString().notEmpty(),
  body('role').isIn(['admin', 'supplier', 'staff']),
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password, role } = req.body;
    const users = await readUsers();
    const user = users.find((u) => u.email === email.toLowerCase() && u.role === role);
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

    const token = jwt.sign({ sub: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1h' });
    res.cookie('token', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production' });

    const { password: _p, ...safe } = user;
    return res.json({ user: safe, token });
  }
);

export default router;
