"use client";

import React from "react";
import Link from "next/link";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const DEFAULT_DATA = [
  { name: "Mon", present: 0, absent: 0 },
  { name: "Tue", present: 0, absent: 0 },
  { name: "Wed", present: 0, absent: 0 },
  { name: "Thu", present: 0, absent: 0 },
  { name: "Fri", present: 0, absent: 0 },
];

export default function AttendanceChart({ data = DEFAULT_DATA }) {
  return (
    <div className="bg-white rounded-xl p-4 h-full flex flex-col justify-between shadow-sm border border-gray-100">
      <div className="flex justify-between items-center">
        <h1 className="text-lg font-semibold text-gray-800">Attendance</h1>
        <Link
          href="/list/attendance"
          title="View attendance"
          className="text-gray-400 hover:text-gray-600 cursor-pointer text-xl font-bold transition-colors"
        >
          •••
        </Link>
      </div>

      <div className="w-full h-[250px] mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart width={500} height={300} data={data} barSize={20}>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#ddd"
            />
            <XAxis
              dataKey="name"
              axisLine={false}
              tick={{ fill: "#d1d5db" }}
              tickLine={false}
            />
            <YAxis
              axisLine={false}
              allowDecimals={false}
              tick={{ fill: "#d1d5db" }}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{ borderRadius: "10px", borderColor: "lightgray" }}
            />
            <Legend
              align="left"
              verticalAlign="top"
              wrapperStyle={{ paddingTop: "10px", paddingBottom: "25px" }}
            />
            <Bar
              dataKey="present"
              fill="#FAE27C"
              legendType="circle"
              radius={[10, 10, 0, 0]}
            />
            <Bar
              dataKey="absent"
              fill="#C3EBFA"
              legendType="circle"
              radius={[10, 10, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
