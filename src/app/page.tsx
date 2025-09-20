"use client"; // This is necessary for client-side interactivity if you were to add it

import React from 'react';

// Sample student data
const students = [
  { id: 1, name: 'Alice Smith', age: 15, grade: '10th' },
  { id: 2, name: 'Bob Johnson', age: 16, grade: '11th' },
  { id: 3, name: 'Charlie Brown', age: 14, grade: '9th' },
  { id: 4, name: 'Diana Miller', age: 17, grade: '12th' },
  { id: 5, name: 'Eve Davis', age: 15, grade: '10th' },
  { id: 6, name: 'Frank White', age: 16, grade: '11th' },
];

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 p-8 sm:p-12 font-sans">
      {/* Header Section */}
      <header className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-indigo-800 tracking-tight leading-tight mb-4">
          <span className="block">Student Enrollment Dashboard</span>
        </h1>
        <p className="text-xl text-indigo-600 font-light">
          Comprehensive overview of active student records.
        </p>
      </header>

      {/* Main Content Card */}
      <main className="bg-white shadow-xl rounded-2xl p-6 sm:p-10 max-w-4xl mx-auto ring-1 ring-indigo-200/50">
        <h2 className="text-3xl font-bold text-indigo-700 mb-6 border-b pb-4 border-indigo-100">
          Enrolled Students ({students.length})
        </h2>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  ID
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Name
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Age
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Grade
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {students.map(student => (
                <tr key={student.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {student.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                    {student.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                    {student.age}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                    {student.grade}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      {/* Footer Section */}
      <footer className="text-center text-gray-600 mt-16 text-sm">
        &copy; {new Date().getFullYear()} School Management System. All rights reserved.
      </footer>
    </div>
  );
};

export default HomePage;