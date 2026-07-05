"use client";

import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1">

        {/* Topbar */}
        <Topbar />

        {/* Dashboard Content */}
        <div className="p-8">

          {/* Welcome */}
          <h1 className="text-4xl font-bold">
            Welcome Back 👋
          </h1>

          <p className="text-gray-600 mt-2">
            Let's continue your leadership journey.
          </p>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-gray-500 text-lg">
                Leadership Score
              </h2>

              <h1 className="text-4xl font-bold text-blue-600 mt-4">
                85%
              </h1>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-gray-500 text-lg">
                Roadmap Progress
              </h2>

              <h1 className="text-4xl font-bold text-green-600 mt-4">
                30%
              </h1>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-gray-500 text-lg">
                Completed Tasks
              </h2>

              <h1 className="text-4xl font-bold text-purple-600 mt-4">
                12
              </h1>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-gray-500 text-lg">
                Achievements
              </h2>

              <h1 className="text-4xl font-bold text-orange-500 mt-4">
                5
              </h1>
            </div>

          </div>

          {/* Progress + Quick Actions */}
          <div className="grid lg:grid-cols-2 gap-8 mt-10">

            {/* Progress Card */}
            <div className="bg-white rounded-2xl shadow-lg p-8">

              <h2 className="text-2xl font-bold">
                Leadership Journey
              </h2>

              <p className="text-gray-500 mt-2">
                Overall Progress
              </p>

              <div className="w-full bg-gray-200 rounded-full h-4 mt-6">

                <div className="bg-blue-600 h-4 rounded-full w-[30%]"></div>

              </div>

              <p className="mt-3 font-semibold text-blue-600">
                30% Completed
              </p>

            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-2xl shadow-lg p-8">

              <h2 className="text-2xl font-bold mb-6">
                Quick Actions
              </h2>

              <div className="grid grid-cols-2 gap-4">

                <button className="bg-blue-600 text-white py-4 rounded-xl hover:bg-blue-700">
                  AI Chat
                </button>

                <button className="bg-green-600 text-white py-4 rounded-xl hover:bg-green-700">
                  Start Roadmap
                </button>

                <button className="bg-purple-600 text-white py-4 rounded-xl hover:bg-purple-700">
                  Portfolio
                </button>

                <button className="bg-orange-500 text-white py-4 rounded-xl hover:bg-orange-600">
                  Assessment
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}