const SubjectSchedule = require('../models/SubjectSchedule');

exports.getDashboardData = async (req, res) => {
  try {
    const { email } = req.query;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const schedules = await SubjectSchedule.find({ email }).sort({ startDate: 1 });

    if (!schedules || schedules.length === 0) {
      return res.json({ progress: 0, upcomingTasks: [] });
    }

    let completed = 0;
    let total = 0;
    schedules.forEach(schedule => {
      if (schedule.attendance && schedule.attendance.length > 0) {
        schedule.attendance.forEach(a => {
          if (a.status === 'Present') completed++;
          total++;
        });
      }
    });

    const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const upcomingTasks = [];
    schedules.forEach(schedule => {
      if (schedule.attendance && schedule.attendance.length > 0) {
        schedule.attendance
          .filter(a => a.status === 'Pending' && new Date(a.date) >= today)
          .forEach(a => {
            upcomingTasks.push({
              subjectName: schedule.name || "Unknown Subject",
              topic: (schedule.topics && schedule.topics.length > 0)
                ? schedule.topics[0] 
                : "No Topic",
              estimatedTime: schedule.recommendedMinutes || "Not Provided",
              status: a.status,
              date: a.date
            });
          });
      }
    });


    upcomingTasks.sort((a, b) => new Date(a.date) - new Date(b.date));
    const limitedTasks = upcomingTasks.slice(0, 5);


    res.json({ progress, upcomingTasks: limitedTasks });

  } catch (error) {
    console.error("Dashboard Data Error:", error);
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};
