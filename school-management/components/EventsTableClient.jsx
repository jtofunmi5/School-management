"use client";

import Table from "@/components/Table";
import Pagination from "@/components/Pagination";
import FormModal from "@/components/FormModal";

const formatDate = (value) => {
  if (!value) return "";
  return new Intl.DateTimeFormat("en-US", { dateStyle: "medium" }).format(
    new Date(value)
  );
};

const formatTime = (value) => {
  if (!value) return "";
  return new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
};

const baseColumns = [
  {
    header: "Title",
    accessor: "title",
  },
  {
    header: "Class",
    accessor: "class",
    className: "hidden md:table-cell",
    cell: (item) => <span>{item.class?.name ?? "General"}</span>,
  },
  {
    header: "Date",
    accessor: "startTime",
    className: "hidden lg:table-cell",
    cell: (item) => <span>{formatDate(item.startTime)}</span>,
  },
  {
    header: "Start Time",
    accessor: "start",
    className: "hidden lg:table-cell",
    cell: (item) => <span>{formatTime(item.startTime)}</span>,
  },
  {
    header: "End Time",
    accessor: "endTime",
    className: "hidden lg:table-cell",
    cell: (item) => <span>{formatTime(item.endTime)}</span>,
  },
];

export default function EventsTableClient({ data, count, page, role }) {
  const allColumns = [
    ...baseColumns,
    ...(role === "admin"
      ? [
          {
            header: "Actions",
            accessor: "action",
            cell: (item) => (
              <div className="flex items-center gap-2">
                <FormModal table="event" type="update" data={item} />
                <FormModal table="event" type="delete" id={item.id} />
              </div>
            ),
          },
        ]
      : []),
  ];

  return (
    <>
      <div className="w-full overflow-x-auto min-w-0">
        <Table columns={allColumns} data={data} />
      </div>
      <Pagination page={page} count={count} />
    </>
  );
}
