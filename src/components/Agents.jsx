"use client";

import { motion } from "framer-motion";
import {
  FaUserTie,
  FaSearch,
  FaLightbulb,
  FaBriefcase,
  FaTasks,
} from "react-icons/fa";

export default function Agents() {
  const agents = [
    {
      icon: <FaUserTie className="text-5xl text-blue-600" />,
      name: "Raahbar",
      role: "Main Coach & Motivator",
    },
    {
      icon: <FaSearch className="text-5xl text-green-600" />,
      name: "Opportunity Scout",
      role: "Jobs, Internships & Scholarships",
    },
    {
      icon: <FaLightbulb className="text-5xl text-yellow-500" />,
      name: "Project Forge",
      role: "Social Impact Project Generator",
    },
    {
      icon: <FaBriefcase className="text-5xl text-purple-600" />,
      name: "Brand Builder",
      role: "LinkedIn & Portfolio Expert",
    },
    {
      icon: <FaTasks className="text-5xl text-pink-600" />,
      name: "Accountability Partner",
      role: "Weekly Progress Tracking",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center">
          Meet Your AI Team
        </h2>

        <p className="text-center text-gray-600 mt-4 text-lg">
          Five intelligent AI agents working together for your success.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {agents.map((agent, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -10 }}
              className="bg-gradient-to-br from-white to-blue-50 rounded-3xl shadow-xl p-8 border"
            >
              <div className="mb-6">
                {agent.icon}
              </div>

              <h3 className="text-2xl font-bold">
                {agent.name}
              </h3>

              <p className="mt-3 text-gray-600">
                {agent.role}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}