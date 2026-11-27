'use client'
import React, { useState } from 'react'
import Searchbar from "@/components/ui/searchbar"
import { FaSortAmountDownAlt } from 'react-icons/fa'
import { MdOutlineSettingsInputComposite } from 'react-icons/md'
import ReactPaginate from 'react-paginate'
import Table from '@/components/Table'
import { role, subjectsData } from '@/lib/data'
import FormModal from '@/components/FormModal'

const columns = [
  {
    header: "Subjects",
    accessor: "name",
  },
  {
    header: "Id",
    accessor: "id",
    className: "hidden md:table-cell",
  },
  {
    header: "Teacher's Subject",
    accessor: "teachers",
    className: "hidden md:table-cell",
    cell: (item) => (
      <span>
        {Array.isArray(item.teachers) ? item.teachers.join(", ") : item.teachers}
      </span>
    ),
  },
  {
    header: "Actions",
    accessor: "action",
    cell: (item) => (
      <div className="flex items-center gap-2">
        {role === "admin" && (
          <>
            <FormModal table="subject" type="update" data={item} />
            <FormModal table="subject" type="delete" id={item.id} />
          </>
        )}
      </div>
    ),
  },
];

const SubjectDataListPage = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortAsc, setSortAsc] = useState(true);
  const [selectedTeacher, setSelectedTeacher] = useState("ALL");
  const [showFilterMenu, setShowFilterMenu] = useState(false);

  const itemsPerPage = 5;

  const teacherOptions = [
    "ALL",
    ...Array.from(
      new Set(
        subjectsData.flatMap((s) =>
          Array.isArray(s.teachers) ? s.teachers : s.teachers ? [s.teachers] : []
        )
      )
    ),
  ];

  const filteredAndSortedData = subjectsData
    .filter((item) => {
      const subjectTeachers = Array.isArray(item.teachers)
        ? item.teachers
        : item.teachers
        ? [item.teachers]
        : [];

      const matchesTeacher =
        selectedTeacher === "ALL" || subjectTeachers.includes(selectedTeacher);

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name?.toLowerCase().includes(q) ||
        String(item.id || "").toLowerCase().includes(q) ||
        subjectTeachers.join(" ").toLowerCase().includes(q);

      return matchesTeacher && matchesSearch;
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
        <h1 className="hidden md:block text-lg font-semibold">All Subject</h1>

        <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
          <div className="w-full">
            <Searchbar
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(0);
              }}
              placeholder="Search subject or teacher..."
            />
          </div>

          <div className="relative flex items-center gap-4 self-end">
            <button
              type="button"
              onClick={() => setShowFilterMenu((prev) => !prev)}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-amber-300 cursor-pointer"
              title="Filter by teacher"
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
              <FormModal table="subject" type="create" />
            )}

            {showFilterMenu && (
              <div className="absolute right-0 top-10 z-20 bg-white border border-gray-200 rounded-md shadow-md p-2 flex flex-col gap-1 min-w-36 max-h-60 overflow-y-auto text-xs">
                {teacherOptions.map((teacher) => (
                  <button
                    key={teacher}
                    type="button"
                    onClick={() => {
                      setSelectedTeacher(teacher);
                      setCurrentPage(0);
                      setShowFilterMenu(false);
                    }}
                    className={`text-left px-2.5 py-1.5 rounded hover:bg-gray-100 ${
                      selectedTeacher === teacher ? "bg-lamaSkyLight font-semibold" : ""
                    }`}
                  >
                    {teacher === "ALL" ? "All Teachers" : teacher}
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

export default SubjectDataListPage;