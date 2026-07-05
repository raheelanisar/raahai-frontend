"use client";

import { FaWallet, FaChartLine, FaArrowUp, FaArrowDown } from "react-icons/fa";
import Sidebar from "@/components/Sidebar";

export default function PortfolioPage() {
  const stats = [
    { label: "Total Investment", value: "Rs. 250,000", color: "text-blue-600" },
    { label: "Current Value", value: "Rs. 312,500", color: "text-green-600" },
    { label: "Total Profit", value: "+ Rs. 62,500", color: "text-purple-600" },
  ];

  const holdings = [
    { name: "PSX - OGDC", type: "Stock", amount: "Rs. 80,000", change: "+8.2%", positive: true },
    { name: "Gold (Sona)", type: "Commodity", amount: "Rs. 60,000", change: "+3.5%", positive: true },
    { name: "Meezan Bank Fund", type: "Mutual Fund", amount: "Rs. 70,000", change: "-1.2%", positive: false },
    { name: "Crypto - Bitcoin", type: "Crypto", amount: "Rs. 40,000", change: "+12.7%", positive: true },
    { name: "PSX - HBL", type: "Stock", amount: "Rs. 62,500", change: "-2.4%", positive: false },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 p-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold">📊 My Portfolio</h1>
          <p className="text-gray-500 text-sm mt-1">
            Your complete investment overview
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"
            >
              <p className="text-sm text-gray-500">{stat.label}</p>
              <p className={`text-2xl font-bold mt-2 ${stat.color}`}>
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Holdings List */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold mb-4">Your Holdings</h2>

          <div className="space-y-3">
            {holdings.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between bg-gray-50 border border-gray-100 rounded-xl p-4 hover:bg-gray-100 transition-colors"
              >
                <div>
                  <p className="font-medium text-gray-800">{item.name}</p>
                  <p className="text-xs text-gray-500">{item.type}</p>
                </div>

                <div className="text-right">
                  <p className="font-medium text-gray-800">{item.amount}</p>
                  <p
                    className={`text-xs flex items-center gap-1 justify-end ${
                      item.positive ? "text-green-600" : "text-red-500"
                    }`}
                  >
                    {item.positive ? <FaArrowUp size={10} /> : <FaArrowDown size={10} />}
                    {item.change}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}