"use client";

import { Suspense } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { FaSortAmountDownAlt, FaSortAmountUpAlt } from "react-icons/fa";

function SortButtonInner({ defaultSort = "asc", title }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentSort = searchParams.get("sort") || defaultSort;
  const isDesc = currentSort === "desc";

  const handleToggle = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", isDesc ? "asc" : "desc");
    params.delete("page");
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="w-8 h-8 flex items-center justify-center rounded-full bg-amber-300 cursor-pointer shrink-0 hover:bg-amber-400 transition-colors"
      title={
        title ||
        (isDesc
          ? "Sorted descending (click for ascending)"
          : "Sorted ascending (click for descending)")
      }
    >
      {isDesc ? (
        <FaSortAmountDownAlt className="text-sm" />
      ) : (
        <FaSortAmountUpAlt className="text-sm" />
      )}
    </button>
  );
}

export default function SortButton(props) {
  return (
    <Suspense
      fallback={
        <div className="w-8 h-8 rounded-full bg-amber-300 shrink-0" />
      }
    >
      <SortButtonInner {...props} />
    </Suspense>
  );
}
