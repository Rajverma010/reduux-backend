import *as express from 'express';
import User from '../models/user.model';

const router = express.Router();

// GET all users
router.get('/', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch users' });
  }
});

// POST new user
router.post('/', async (req, res) => {
  const { name, email, password } = req.body; // password optional
  try {
    const newUser = new User({ name, email });
    await newUser.save();
    res.status(201).json(newUser);
  } catch (err: any) {
    if (err.code === 11000) { // duplicate email
      res.status(400).json({ message: 'Email already exists' });
    } else {
      res.status(500).json({ message: 'Failed to create user' });
    }
  }
});

export default router;
