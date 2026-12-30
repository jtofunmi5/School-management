"use client";

import React from "react";
import Link from "next/link";
import { ResponsiveContainer, RadialBarChart, RadialBar } from "recharts";
import { Users } from "lucide-react";

export default function RoleRadialChart({ boys = 0, girls = 0 }) {
  const total = boys + girls;
  const boysPercent = total > 0 ? Math.round((boys / total) * 100) : 0;
  const girlsPercent = total > 0 ? Math.round((girls / total) * 100) : 0;

  const data = [
    { name: "Total", count: total || 1, fill: "#04A777" },
    { name: "Girls", count: girls, fill: "#FAE27C" },
    { name: "Boys", count: boys, fill: "#C3EBFA" },
  ];

  return (
    <div className="bg-white p-4 rounded-xl w-full h-full flex flex-col justify-between shadow-sm border border-gray-100">
      <div className="flex justify-between items-center">
        <h1 className="text-lg font-semibold text-gray-800">Students</h1>
        <Link
          href="/list/students"
          title="View all students"
          className="text-gray-400 hover:text-gray-600 cursor-pointer text-xl font-bold transition-colors"
        >
          •••
        </Link>
      </div>

      <div className="relative w-full h-[220px] flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            cx="50%"
            cy="50%"
            innerRadius="40%"
            outerRadius="100%"
            barSize={24}
            data={data}
            startAngle={90}
            endAngle={-270}
          >
            <RadialBar
              background={{ fill: "#F3F4F6" }}
              dataKey="count"
              cornerRadius={10}
            />
          </RadialBarChart>
        </ResponsiveContainer>

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <Users className="w-8 h-8 text-sky-500" />
        </div>
      </div>

      <div className="flex justify-center gap-12 pt-2 border-t border-gray-50">
        <div className="flex flex-col items-center">
          <div className="w-4 h-4 rounded-full bg-[#C3EBFA] mb-1" />
          <h2 className="text-sm font-bold text-gray-800">
            {boys.toLocaleString()}
          </h2>
          <p className="text-xs text-gray-400">Boys ({boysPercent}%)</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-4 h-4 rounded-full bg-[#FAE27C] mb-1" />
          <h2 className="text-sm font-bold text-gray-800">
            {girls.toLocaleString()}
          </h2>
          <p className="text-xs text-gray-400">Girls ({girlsPercent}%)</p>
        </div>
      </div>
    </div>
  );
}
