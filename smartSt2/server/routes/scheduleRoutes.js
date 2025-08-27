const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const SubjectSchedule = require('../models/SubjectSchedule');

const validStatuses = ['Pending', 'Present', 'Absent'];
router.get('/', async (req, res) => {
  const { email } = req.query;
  try {
    const filter = email ? { email } : {};
    const schedules = await SubjectSchedule.find(filter);
    res.status(200).json(schedules);
  } catch (err) {
    console.error('Error fetching schedules:', err);
    res.status(500).json({ message: 'Failed to fetch schedules', error: err.message });
  }
});

router.patch('/:id/attendance', async (req, res) => {
  const { id } = req.params;
  const { date, status } = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: 'Invalid schedule ID' });
  }

  if (!date || !status) {
    return res.status(400).json({ message: 'Date and status are required' });
  }
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ message: `Status must be one of: ${validStatuses.join(', ')}` });
  }

  try {
    const schedule = await SubjectSchedule.findById(id);
    if (!schedule) return res.status(404).json({ message: 'Schedule not found' });

    if (!Array.isArray(schedule.attendance)) schedule.attendance = [];

    const inputDate = new Date(date);
    if (isNaN(inputDate.getTime())) {
      return res.status(400).json({ message: 'Invalid date format' });
    }

    const inputDateStr = inputDate.toISOString().split('T')[0];

    const existingIndex = schedule.attendance.findIndex(
      (a) => new Date(a.date).toISOString().split('T')[0] === inputDateStr
    );

    if (existingIndex !== -1) {
      schedule.attendance[existingIndex].status = status;
    } else {
      schedule.attendance.push({ date: inputDate, status });
    }

    const updatedSchedule = await schedule.save();

    res.status(200).json({
      message: 'Attendance updated successfully',
      schedule: updatedSchedule,
    });
  } catch (err) {
    console.error('Error updating attendance:', err);
    res.status(500).json({ message: 'Failed to update attendance', error: err.message });
  }
});

module.exports = router;
