"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-100 py-24 px-6">

      {/* Background Glow */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300 opacity-20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-300 opacity-20 blur-3xl rounded-full"></div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
            🚀 AI Leadership Platform
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold mt-8 leading-tight">
            Confused Student
            <br />
            <span className="text-blue-600">
              to Confident
            </span>
            <br />
            Youth Leader
          </h1>

          <p className="mt-8 text-base md:text-lg text-gray-600 max-w-xl">
            Build leadership skills, discover opportunities,
            create impactful projects, and grow your career
            with the help of intelligent AI agents.
          </p>

          <div className="flex flex-wrap gap-5 mt-10">

            <button className="bg-blue-600 hover:bg-blue-700 text-white px-7 py-4 rounded-xl transition duration-300">
              Get Started
            </button>

            <button className="border border-gray-300 px-7 py-4 rounded-xl hover:bg-white transition duration-300">
              Watch Demo
            </button>

          </div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center mt-10 lg:mt-0"
        >
          <div className="w-72 h-72 md:w-96 md:h-96 rounded-full bg-blue-500/10 flex items-center justify-center shadow-2xl">

            <div className="text-7xl md:text-8xl animate-bounce">
              🤖
            </div>

          </div>
        </motion.div>

      </div>

    </section>
  );
}