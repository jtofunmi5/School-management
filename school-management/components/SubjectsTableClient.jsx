"use client";

import Table from "@/components/Table";
import Pagination from "@/components/Pagination";
import FormModal from "@/components/FormModal";

const baseColumns = [
  {
    header: "Subject",
    accessor: "name",
  },
  {
    header: "ID",
    accessor: "id",
    className: "hidden md:table-cell",
  },
  {
    header: "Teachers",
    accessor: "teachers",
    className: "hidden md:table-cell",
    cell: (item) => (
      <span>
        {Array.isArray(item.teachers)
          ? item.teachers.map((t) => `${t.name} ${t.surname}`).join(", ")
          : ""}
      </span>
    ),
  },
];

export default function SubjectsTableClient({ data, count, page, role }) {
  const allColumns = [
    ...baseColumns,
    ...(role === "admin"
      ? [
          {
            header: "Actions",
            accessor: "action",
            cell: (item) => (
              <div className="flex items-center gap-2">
                <FormModal table="subject" type="update" data={item} />
                <FormModal table="subject" type="delete" id={item.id} />
              </div>
            ),
          },
        ]
      : []),
  ];

  return (
    <>
      <Table columns={allColumns} data={data} />
      <Pagination page={page} count={count} />
    </>
  );
}
