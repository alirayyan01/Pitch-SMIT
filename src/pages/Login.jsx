import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail } from 'lucide-react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebaseConfig'; // ✅ import Firebase auth

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      // ✅ Login user with Firebase Auth
      await signInWithEmailAndPassword(auth, email, password);
      alert("✅ Login successful!");
      nav('/'); // redirect to home page
    } catch (err) {
      console.error("Firebase Login Error:", err);
      if (err.code === 'auth/invalid-credential') setError('Invalid email or password');
      else setError(err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow-2xl p-8">
      <h2 className="text-2xl font-bold mb-6 text-center">Welcome back</h2>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="text-sm font-medium">Email</label>
          <div className="mt-1 relative">
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 border rounded-lg pr-10 focus:outline-none focus:ring-2 focus:ring-purple-300"
            />
            <Mail className="w-4 h-4 absolute right-3 top-3 text-gray-400" />
          </div>
        </div>
        <div>
          <label className="text-sm font-medium">Password</label>
          <div className="mt-1 relative">
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 border rounded-lg pr-10 focus:outline-none focus:ring-2 focus:ring-purple-300"
            />
            <Lock className="w-4 h-4 absolute right-3 top-3 text-gray-400" />
          </div>
        </div>

        {error && (
          <p className="text-red-500 text-sm text-center">{error}</p>
        )}

        <button
          type="submit"
          className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-lg font-semibold"
        >
          Login
        </button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-sm">
          Don't have an account?{" "}
          <Link to="/signup" className="text-purple-600 font-semibold">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
