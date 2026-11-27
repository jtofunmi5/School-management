'use client'
import React, { useState } from 'react'
import Searchbar from "@/components/ui/searchbar"
import { FaSortAmountDownAlt } from 'react-icons/fa'
import { MdOutlineSettingsInputComposite } from 'react-icons/md'
import ReactPaginate from 'react-paginate'
import Table from '@/components/Table'
import { classesData, role } from '@/lib/data'
import FormModal from '@/components/FormModal'

const columns = [
  {
    header: "Grade",
    accessor: "grade",
  },
  {
    header: "Capacity",
    accessor: "capacity",
    className: "hidden md:table-cell",
  },
  {
    header: "Name",
    accessor: "name",
    className: "hidden lg:table-cell",
  },
  {
    header: "Supervisor",
    accessor: "supervisor",
    className: "hidden md:table-cell",
  },
  {
    header: "Actions",
    accessor: "action",
    cell: (item) => (
      <div className="flex items-center gap-2">
        {role === "admin" && (
          <FormModal table="class" type="delete" id={item.id} />
        )}
      </div>
    ),
  },
];

const ClassesListPage = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortAsc, setSortAsc] = useState(true);
  const [selectedGrade, setSelectedGrade] = useState("ALL");
  const [showFilterMenu, setShowFilterMenu] = useState(false);

  const itemsPerPage = 5;

  const gradeOptions = [
    "ALL",
    ...Array.from(
      new Set(
        classesData
          .map((item) => item.grade)
          .filter((g) => g !== undefined && g !== null && g !== "")
          .map(String)
      )
    ),
  ];

  const filteredAndSortedData = classesData
    .filter((item) => {
      const matchesGrade =
        selectedGrade === "ALL" || String(item.grade ?? "") === selectedGrade;

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name?.toLowerCase().includes(q) ||
        item.supervisor?.toLowerCase().includes(q) ||
        String(item.grade ?? "").toLowerCase().includes(q) ||
        String(item.capacity ?? "").toLowerCase().includes(q);

      return matchesGrade && matchesSearch;
    })
    .sort((a, b) => {
      const nameA = (a.name || String(a.grade || "")).toLowerCase();
      const nameB = (b.name || String(b.grade || "")).toLowerCase();
      return sortAsc
        ? nameA.localeCompare(nameB, undefined, { numeric: true })
        : nameB.localeCompare(nameA, undefined, { numeric: true });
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
    <div className="rounded-md flex-1 min-w-0 m-3 mt-0">
      <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 p-4 md:p-6 min-w-0">
        <h1 className="hidden md:block text-lg font-semibold shrink-0">All Classes</h1>

        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 w-full md:w-auto min-w-0">
          <div className="w-full md:w-64 lg:w-72 min-w-0">
            <Searchbar
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(0);
              }}
              placeholder="Search class, grade, or supervisor..."
            />
          </div>

          <div className="relative flex items-center gap-3 self-end md:self-auto shrink-0">
            <button
              type="button"
              onClick={() => setShowFilterMenu((prev) => !prev)}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-amber-300 cursor-pointer shrink-0"
              title="Filter by grade"
            >
              <MdOutlineSettingsInputComposite className="text-base" />
            </button>

            <button
              type="button"
              onClick={() => setSortAsc((prev) => !prev)}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-amber-300 cursor-pointer shrink-0"
              title={sortAsc ? "Sort Z–A" : "Sort A–Z"}
            >
              <FaSortAmountDownAlt className="text-sm" />
            </button>

            {role === "admin" && (
              <FormModal table="class" type="create" />
            )}

            {showFilterMenu && (
              <div className="absolute right-0 top-10 z-20 bg-white border border-gray-200 rounded-md shadow-md p-2 flex flex-col gap-1 min-w-36 max-h-60 overflow-y-auto text-xs">
                {gradeOptions.map((grade) => (
                  <button
                    key={grade}
                    type="button"
                    onClick={() => {
                      setSelectedGrade(grade);
                      setCurrentPage(0);
                      setShowFilterMenu(false);
                    }}
                    className={`text-left px-2.5 py-1.5 rounded hover:bg-gray-100 ${
                      selectedGrade === grade ? "bg-lamaSkyLight font-semibold" : ""
                    }`}
                  >
                    {grade === "ALL" ? "All Grades" : `Grade ${grade}`}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="w-full overflow-x-auto min-w-0">
        <Table columns={columns} data={paginatedData} />
      </div>

      <div className="flex justify-center mt-10">
        <ReactPaginate
          pageCount={pageCount}
          onPageChange={(event) => setCurrentPage(event.selected)}
          containerClassName="flex flex-wrap items-center justify-center gap-2"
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

export default ClassesListPage;