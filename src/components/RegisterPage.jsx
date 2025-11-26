import React, { useState } from 'react';
import { universities, courses } from '../data/dataModels';

const RegisterPage = ({ onRegister }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    universityId: universities[0]?.id || '',
    courseId: courses[0]?.id || ''
  });

  const [error, setError] = useState('');

  const availableCourses = courses.filter(
    (course) => !formData.universityId || course.universityId === formData.universityId
  );

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formData.name || !formData.email) {
      setError('Name and email are required.');
      return;
    }
    const payload = {
      id: `${formData.email.toLowerCase()}-${Date.now()}`,
      name: formData.name,
      email: formData.email.toLowerCase(),
      role: 'student',
      universityId: formData.universityId || null,
      courseId: formData.courseId || null,
      createdAt: new Date().toISOString()
    };
    onRegister?.(payload);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8 space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Create your StudyHub account</h1>
          <p className="text-gray-500 mt-2">Register and unlock tailored course materials instantly.</p>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {error && (
            <div className="rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </div>
          )}

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Ada Lovelace"
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="student@university.ac.uk"
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">University</label>
              <select
                name="universityId"
                value={formData.universityId}
                onChange={(e) => {
                  const selectedUniversity = e.target.value;
                  const firstCourseForUniversity = courses.find(
                    (course) => course.universityId === selectedUniversity
                  );
                  setFormData((current) => ({
                    ...current,
                    universityId: selectedUniversity,
                    courseId: firstCourseForUniversity?.id || current.courseId
                  }));
                }}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
              >
                {universities.map((university) => (
                  <option key={university.id} value={university.id}>
                    {university.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Course</label>
              <select
                name="courseId"
                value={formData.courseId}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
              >
                {availableCourses.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-green-600 py-3 text-white font-semibold hover:bg-green-700 transition"
          >
            Create account
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;

