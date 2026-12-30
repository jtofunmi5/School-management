"use client";

import "react-calendar/dist/Calendar.css";
import { useState } from "react";
import Link from "next/link";
import Calendar from "react-calendar";

export default function EventCalender({ events = [] }) {
  const [value, onChange] = useState(new Date());

  return (
    <div>
      <Calendar onChange={onChange} value={value} />

      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold my-4">Events</h1>
        <Link
          href="/list/events"
          title="View all events"
          className="text-gray-400 hover:text-gray-600 cursor-pointer text-xl font-bold transition-colors"
        >
          •••
        </Link>
      </div>

      <div className="max-h-[350px] overflow-y-auto pr-2 flex flex-col gap-4">
        {events.length === 0 ? (
          <p className="text-sm text-gray-400">No upcoming events.</p>
        ) : (
          events.map((event) => (
            <div
              className="p-5 rounded-md border-2 border-t-4 odd:bg-amber-50/70 odd:border-amber-200 odd:border-t-amber-400 even:bg-blue-50/70 even:border-blue-200 even:border-t-blue-400"
              key={event.id}
            >
              <div className="flex items-center justify-between gap-2">
                <h1 className="font-semibold text-gray-600">{event.title}</h1>
                <span className="text-amber-50 p-1 rounded-xs shrink-0 bg-blue-300 text-xs">
                  {event.time}
                </span>
              </div>
              <p className="mt-2 text-gray-400 text-sm">{event.description}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
