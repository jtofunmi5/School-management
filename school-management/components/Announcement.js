import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import prisma from "@/lib/prisma";

const COLORS = [
  "bg-amber-50 border-l-4 border-amber-500",
  "bg-sky-50 border-l-4 border-sky-500",
  "bg-purple-50 border-l-4 border-purple-500",
];

const formatDate = (value) => {
  if (!value) return "";
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(value));
};

const Announcement = async ({ items }) => {
  const announcements =
    items ??
    (await prisma.announcement.findMany({
      take: 3,
      orderBy: { date: "desc" },
    }));

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xl font-bold px-1">Announcements</h2>
      {announcements.length === 0 ? (
        <p className="text-sm text-gray-400 px-1">No announcements yet.</p>
      ) : (
        announcements.map((item, idx) => (
          <Card key={item.id} className={`${COLORS[idx % COLORS.length]} shadow-sm`}>
            <CardHeader className="p-4 pb-2 flex flex-row items-center justify-between space-y-0 gap-2">
              <CardTitle className="text-lg font-semibold">
                {item.title}
              </CardTitle>
              <span className="text-xs text-gray-500 bg-white px-2 py-1 rounded border shrink-0">
                {formatDate(item.date)}
              </span>
            </CardHeader>
            <CardContent className="p-4 pt-0 text-sm text-gray-600">
              <p>{item.description}</p>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
};

export default Announcement;
