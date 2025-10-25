const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Backend validation using regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{6,}$/;

/**
 * @route POST /api/form/register
 * @desc Register new user with validation
 */
router.post('/register', async (req, res) => {
  const { email, password } = req.body;

  // 1. Re-validate on backend
  if (!email || !password)
    return res.status(400).json({ success: false, message: 'All fields required' });

  if (!emailRegex.test(email))
    return res.status(400).json({ success: false, message: 'Invalid email format' });

  if (!passwordRegex.test(password))
    return res.status(400).json({
      success: false,
      message:
        'Password must be at least 6 characters long, contain one uppercase letter and one number'
    });

  try {
    // Check if user exists
    const existing = await User.findOne({ email });
    if (existing)
      return res.status(400).json({ success: false, message: 'Email already registered' });

    // Save new user
    const user = new User({ email, password });
    await user.save();

    res.status(201).json({ success: true, message: 'Registration successful' });
  } catch (err) {
    console.error('Error saving user:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
