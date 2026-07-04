"use client";

import { motion } from "framer-motion";
import {
  FaMicrophoneAlt,
  FaBrain,
  FaMapMarkedAlt,
  FaRobot,
} from "react-icons/fa";

export default function Features() {
  const features = [
    {
      icon: <FaMicrophoneAlt className="text-5xl text-blue-600" />,
      title: "Voice AI",
      description:
        "Talk naturally with RaahAI in Urdu and English using voice.",
    },
    {
      icon: <FaBrain className="text-5xl text-purple-600" />,
      title: "Leadership Assessment",
      description:
        "Understand your personality, strengths, and leadership style.",
    },
    {
      icon: <FaMapMarkedAlt className="text-5xl text-green-600" />,
      title: "90-Day Roadmap",
      description:
        "Receive a personalized journey with milestones and achievements.",
    },
    {
      icon: <FaRobot className="text-5xl text-pink-600" />,
      title: "Multi-Agent AI",
      description:
        "Five AI agents collaborate together to guide your success.",
    },
  ];

  return (
    <section className="py-24 bg-gray-50">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center">
          Why Choose RaahAI?
        </h2>

        <p className="text-center text-gray-600 mt-4 text-lg">
          Everything you need to become a confident youth leader.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          {features.map((feature, index) => (

            <motion.div
              key={index}
              whileHover={{
                scale: 1.05,
                y: -10,
              }}
              className="bg-white rounded-3xl shadow-lg p-8 text-center"
            >

              <div className="flex justify-center mb-6">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {feature.title}
              </h3>

              <p className="text-gray-600">
                {feature.description}
              </p>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}