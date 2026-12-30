"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { MdOutlineSettingsInputComposite } from "react-icons/md";

function FilterButtonInner({
  paramName,
  options = [],
  allLabel = "All",
  title = "Filter",
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const activeValue = searchParams.get(paramName) || "ALL";

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const handleSelect = (value) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "ALL") {
      params.delete(paramName);
    } else {
      params.set(paramName, String(value));
    }
    params.delete("page");
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
    setOpen(false);
  };

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`w-8 h-8 flex items-center justify-center rounded-full cursor-pointer shrink-0 transition-colors ${
          activeValue !== "ALL"
            ? "bg-amber-400 ring-2 ring-amber-600/40"
            : "bg-amber-300 hover:bg-amber-400"
        }`}
        title={title}
      >
        <MdOutlineSettingsInputComposite className="text-base" />
      </button>

      {open && (
        <div className="absolute right-0 top-10 z-20 bg-white border border-gray-200 rounded-md shadow-md p-2 flex flex-col gap-1 min-w-36 max-h-60 overflow-y-auto text-xs">
          <button
            type="button"
            onClick={() => handleSelect("ALL")}
            className={`text-left px-2.5 py-1.5 rounded hover:bg-gray-100 cursor-pointer ${
              activeValue === "ALL" ? "bg-lamaSkyLight font-semibold" : ""
            }`}
          >
            {allLabel}
          </button>
          {options.map((opt) => (
            <button
              key={String(opt.value)}
              type="button"
              onClick={() => handleSelect(opt.value)}
              className={`text-left px-2.5 py-1.5 rounded hover:bg-gray-100 cursor-pointer ${
                activeValue === String(opt.value)
                  ? "bg-lamaSkyLight font-semibold"
                  : ""
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function FilterButton(props) {
  return (
    <Suspense
      fallback={
        <div className="w-8 h-8 rounded-full bg-amber-300 shrink-0" />
      }
    >
      <FilterButtonInner {...props} />
    </Suspense>
  );
}
