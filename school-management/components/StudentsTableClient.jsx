"use client";

import Link from "next/link";
import Table from "@/components/Table";
import Pagination from "@/components/Pagination";
import FormModal from "@/components/FormModal";

const baseColumns = [
  {
    header: "Info",
    accessor: "name",
    cell: (item) => (
      <div className="flex items-center gap-3">
        <img
          src={item.img || "/avatar.png"}
          alt=""
          className="w-10 h-10 rounded-full object-cover"
        />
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
    header: "Student ID",
    accessor: "username",
    className: "hidden md:table-cell",
  },
  {
    header: "Grade",
    accessor: "grade",
    className: "hidden md:table-cell",
    cell: (item) => <span>{item.grade?.level ?? ""}</span>,
  },
  {
    header: "Parent",
    accessor: "parent",
    className: "hidden lg:table-cell",
    cell: (item) => (
      <span>
        {item.parent ? `${item.parent.name} ${item.parent.surname}` : ""}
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
  {
    header: "Class",
    accessor: "class",
    className: "hidden lg:table-cell",
    cell: (item) => <span>{item.class?.name ?? ""}</span>,
  },
];

export default function StudentsTableClient({ data, count, page, role }) {
  const allColumns = [
    ...baseColumns,
    {
      header: "Actions",
      accessor: "action",
      cell: (item) => (
        <div className="flex items-center gap-2">
          <Link href={`/list/students/${item.id}`}>
            <button
              type="button"
              className="w-7 h-7 flex items-center justify-center rounded-full bg-lamaSky cursor-pointer"
            >
              <img src="/view.png" alt="" width={16} height={16} />
            </button>
          </Link>
          {role === "admin" && (
            <>
              <FormModal table="student" type="update" data={item} />
              <FormModal table="student" type="delete" id={item.id} />
            </>
          )}
        </div>
      ),
    },
  ];

  return (
    <>
      <Table columns={allColumns} data={data} />
      <Pagination page={page} count={count} />
    </>
  );
}
