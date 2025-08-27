const SubjectSchedule = require('../models/SubjectSchedule');

const getDashboardData = async (req, res) => {
  try {
    const { email } = req.query;

    if (!email) {
      return res.status(400).json({ success: false, message: "Email is required" });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: "Invalid email format" });
    }


    const schedules = await SubjectSchedule.find({ email: email.toLowerCase().trim() }).lean();

    if (!schedules || schedules.length === 0) {
      return res.status(200).json({
        success: true,
        totalSubjects: 0,
        totalTasks: 0,
        completedTasksCount: 0,
        pendingTasksCount: 0,
        upcomingTasksCount: 0,
        overdueTasksCount: 0,
        progress: 0,
        upcomingTasks: [],
        statistics: {
          subjects: 0,
          completed: 0,
          pending: 0,
          overdue: 0,
          upcoming: 0,
          progressPercentage: 0
        },
        hasMoreTasks: false,
        totalPendingTasks: 0,
        message: "No schedules found for this user"
      });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const upcomingTasks = [];
    const overdueTasks = [];

    let totalTasks = 0;
    let completedTasksCount = 0;
    let absentTasksCount = 0;
    let pendingTasksCount = 0;

    schedules.forEach(schedule => {
      if (!schedule.attendance || !Array.isArray(schedule.attendance)) return;

      schedule.attendance.forEach((att, index) => {
        totalTasks++;

        switch (att.status) {
          case 'Present':
            completedTasksCount++;
            break;
          case 'Absent':
            absentTasksCount++;
            break;
          case 'Pending':
            pendingTasksCount++;
            break;
        }

       
        let topic = 'No topic';
        if (Array.isArray(schedule.topics)) {
          topic = schedule.topics[index] || schedule.topics[0] || 'No topic';
        } else if (schedule.topics && typeof schedule.topics === 'string') {
          topic = schedule.topics;
        }

        const taskDate = new Date(att.date);
        taskDate.setHours(0, 0, 0, 0);

        const taskObj = {
          subjectName: schedule.name || 'Unknown Subject',
          topic,
          date: att.date,           
          status: att.status,       
          estimatedTime: schedule.recommendedMinutes || null,
          priority: schedule.priority || 'Medium',
          difficulty: schedule.difficulty || 'Medium',
          isOverdue: att.status === 'Pending' && taskDate < today,
          userEmail: schedule.email
        };
        if (att.status === 'Pending') {
          if (taskDate < today) {
            overdueTasks.push(taskObj);
          } else {
            upcomingTasks.push(taskObj);
          }
        }
      });
    });

    const sortedTasks = [
      ...overdueTasks.sort((a, b) => new Date(b.date) - new Date(a.date)),
      ...upcomingTasks.sort((a, b) => new Date(a.date) - new Date(b.date))
    ];

    const progress = totalTasks > 0 ? Math.round((completedTasksCount / totalTasks) * 100) : 0;
    const attendedTasks = completedTasksCount + absentTasksCount;
    const attendanceRate = attendedTasks > 0 ? Math.round((completedTasksCount / attendedTasks) * 100) : 0;

    const responseData = {
      success: true,
      userEmail: email,
      totalSubjects: schedules.length,
      totalTasks,
      completedTasksCount,
      absentTasksCount,
      pendingTasksCount,
      upcomingTasksCount: upcomingTasks.length,
      overdueTasksCount: overdueTasks.length,
      progress,
      attendanceRate,
      completionRate: progress,
      upcomingTasks: sortedTasks,
      statistics: {
        subjects: schedules.length,
        completed: completedTasksCount,
        absent: absentTasksCount,
        pending: pendingTasksCount,
        overdue: overdueTasks.length,
        upcoming: upcomingTasks.length,
        totalTasks,
        progressPercentage: progress,
        attendancePercentage: attendanceRate
      },
      hasMoreTasks: sortedTasks.length > 20,
      totalPendingTasks: sortedTasks.length
    };

    if (sortedTasks.length > 20) {
      responseData.upcomingTasks = sortedTasks.slice(0, 20);
    }

    res.status(200).json(responseData);

  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    res.status(500).json({ success: false, message: "Internal Server Error", error: error.message });
  }
};

module.exports = { getDashboardData };
