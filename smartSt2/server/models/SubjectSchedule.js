const mongoose = require('mongoose');

const subjectScheduleSchema = new mongoose.Schema({
  email: { type: String, required: true },
  name: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  topics: { type: [String], default: [] },
  recommendedMinutes: { type: Number, default: 60 },
  priority: { 
    type: String, 
    enum: ['Low', 'Medium', 'High'], 
    default: 'Medium' 
  },
  difficulty: { 
    type: String, 
    enum: ['Easy', 'Medium', 'Hard'], 
    default: 'Medium' 
  },
  attendance: [
    {
      date: { type: Date, required: true },
      status: { 
        type: String, 
        enum: ['Pending', 'Present', 'Absent'], 
        default: 'Pending' 
      }
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model('SubjectSchedule', subjectScheduleSchema);
