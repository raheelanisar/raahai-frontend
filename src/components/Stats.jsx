"use client";

import { motion } from "framer-motion";

export default function Stats() {
  const stats = [
    {
      number: "5",
      title: "AI Agents",
    },
    {
      number: "90",
      title: "Days Journey",
    },
    {
      number: "24/7",
      title: "AI Support",
    },
    {
      number: "100%",
      title: "Personalized",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8">

        {stats.map((item, index) => (

          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="bg-white rounded-2xl shadow-lg p-8 text-center border"
          >

            <h2 className="text-5xl font-bold text-blue-600">
              {item.number}
            </h2>

            <p className="mt-4 text-gray-600">
              {item.title}
            </p>

          </motion.div>

        ))}

      </div>
    </section>
  );
}