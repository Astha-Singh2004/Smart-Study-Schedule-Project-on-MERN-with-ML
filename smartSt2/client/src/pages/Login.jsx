import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaLock, FaUserAlt } from 'react-icons/fa';
import API from '../services/api';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data } = await API.post('/auth/login', { email, password });
      if (data.role && data.role === 'admin') {
        alert('Admins must log in through the Admin Login page.');
        setLoading(false);
        return;
      }
      localStorage.setItem('token', data.token);
      localStorage.setItem('email', data.email);

      navigate('/dashboard');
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
      className="flex justify-center items-center h-screen bg-black sm:bg-cover sm:bg-center bg-contain h-full"
      style={{
        backgroundImage:
          "url('https://i0.wp.com/www.examcalc.com/wp-content/uploads/2025/05/12-1.jpg?w=1536&ssl=1')",
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="bg-white bg-opacity-90 md:p-10 p-2 m-10 rounded-xl shadow-2xl w-full max-w-md animate-fade-in mt-40 sm:mt-40"
      >
        <h2 className="text-4xl font-extrabold text-blue-900 text-center mb-8">
          Welcome Back!
        </h2>
        <p className="mb-6 text-center text-gray-600">
          Please log in to continue managing your study schedule.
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
          <p>
            Don’t have an account?{' '}
            <Link
              to="/register"
              className="text-blue-700 font-medium hover:underline"
            >
              Create one
            </Link>
          </p>
        </div>

        <div className="mt-4 text-center text-sm text-gray-600">
          <p>
            Admin?{' '}
            <Link
              to="/admin"
              className="text-blue-700 font-medium hover:underline"
            >
              Sign In Admin
            </Link>
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-gray-400">
          Made with  by Smart Scheduler Team
        </p>
      </form>
    </div>
  );
};

export default Login;
