'use client'
import React, { useState } from 'react'
import Searchbar from "@/components/ui/searchbar"
import { FaSortAmountDownAlt } from 'react-icons/fa'
import { MdOutlineSettingsInputComposite } from 'react-icons/md'
import ReactPaginate from 'react-paginate'
import Table from '@/components/Table'
import { parentsData, role } from '@/lib/data'
import FormModal from '@/components/FormModal'

const columns = [
  {
    header: "Info",
    accessor: "name",
    cell: (item) => (
      <div className="flex items-center gap-3">
        {/* <img 
            src={item.photo || '/avatar.png'} 
            alt="" 
            className="w-10 h-10 rounded-full object-cover" 
        /> */}
        <div className="flex flex-col">
          <span className="font-semibold">{item.name}</span>
          <span className="text-xs text-gray-500">{item.email}</span>
        </div>
      </div>
    ),
  },
  {
    header: "Parent ID",
    accessor: "id",
    className: "hidden md:table-cell",
  },
  {
    header: "Students",
    accessor: "students",
    cell: (item) => (
      <span>
        {Array.isArray(item.students) ? item.students.join(", ") : item.students}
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
    header: "Actions",
    accessor: "action",
    cell: (item) => (
      <div className="flex items-center gap-2">
        {role === "admin" && (
          <FormModal table="parent" type="delete" id={item.id} />
        )}
      </div>
    ),
  },
];

const parentsListPage = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortAsc, setSortAsc] = useState(true);
  const [selectedStudent, setSelectedStudent] = useState("ALL");
  const [showFilterMenu, setShowFilterMenu] = useState(false);

  const itemsPerPage = 5;

  const studentOptions = [
    "ALL",
    ...Array.from(
      new Set(
        parentsData.flatMap((p) =>
          Array.isArray(p.students) ? p.students : p.students ? [p.students] : []
        )
      )
    ),
  ];

  const filteredAndSortedData = parentsData
    .filter((item) => {
      const parentStudents = Array.isArray(item.students)
        ? item.students
        : item.students
        ? [item.students]
        : [];

      const matchesStudent =
        selectedStudent === "ALL" || parentStudents.includes(selectedStudent);

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name?.toLowerCase().includes(q) ||
        item.email?.toLowerCase().includes(q) ||
        String(item.id || "").toLowerCase().includes(q) ||
        String(item.phone || "").toLowerCase().includes(q) ||
        item.address?.toLowerCase().includes(q) ||
        parentStudents.join(" ").toLowerCase().includes(q);

      return matchesStudent && matchesSearch;
    })
    .sort((a, b) => {
      const nameA = (a.name || "").toLowerCase();
      const nameB = (b.name || "").toLowerCase();
      return sortAsc ? nameA.localeCompare(nameB) : nameB.localeCompare(nameA);
    });

  const pageCount = Math.max(
    1,
    Math.ceil(filteredAndSortedData.length / itemsPerPage)
  );
  const safePage = Math.min(currentPage, pageCount - 1);
  const paginatedData = filteredAndSortedData.slice(
    safePage * itemsPerPage,
    safePage * itemsPerPage + itemsPerPage
  );

  return (
    <div className="rounded-md flex-1 m-3 mt-0">
      <div className="flex justify-center md:justify-between items-center p-6">
        <h1 className="hidden md:block text-lg font-semibold">All Parent</h1>

        <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
          <div className="w-full">
            <Searchbar
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(0);
              }}
              placeholder="Search parent by name, ID, or student..."
            />
          </div>

          <div className="relative flex items-center gap-4 self-end">
            <button
              type="button"
              onClick={() => setShowFilterMenu((prev) => !prev)}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-amber-300 cursor-pointer"
              title="Filter by student"
            >
              <MdOutlineSettingsInputComposite className="text-base" />
            </button>

            <button
              type="button"
              onClick={() => setSortAsc((prev) => !prev)}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-amber-300 cursor-pointer"
              title={sortAsc ? "Sort Z–A" : "Sort A–Z"}
            >
              <FaSortAmountDownAlt className="text-sm" />
            </button>

            {role === "admin" && (
              <FormModal table="parent" type="create" />
            )}

            {showFilterMenu && (
              <div className="absolute right-0 top-10 z-20 bg-white border border-gray-200 rounded-md shadow-md p-2 flex flex-col gap-1 min-w-36 max-h-60 overflow-y-auto text-xs">
                {studentOptions.map((student) => (
                  <button
                    key={student}
                    type="button"
                    onClick={() => {
                      setSelectedStudent(student);
                      setCurrentPage(0);
                      setShowFilterMenu(false);
                    }}
                    className={`text-left px-2.5 py-1.5 rounded hover:bg-gray-100 ${
                      selectedStudent === student ? "bg-lamaSkyLight font-semibold" : ""
                    }`}
                  >
                    {student === "ALL" ? "All Students" : student}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <Table columns={columns} data={paginatedData} />

      <div className="flex justify-center mt-10">
        <ReactPaginate
          pageCount={pageCount}
          onPageChange={(event) => setCurrentPage(event.selected)}
          containerClassName="flex items-center gap-2"
          pageLinkClassName="px-3 py-1.5 border border-gray-300 rounded-md hover:bg-gray-100 cursor-pointer block"
          activeLinkClassName="bg-zinc-900 text-white border-zinc-900 hover:bg-zinc-800"
          previousLinkClassName="px-4 py-1.5 border border-gray-300 rounded-md hover:bg-gray-100 cursor-pointer font-medium block"
          nextLinkClassName="px-4 py-1.5 border border-gray-300 rounded-md hover:bg-gray-100 cursor-pointer font-medium block"
          disabledLinkClassName="opacity-50 cursor-not-allowed hover:bg-transparent"
        />
      </div>
    </div>
  );
};

export default parentsListPage;