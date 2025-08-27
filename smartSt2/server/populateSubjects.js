const mongoose = require('mongoose');
const Subject = require('./models/Subject'); 
mongoose.connect('mongodb://localhost:27017/smartSchedulerDB')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

const subjects = [
  {
    name: 'Mathematics',
    startDate: new Date(),
    endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    topics: ['Algebra', 'Geometry', 'Calculus'],
    recommendedMinutes: 60,
    priority: 'High',
    difficulty: 'Medium'
  },
  {
    name: 'Physics',
    startDate: new Date(),
    endDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    topics: ['Mechanics', 'Optics'],
    recommendedMinutes: 45,
    priority: 'Medium',
    difficulty: 'Hard'
  },
  {
    name: 'Chemistry',
    startDate: new Date(),
    endDate: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000),
    topics: ['Organic', 'Inorganic', 'Physical'],
    recommendedMinutes: 50,
    priority: 'Medium',
    difficulty: 'Medium'
  }
];

async function populate() {
  try {
    for (let sub of subjects) {
      const subject = new Subject(sub);
      await subject.save();
      console.log('Saved:', subject.name);
    }
  } catch (err) {
    console.error('Error populating subjects:', err);
  } finally {
    mongoose.disconnect();
  }
}

populate();
