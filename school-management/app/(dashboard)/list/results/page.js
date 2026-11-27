'use client'
import React, { useState } from 'react'
import Searchbar from "@/components/ui/searchbar"
import { FaSortAmountDownAlt } from 'react-icons/fa'
import { MdOutlineSettingsInputComposite } from 'react-icons/md'
import ReactPaginate from 'react-paginate'
import Table from '@/components/Table'
import { resultsData, role } from '@/lib/data'
import FormModal from '@/components/FormModal'

const columns = [
  {
    header: "Subject",
    accessor: "subject",
  },
  {
    header: "Class",
    accessor: "class",
    className: "hidden md:table-cell",
  },
  {
    header: "Teachers",
    accessor: "teacher",
    className: "hidden lg:table-cell",
  },
  {
    header: "Students",
    accessor: "student",
    className: "hidden lg:table-cell",
  },
  {
    header: "Type",
    accessor: "type",
    className: "hidden lg:table-cell",
  },
  {
    header: "Score",
    accessor: "score",
    className: "hidden lg:table-cell",
  },
  {
    header: "Date",
    accessor: "date",
    className: "hidden lg:table-cell",
  },
  {
    header: "Actions",
    accessor: "action",
    cell: (item) => (
      <div className="flex items-center gap-2">
        {role === "admin" && (
          <FormModal table="result" type="delete" id={item.id} />
        )}
      </div>
    ),
  },
];

const ResultDataListPage = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortAsc, setSortAsc] = useState(true);
  const [selectedType, setSelectedType] = useState("ALL");
  const [showFilterMenu, setShowFilterMenu] = useState(false);

  const itemsPerPage = 5;

  const typeOptions = [
    "ALL",
    ...Array.from(
      new Set(resultsData.map((r) => r.type).filter(Boolean))
    ),
  ];

  const filteredAndSortedData = resultsData
    .filter((item) => {
      const matchesType =
        selectedType === "ALL" || item.type === selectedType;

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.subject?.toLowerCase().includes(q) ||
        String(item.class || "").toLowerCase().includes(q) ||
        item.teacher?.toLowerCase().includes(q) ||
        item.student?.toLowerCase().includes(q) ||
        item.type?.toLowerCase().includes(q) ||
        String(item.score ?? "").toLowerCase().includes(q);

      return matchesType && matchesSearch;
    })
    .sort((a, b) => {
      const subjectA = (a.subject || "").toLowerCase();
      const subjectB = (b.subject || "").toLowerCase();
      return sortAsc
        ? subjectA.localeCompare(subjectB)
        : subjectB.localeCompare(subjectA);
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
        <h1 className="hidden md:block text-lg font-semibold">All Results</h1>

        <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
          <div className="w-full">
            <Searchbar
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(0);
              }}
              placeholder="Search student, subject, or class..."
            />
          </div>

          <div className="relative flex items-center gap-4 self-end">
            <button
              type="button"
              onClick={() => setShowFilterMenu((prev) => !prev)}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-amber-300 cursor-pointer"
              title="Filter by type"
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
              <FormModal table="result" type="create" />
            )}

            {showFilterMenu && (
              <div className="absolute right-0 top-10 z-20 bg-white border border-gray-200 rounded-md shadow-md p-2 flex flex-col gap-1 min-w-36 text-xs">
                {typeOptions.map((typeOption) => (
                  <button
                    key={typeOption}
                    type="button"
                    onClick={() => {
                      setSelectedType(typeOption);
                      setCurrentPage(0);
                      setShowFilterMenu(false);
                    }}
                    className={`text-left px-2.5 py-1.5 rounded hover:bg-gray-100 ${
                      selectedType === typeOption ? "bg-lamaSkyLight font-semibold" : ""
                    }`}
                  >
                    {typeOption === "ALL" ? "All Types" : typeOption}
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

export default ResultDataListPage;