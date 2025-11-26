import React from 'react';
import { subscriptionPlans } from '../data/dataModels';

const Dashboard = ({ user, university, course, subscription, onLogout }) => {
  const plan = subscriptionPlans.find((planOption) => planOption.id === subscription?.id);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center space-y-3">
          <p className="text-xl font-semibold text-gray-900">You need to sign in first.</p>
          <p className="text-gray-500">Return to the login page to access your dashboard.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-5xl mx-auto space-y-8">
        <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-sm text-gray-500 uppercase tracking-wide">Dashboard</p>
            <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user.name}</h1>
            <p className="text-gray-600 mt-1">{user.email}</p>
          </div>
          <button
            onClick={onLogout}
            className="self-start rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
          >
            Logout
          </button>
        </header>

        <section className="grid gap-6 md:grid-cols-3">
          <InfoCard title="Role" value={user.role || 'student'} />
          <InfoCard title="University" value={university?.name || 'Not selected'} />
          <InfoCard title="Course" value={course?.name || 'Not selected'} />
        </section>

        <section className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">Subscription</h2>
            {plan && (
              <span className="text-sm font-medium text-green-600 bg-green-50 px-3 py-1 rounded-full">
                Active
              </span>
            )}
          </div>

          {plan ? (
            <div>
              <p className="text-lg font-semibold text-gray-900">{plan.name}</p>
              <p className="text-gray-600">{plan.features.slice(0, 3).join(' · ')}...</p>
              <p className="text-2xl font-bold text-blue-600 mt-2">
                £{plan.price}
                <span className="text-base font-normal text-gray-500"> / {plan.interval}</span>
              </p>
            </div>
          ) : (
            <p className="text-gray-500">No active plan yet. Select one from the subscription flow.</p>
          )}
        </section>
      </div>
    </div>
  );
};

const InfoCard = ({ title, value }) => (
  <div className="bg-white border border-gray-200 rounded-2xl p-4">
    <p className="text-sm text-gray-500 uppercase tracking-wide">{title}</p>
    <p className="text-xl font-semibold text-gray-900 mt-2">{value}</p>
  </div>
);

export default Dashboard;

