import React, { useEffect, useState } from 'react';
import {
  FaBookOpen,
  FaRegListAlt,
  FaCalendarAlt,
  FaRegLightbulb,
  FaCheckCircle,
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Dashboard = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const userEmail = localStorage.getItem('email');

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!userEmail) {
        setError('No email found. Please log in again.');
        setLoading(false);
        return;
      }

      try {
        const res = await axios.get(
          `http://localhost:5000/api/dashboard?email=${userEmail}`
        );

        const data = res.data || {};
        setProgress(data.progress ?? 0);
        setTasks(Array.isArray(data.upcomingTasks) ? data.upcomingTasks : []);
      } catch (err) {
        console.error('Error fetching dashboard data', err);
        setError('Failed to fetch dashboard data.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [userEmail]);

  const handleGetStarted = () => {
    navigate('/add-subject');
  };

  if (loading)
    return <p className="text-center text-gray-600 mt-10">Loading...</p>;
  if (error)
    return (
      <p className="text-center text-red-500 mt-10 font-semibold">{error}</p>
    );

  return (
    <div
      className="min-h-screen w-full flex justify-center items-start p-4 mt-10"
      style={{
        backgroundImage:
          "url('https://wallpapers.com/images/featured/high-resolution-blue-background-g09nt3i1k5w4dpc1.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="bg-white bg-opacity-90 backdrop-blur-md rounded-xl shadow-xl animate-fade-in w-full max-w-6xl py-14 px-6 md:p-12 m-6">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-blue-900 mb-4 tracking-tight animate-bounce">
            Welcome to Your Smart Scheduler
          </h1>
          <p className="text-gray-700 text-lg max-w-3xl mx-auto leading-relaxed">
            Organize your study goals, track your progress, and prepare smarter
            with personalized schedules, reminders, and productivity tools.
          </p>
          <button
            onClick={handleGetStarted}
            className="mt-6 px-6 py-2 bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded-full shadow-md transition duration-300"
          >
            Get Started
          </button>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold text-blue-800 mb-4">Your Progress</h2>
          <div className="w-full bg-gray-200 rounded-full h-5 mb-4">
            <div
              className="bg-green-500 h-5 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-gray-600">
            You're {progress}% through your current study plan. Keep it up!
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold text-blue-800 mb-4">Upcoming Tasks</h2>
          {tasks.length > 0 ? (
            <ul className="space-y-2">
              {tasks.map((task, index) => {
                const subject = task.subjectName || task.subject || 'Unknown';
                const topic = task.topic || 'No topic';
                const estimatedTime = task.estimatedTime || null;
                const date = task.date ? new Date(task.date) : null;

                return (
                  <li
                    key={index}
                    className="flex flex-col md:flex-row justify-between items-start md:items-center text-gray-700 bg-gray-50 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center space-x-2">
                      <FaCheckCircle className="text-gray-400" />
                      <span className="font-medium">
                        {subject} - {topic}
                      </span>
                    </div>

                    <div className="mt-2 md:mt-0 text-sm text-gray-500 flex flex-col md:flex-row md:items-center gap-2">
                      {estimatedTime && <span>{estimatedTime} mins</span>}
                      {date && (
                        <span>
                          Due: {new Intl.DateTimeFormat('en-GB').format(date)}
                        </span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="text-gray-600">No upcoming tasks found.</p>
          )}
        </div>

        <div className="mb-16 p-6 bg-blue-100 border-l-4 border-blue-500 rounded shadow">
          <p className="text-lg italic text-blue-900">
            “Success is the sum of small efforts, repeated day in and day out.”
          </p>
          <p className="text-right mt-2 font-semibold text-blue-700">
            – Robert Collier
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <InfoCard
            icon={<FaBookOpen />}
            title="Study Anywhere"
            text="Access your schedule anytime, from anywhere, and stay on top of your learning goals."
            img="https://images.unsplash.com/photo-1627691329038-1f850597fd26?w=600&auto=format&fit=crop&q=60"
            alt="Study with Laptop"
          />
          <InfoCard
            icon={<FaRegListAlt />}
            title="Track Your Progress"
            text="See your progress at a glance, encouraging you to complete tasks on time and stay motivated every day."
            img="https://images.unsplash.com/photo-1581089786257-d34fe7d9bff6?w=600&auto=format&fit=crop&q=60"
            alt="Tracking Progress"
          />
          <InfoCard
            icon={<FaCalendarAlt />}
            title="Daily Planning"
            text="Divide your goals into manageable tasks and track your daily progress easily."
            img="https://images.unsplash.com/photo-1620233389768-4eafd182841a?w=600&auto=format&fit=crop&q=60"
            alt="Study Plan"
          />
          <InfoCard
            icon={<FaRegLightbulb />}
            title="Visual Schedule"
            text="Get a bird’s-eye view of your week and upcoming deadlines visually and clearly."
            img="https://images.unsplash.com/photo-1626910771672-36fcb3bc5f72?w=600&auto=format&fit=crop&q=60"
            alt="Schedule Visualization"
          />
        </div>
      </div>
    </div>
  );
};

const InfoCard = ({ icon, title, text, img, alt }) => (
  <div className="flex gap-6 items-center h-60 bg-white p-4 rounded-lg shadow-md hover:scale-[1.02] transition-all hover:shadow-xl">
    <div className="w-1/2 h-full flex flex-col justify-center">
      <h2 className="text-xl font-bold text-blue-800 mb-2 flex items-center gap-2">
        {icon} {title}
      </h2>
      <p className="text-gray-600">{text}</p>
    </div>
    <div className="w-1/2 h-full">
      <img
        src={img}
        alt={alt}
        className="rounded-lg w-full h-full object-contain hover:scale-105 transition-transform"
      />
    </div>
  </div>
);

export default Dashboard;
