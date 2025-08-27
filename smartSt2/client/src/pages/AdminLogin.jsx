import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaLock, FaUserAlt } from 'react-icons/fa';
import API from '../services/api';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data } = await API.post('/admin/login', { email, password });
      localStorage.setItem('adminToken', data.token);
      localStorage.setItem('adminEmail', data.email);
      navigate('/adminpanel');
    } catch (error) {
      if (error.response) alert(error.response.data.message || 'Login failed');
      else if (error.request) alert('Cannot connect to server. Check backend.');
      else alert('Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="flex justify-center items-center h-screen bg-black bg-opacity-70 relative"
      style={{
        backgroundImage: `url('https://as2.ftcdn.net/jpg/02/76/69/57/1000_F_276695760_6tzx5O9A6C60SmvRzuwEO51h3syyPEmM.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>

      <form
        onSubmit={handleSubmit}
        className="relative bg-white p-10 rounded-xl shadow-2xl w-full max-w-md animate-fade-in"
      >
        <h2 className="text-4xl font-extrabold text-blue-700 text-center mb-8">
          Admin Login
        </h2>
        <p className="mb-6 text-center text-gray-600">
          Please log in to access the admin panel.
        </p>

        <div className="mb-4 relative">
          <FaUserAlt className="absolute left-3 top-3 text-gray-400" />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div className="mb-6 relative">
          <FaLock className="absolute left-3 top-3 text-gray-400" />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-lg font-semibold transition duration-300 ${
            loading ? 'opacity-70 cursor-not-allowed' : ''
          }`}
        >
          {loading ? 'Signing In...' : 'Sign In'}
        </button>

        <div className="mt-6 text-center text-sm text-gray-600">
          <Link to="/" className="text-blue-700 font-medium hover:underline">
            Back to User Login
          </Link>
        </div>

        <p className="mt-6 text-center text-xs text-gray-400">
          Made by Smart Scheduler Team
        </p>
      </form>
    </div>
  );
};

export default AdminLogin;
