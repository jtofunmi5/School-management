'use client'
import React, { useState } from 'react'
import Searchbar from "@/components/ui/searchbar"
import { FaSortAmountDownAlt } from 'react-icons/fa'
import { MdOutlineSettingsInputComposite } from 'react-icons/md'
import ReactPaginate from 'react-paginate'
import Table from '@/components/Table'
import { eventsData, role } from '@/lib/data'
import FormModal from '@/components/FormModal'

const columns = [
  {
    header: "Title",
    accessor: "title",
    className: "hidden md:table-cell",
  },
  {
    header: "Class",
    accessor: "class",
    className: "hidden lg:table-cell",
  },
  {
    header: "Start-Time",
    accessor: "startTime",
    className: "hidden lg:table-cell",
  },
  {
    header: "End-Time",
    accessor: "endTime",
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
          <FormModal table="event" type="delete" id={item.id} />
        )}
      </div>
    ),
  },
];

const EventDataListPage = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortAsc, setSortAsc] = useState(true);
  const [selectedClass, setSelectedClass] = useState("ALL");
  const [showFilterMenu, setShowFilterMenu] = useState(false);

  const itemsPerPage = 5;

  const classOptions = [
    "ALL",
    ...Array.from(new Set(eventsData.map((item) => item.class).filter(Boolean))),
  ];

  const filteredAndSortedData = eventsData
    .filter((item) => {
      const matchesClass =
        selectedClass === "ALL" || item.class === selectedClass;

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.title?.toLowerCase().includes(q) ||
        item.class?.toLowerCase().includes(q) ||
        String(item.startTime || "").toLowerCase().includes(q) ||
        String(item.endTime || "").toLowerCase().includes(q) ||
        String(item.date || "").toLowerCase().includes(q);

      return matchesClass && matchesSearch;
    })
    .sort((a, b) => {
      const titleA = (a.title || "").toLowerCase();
      const titleB = (b.title || "").toLowerCase();
      return sortAsc
        ? titleA.localeCompare(titleB)
        : titleB.localeCompare(titleA);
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
        <h1 className="hidden md:block text-lg font-semibold shrink-0">All Events</h1>

        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 w-full md:w-auto min-w-0">
          <div className="w-full md:w-64 lg:w-72 min-w-0">
            <Searchbar
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(0);
              }}
              placeholder="Search event by title, class, or date..."
            />
          </div>

          <div className="relative flex items-center gap-3 self-end md:self-auto shrink-0">
            <button
              type="button"
              onClick={() => setShowFilterMenu((prev) => !prev)}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-amber-300 cursor-pointer shrink-0"
              title="Filter by class"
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
              <FormModal table="event" type="create" />
            )}

            {showFilterMenu && (
              <div className="absolute right-0 top-10 z-20 bg-white border border-gray-200 rounded-md shadow-md p-2 flex flex-col gap-1 min-w-36 max-h-60 overflow-y-auto text-xs">
                {classOptions.map((classItem) => (
                  <button
                    key={classItem}
                    type="button"
                    onClick={() => {
                      setSelectedClass(classItem);
                      setCurrentPage(0);
                      setShowFilterMenu(false);
                    }}
                    className={`text-left px-2.5 py-1.5 rounded hover:bg-gray-100 ${
                      selectedClass === classItem ? "bg-lamaSkyLight font-semibold" : ""
                    }`}
                  >
                    {classItem === "ALL" ? "All Classes" : classItem}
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

export default EventDataListPage;