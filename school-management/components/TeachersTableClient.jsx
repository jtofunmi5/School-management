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
          <span className="font-semibold">{item.name}</span>
          <span className="text-xs text-gray-500">{item.email}</span>
        </div>
      </div>
    ),
  },
  {
    header: "Teacher ID",
    accessor: "username",
    className: "hidden md:table-cell",
  },
  {
    header: "Subjects",
    accessor: "subjects",
    className: "hidden md:table-cell",
    cell: (item) => (
      <span>
        {Array.isArray(item.subjects)
          ? item.subjects.map((subject) => subject.name).join(", ")
          : ""}
      </span>
    ),
  },
  {
    header: "Classes",
    accessor: "classes",
    className: "hidden md:table-cell",
    cell: (item) => (
      <span>
        {Array.isArray(item.classes)
          ? item.classes.map((classItem) => classItem.name).join(", ")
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

export default function TeachersTableClient({ data, count, page, role }) {
  const allColumns = [
    ...baseColumns,
    ...(role === "admin"
      ? [
          {
            header: "Actions",
            accessor: "action",
            cell: (item) => (
              <div className="flex items-center gap-2">
                <Link href={`/list/teachers/${item.id}`}>
                  <button
                    type="button"
                    className="w-7 h-7 flex items-center justify-center rounded-full bg-lamaSky cursor-pointer"
                  >
                    <img src="/view.png" alt="" width={16} height={16} />
                  </button>
                </Link>
                <FormModal table="teacher" type="update" data={item} />
                <FormModal table="teacher" type="delete" id={item.id} />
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