import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, SlidersHorizontal } from "lucide-react";

export default function LibrarySearch() {
    const navigate = useNavigate();
    const [query, setQuery] = useState("");

    const handleSearch = () => {
        navigate(`/books${query ? `?q=${encodeURIComponent(query)}` : ""}`);
    };

    return (
        <section className="-mt-8 px-6 pb-16 md:-mt-10">
            <div className="mx-auto max-w-3xl">
                <div className="flex items-center gap-2 rounded-xl border border-[#E7DFCE] bg-white p-2 shadow-[0_16px_32px_-16px_rgba(43,38,32,0.25)]">
                    <div className="flex flex-1 items-center gap-2.5 px-3">
                        <Search size={17} className="text-[#8C8375]" />
                        <input
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                            placeholder="Search books, authors, topics..."
                            className="w-full py-2.5 text-[14px] text-[#2B2620] placeholder:text-[#8C8375] focus:outline-none"
                        />
                    </div>
                    <button className="hidden items-center gap-1.5 rounded-lg border border-[#E7DFCE] px-4 py-2.5 text-[13px] font-medium text-[#2B2620] transition-colors hover:border-[#C9A876] sm:flex">
                        <SlidersHorizontal size={15} />
                        Filters
                    </button>
                    <button
                        onClick={handleSearch}
                        className="rounded-lg bg-[#2F6FED] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#1B3F91]"
                    >
                        Search
                    </button>
                </div>
            </div>
        </section>
    );
}