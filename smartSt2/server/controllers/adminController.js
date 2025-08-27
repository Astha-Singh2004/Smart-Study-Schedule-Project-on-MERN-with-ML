const User = require('../models/User');
const SubjectSchedule = require('../models/SubjectSchedule');


exports.adminLogin = (req, res) => {
  return res.json({ message: "Admin login successful" });
};


exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().lean();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.updateUser = async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedUser) return res.status(404).json({ message: 'User not found' });
    res.json({ user: updatedUser });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.deleteUserAndSchedules = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    await SubjectSchedule.deleteMany({ email: user.email });
    await User.findByIdAndDelete(req.params.id);

    res.json({ message: 'User and related schedules deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.getSchedulesByEmail = async (req, res) => {
  try {
    const { email } = req.query;
    if (!email) return res.status(400).json({ message: 'Email is required' });

    const schedules = await SubjectSchedule.find({ email }).lean();
    res.json(schedules);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
