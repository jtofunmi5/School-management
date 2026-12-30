"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ITEM_PER_PAGE } from "@/lib/settings";

const PaginationInner = ({ page, count }) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const totalPages = Math.max(1, Math.ceil(count / ITEM_PER_PAGE));
  const hasPrev = page > 1;
  const hasNext = page < totalPages;

  const changePage = (newPage) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(newPage));
    router.push(`?${params.toString()}`);
  };

  return (
    <div className="p-4 flex items-center justify-between text-gray-500">
      <button
        type="button"
        disabled={!hasPrev}
        onClick={() => changePage(page - 1)}
        className="py-2 px-4 rounded-md bg-slate-200 text-xs font-semibold disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
      >
        Prev
      </button>

      <div className="flex items-center gap-2 text-sm">
        {Array.from({ length: totalPages }, (_, index) => {
          const pageIndex = index + 1;
          return (
            <button
              key={pageIndex}
              type="button"
              onClick={() => changePage(pageIndex)}
              className={`px-2.5 py-1 rounded-sm cursor-pointer ${
                page === pageIndex
                  ? "bg-amber-300 text-black font-semibold"
                  : "hover:bg-slate-100"
              }`}
            >
              {pageIndex}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        disabled={!hasNext}
        onClick={() => changePage(page + 1)}
        className="py-2 px-4 rounded-md bg-slate-200 text-xs font-semibold disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
      >
        Next
      </button>
    </div>
  );
};

const Pagination = (props) => (
  <Suspense fallback={<div className="p-4 h-12" />}>
    <PaginationInner {...props} />
  </Suspense>
);

export default Pagination;
