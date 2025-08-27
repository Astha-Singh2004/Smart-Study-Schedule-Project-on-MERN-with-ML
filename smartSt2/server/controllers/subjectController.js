const Subject = require('../models/SubjectSchedule');
const { predictForTopics } = require('../services/mlService');

exports.createSubject = async (req, res) => {
  try {
    const { name, startDate, endDate, topics, email, description, priority } = req.body;

    
    if (!name || !startDate || !endDate || !topics || !email) {
      return res.status(400).json({ message: 'Name, email, startDate, endDate, and topics are required' });
    }

    const topicArr = Array.isArray(topics)
      ? topics
      : String(topics).split(',').map(t => t.trim()).filter(Boolean);

    const { recommendedMinutes, difficulty } = await predictForTopics(topicArr);

    const subject = await Subject.create({
      email,
      name,
      description: description || '',
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      topics: topicArr,
      recommendedMinutes,
      difficulty,
      priority: priority || 'Medium'
    });

    res.status(201).json({
      message: 'Subject created with ML suggestions',
      subject
    });
  } catch (err) {
    console.error('Error creating subject:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
