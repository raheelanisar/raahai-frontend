"use client";

import { FaGoogle } from "react-icons/fa";

export default function LoginPage() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">

      {/* Left Side */}
      <div className="hidden lg:flex flex-col justify-center items-center bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-10">

        <h1 className="text-6xl font-bold">
          RaahAI
        </h1>

        <p className="mt-6 text-xl text-center max-w-md">
          Confused Student se Confident Youth Leader banane wala
          AI Co-Pilot.
        </p>

        <div className="mt-10 text-8xl">
          🤖
        </div>

      </div>

      {/* Right Side */}

      <div className="flex justify-center items-center bg-gray-50">

        <div className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-md">

          <h2 className="text-4xl font-bold text-center">
            Welcome Back
          </h2>

          <p className="text-gray-500 text-center mt-2">
            Login to continue
          </p>

          <input
            type="email"
            placeholder="Email Address"
            className="w-full mt-8 p-4 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full mt-5 p-4 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-xl font-bold">
            Login
          </button>

          <div className="text-center mt-6 text-gray-500">
            OR
          </div>

          <button className="w-full mt-6 border p-4 rounded-xl flex items-center justify-center gap-3 hover:bg-gray-100">

            <FaGoogle />

            Continue with Google

          </button>

        </div>

      </div>

    </div>
  );
}