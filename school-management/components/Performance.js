"use client";

import Image from "next/image";
import { PieChart, Pie, ResponsiveContainer } from "recharts";

const Performance = ({ score = null }) => {
  const hasScore = typeof score === "number" && !Number.isNaN(score);
  const clamped = hasScore ? Math.max(0, Math.min(100, score)) : 0;
  const displayScore = hasScore ? (clamped / 10).toFixed(1) : "—";

  const data = [
    { name: "Score", value: clamped, fill: "#C3EBFA" },
    { name: "Remaining", value: 100 - clamped, fill: "#FAE27C" },
  ];

  return (
    <div className="bg-white p-4 rounded-md h-80 relative">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Performance</h1>
        <Image src="/moreDark.png" alt="More options" width={16} height={16} />
      </div>

      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            dataKey="value"
            startAngle={180}
            endAngle={0}
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={70}
          />
        </PieChart>
      </ResponsiveContainer>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
        <h1 className="text-3xl font-bold">{displayScore}</h1>
        <p className="text-xs text-gray-300">of 10 max LTS</p>
      </div>

      <h2 className="font-medium absolute bottom-16 left-0 right-0 m-auto text-center">
        Average Result Score
      </h2>
    </div>
  );
};

export default Performance;
