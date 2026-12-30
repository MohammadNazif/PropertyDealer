"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SelectOption {
  value: string;
  label: string;
  sublabel?: string;
}

interface SearchableSelectProps {
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  searchable?: boolean;
  ariaLabel?: string;
  variant?: "pill" | "rounded";
  className?: string;
}

export function SearchableSelect({
  options,
  value,
  onChange,
  placeholder = "Select option...",
  searchPlaceholder = "Type to search...",
  searchable,
  ariaLabel,
  variant = "rounded",
  className,
}: SearchableSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const isSearchable = searchable ?? options.length > 5;

  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === value),
    [options, value]
  );

  const filteredOptions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (opt) =>
        opt.label.toLowerCase().includes(q) ||
        (opt.sublabel && opt.sublabel.toLowerCase().includes(q))
    );
  }, [options, query]);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (open && isSearchable) {
      const id = window.setTimeout(() => searchInputRef.current?.focus(), 20);
      return () => window.clearTimeout(id);
    }
    if (!open) setQuery("");
  }, [open, isSearchable]);

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <button
        type="button"
        aria-label={ariaLabel}
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          "flex min-h-[44px] w-full items-center justify-between gap-2 border border-stone-300 bg-[#faf9f5] px-4 text-left text-sm text-[#141610] transition-colors hover:border-[#141610] focus:border-[#141610] focus:outline-none",
          variant === "pill" ? "rounded-full" : "rounded-xl",
          open && "border-[#141610] bg-white ring-2 ring-[#d9f25c]/60"
        )}
      >
        <span className={cn("truncate", !selectedOption && "text-stone-500")}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-stone-500 transition-transform duration-200",
            open && "rotate-180 text-[#141610]"
          )}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute left-0 right-0 z-50 mt-2 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xl"
        >
          {isSearchable && (
            <div className="flex items-center gap-2 border-b border-stone-200 bg-[#faf9f5] px-3 py-2">
              <Search className="h-3.5 w-3.5 shrink-0 text-stone-400" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full bg-transparent text-xs text-[#141610] placeholder:text-stone-400 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="rounded-full p-0.5 text-stone-400 hover:bg-stone-200 hover:text-[#141610]"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>
          )}

          <ul className="max-h-60 overflow-y-auto p-1.5">
            {filteredOptions.length === 0 ? (
              <li className="px-3 py-4 text-center text-xs text-stone-500">
                No matching options found
              </li>
            ) : (
              filteredOptions.map((opt) => {
                const isSelected = opt.value === value;
                return (
                  <li key={opt.value}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        onChange(opt.value);
                        setOpen(false);
                      }}
                      className={cn(
                        "flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs transition-colors",
                        isSelected
                          ? "bg-[#181a14] font-semibold text-white"
                          : "text-[#141610] hover:bg-[#f2f1ea]"
                      )}
                    >
                      <div className="min-w-0">
                        <span className="block truncate">{opt.label}</span>
                        {opt.sublabel && (
                          <span
                            className={cn(
                              "block truncate text-[11px]",
                              isSelected ? "text-stone-300" : "text-stone-500"
                            )}
                          >
                            {opt.sublabel}
                          </span>
                        )}
                      </div>
                      {isSelected && (
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#d9f25c] text-[#141610]">
                          <Check className="h-3 w-3 stroke-[2.5]" />
                        </span>
                      )}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
