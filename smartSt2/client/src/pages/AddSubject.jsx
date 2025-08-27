import React, { useState } from 'react';
import { FaBook, FaCalendarAlt, FaListUl } from 'react-icons/fa';
import axios from 'axios';

const AddSubject = () => {
  const [subjectName, setSubjectName] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [topics, setTopics] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const formatDateToISO = (dateStr) => (dateStr ? new Date(dateStr).toISOString() : null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    const token = localStorage.getItem('token');
    const userEmail = localStorage.getItem('email');

    if (!token || !userEmail) {
      alert('You must be logged in to add a subject');
      setLoading(false);
      return;
    }

    if (new Date(endDate) < new Date(startDate)) {
      alert('End date cannot be before start date');
      setLoading(false);
      return;
    }

    try {
      const res = await axios.post(
        'http://localhost:5000/api/subjects',
        {
          email: userEmail,
          name: subjectName.trim(),
          startDate: formatDateToISO(startDate),
          endDate: formatDateToISO(endDate),
          topics: topics.split(',').map(t => t.trim()).filter(t => t),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      setMessage(res.data.message || 'Subject created successfully!');
      setSubjectName('');
      setStartDate('');
      setEndDate('');
      setTopics('');
    } catch (err) {
      console.error('Error:', err.response?.data || err.message);

      if (err.response?.status === 401 || err.response?.status === 403) {
        alert('Your session has expired. Please login again.');
        localStorage.removeItem('token');
        localStorage.removeItem('email');
        window.location.href = '/login';
      } else {
        alert(err.response?.data?.message || 'Error adding subject');
      }

      setMessage(err.response?.data?.message || 'Error creating subject');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex justify-center items-center p-4 bg-black"
      style={{
        backgroundImage:
          "url('https://wallpapers.com/images/featured/high-resolution-blue-background-g09nt3i1k5w4dpc1.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-lg animate-fade-in">
        <h2 className="text-3xl font-bold text-blue-800 text-center mb-6">
          Add New Subject
        </h2>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="relative">
            <FaBook className="absolute left-3 top-3 text-gray-400" />
            <input
              value={subjectName}
              onChange={(e) => setSubjectName(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Subject Name"
              required
            />
          </div>

          <div className="flex gap-4">
            <div className="relative w-1/2">
              <FaCalendarAlt className="absolute left-3 top-3 text-gray-400" />
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div className="relative w-1/2">
              <FaCalendarAlt className="absolute left-3 top-3 text-gray-400" />
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>

          <div className="relative">
            <FaListUl className="absolute left-3 top-3 text-gray-400 mt-2" />
            <textarea
              value={topics}
              onChange={(e) => setTopics(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Topics (comma separated)"
              rows="4"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-lg font-semibold transition duration-300"
          >
            {loading ? 'Creating...' : ' Create Subject'}
          </button>
        </form>

        {message && (
          <p className="text-center text-sm text-gray-600 mt-4">{message}</p>
        )}

        <p className="text-center text-sm text-gray-500 mt-6">
          Organize your subjects smartly and stay productive 
        </p>
      </div>
    </div>
  );
};

export default AddSubject;
