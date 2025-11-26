import React, { useState } from 'react';
import { adminUsers } from '../data/dataModels';

const AdminLogin = ({ onLogin }) => {
  const [email, setEmail] = useState(adminUsers[0]?.email || '');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const admin = adminUsers.find(
      (adminUser) => adminUser.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (!admin) {
      setError('No admin found for that email. Use one of the seeded accounts below.');
      return;
    }

    setError('');
    onLogin?.(admin);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="max-w-3xl w-full grid gap-6 md:grid-cols-2">
        <div className="bg-white rounded-2xl shadow p-8 space-y-5">
          <div>
            <p className="text-sm uppercase tracking-wide text-blue-600 font-semibold">Admin</p>
            <h1 className="text-3xl font-bold text-gray-900 mt-1">StudyHub Control Center</h1>
            <p className="text-gray-600 mt-2">
              Use one of the seeded admin accounts to unlock the full admin experience instantly.
            </p>
          </div>

          <div className="space-y-3">
            {adminUsers.map((admin) => (
              <button
                key={admin.id}
                type="button"
                onClick={() => onLogin?.(admin)}
                className="w-full flex flex-col rounded-xl border border-gray-200 px-4 py-3 text-left hover:border-blue-400 transition"
              >
                <span className="text-sm font-medium text-gray-900">{admin.name}</span>
                <span className="text-xs text-gray-500">{admin.email}</span>
                <span className="text-xs text-blue-600 mt-1 capitalize">{admin.role.replace('_', ' ')}</span>
              </button>
            ))}
          </div>
        </div>

        <form className="bg-white rounded-2xl shadow p-8 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Admin email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@studyhub.com"
              className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
            />
          </div>

          {error && (
            <div className="rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 py-3 text-white font-semibold hover:bg-blue-700 transition"
          >
            Login as admin
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;

