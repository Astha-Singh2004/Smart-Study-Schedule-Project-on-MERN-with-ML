const express = require('express');
const router = express.Router();
const Subject = require('../models/SubjectSchedule');

router.post('/', async (req, res) => {
  try {
    const { email, name, startDate, endDate, topics } = req.body;

    if (!email || !name) {
      return res.status(400).json({ message: 'Email and name are required' });
    }

    const attendance = [];
    const start = new Date(startDate);
    const end = new Date(endDate);

    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      attendance.push({
        date: new Date(d),
        status: 'Pending' 
      });
    }

    const newSubject = await Subject.create({
      email,
      name,
      startDate,
      endDate,
      topics,
      attendance
    });

    res.status(201).json({
      message: 'Subject created successfully',
      subject: newSubject
    });
  } catch (err) {
    console.error('Error creating subject:', err);
    res.status(500).json({ message: 'Error creating subject' });
  }
});

router.get('/', async (req, res) => {
  try {
    const { email } = req.query;

    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }

    const subjects = await Subject.find({ email });
    res.status(200).json(subjects);
  } catch (err) {
    console.error('Error fetching subjects:', err);
    res.status(500).json({ message: 'Error fetching subjects' });
  }
});

module.exports = router;
