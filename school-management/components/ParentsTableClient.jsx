"use client";

import Table from "@/components/Table";
import Pagination from "@/components/Pagination";
import FormModal from "@/components/FormModal";

const baseColumns = [
  {
    header: "Info",
    accessor: "name",
    cell: (item) => (
      <div className="flex items-center gap-3">
        <div className="flex flex-col">
          <span className="font-semibold">
            {item.name} {item.surname}
          </span>
          <span className="text-xs text-gray-500">{item.email}</span>
        </div>
      </div>
    ),
  },
  {
    header: "Parent ID",
    accessor: "username",
    className: "hidden md:table-cell",
  },
  {
    header: "Students",
    accessor: "students",
    cell: (item) => (
      <span>
        {Array.isArray(item.students)
          ? item.students.map((s) => `${s.name} ${s.surname}`).join(", ")
          : ""}
      </span>
    ),
  },
  {
    header: "Phone",
    accessor: "phone",
    className: "hidden lg:table-cell",
  },
  {
    header: "Address",
    accessor: "address",
    className: "hidden lg:table-cell",
  },
];

export default function ParentsTableClient({ data, count, page, role }) {
  const allColumns = [
    ...baseColumns,
    ...(role === "admin"
      ? [
          {
            header: "Actions",
            accessor: "action",
            cell: (item) => (
              <div className="flex items-center gap-2">
                <FormModal table="parent" type="update" data={item} />
                <FormModal table="parent" type="delete" id={item.id} />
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
