"use client";

import Table from "@/components/Table";
import Pagination from "@/components/Pagination";
import FormModal from "@/components/FormModal";

const baseColumns = [
  {
    header: "Class Name",
    accessor: "name",
  },
  {
    header: "Capacity",
    accessor: "capacity",
    className: "hidden md:table-cell",
  },
  {
    header: "Grade",
    accessor: "grade",
    className: "hidden md:table-cell",
    cell: (item) => <span>{item.grade?.level ?? ""}</span>,
  },
  {
    header: "Supervisor",
    accessor: "supervisor",
    className: "hidden md:table-cell",
    cell: (item) => (
      <span>
        {item.supervisor
          ? `${item.supervisor.name} ${item.supervisor.surname}`
          : "Unassigned"}
      </span>
    ),
  },
];

export default function ClassesTableClient({ data, count, page, role }) {
  const allColumns = [
    ...baseColumns,
    ...(role === "admin"
      ? [
          {
            header: "Actions",
            accessor: "action",
            cell: (item) => (
              <div className="flex items-center gap-2">
                <FormModal table="class" type="update" data={item} />
                <FormModal table="class" type="delete" id={item.id} />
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
