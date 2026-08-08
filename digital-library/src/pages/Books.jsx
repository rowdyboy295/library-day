import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";
import BookShelf from "../components/dashboard/BookShelf";

// TEMP sample data — replace with your real catalog from services/
const CATALOG = {
    Fiction: [
        { title: "1984", author: "George Orwell", paletteIndex: 1 },
        { title: "The Hobbit", author: "J.R.R. Tolkien", paletteIndex: 4 },
        { title: "The Lord of the Rings", author: "J.R.R. Tolkien", paletteIndex: 1 },
        { title: "Wired Deep", author: "T. Okafor", paletteIndex: 0 },
    ],
    "Design & UX": [
        { title: "The Design of Everyday Things", author: "Don Norman", paletteIndex: 2 },
        { title: "Strategic Writing for UX", author: "L. Cho", paletteIndex: 6 },
        { title: "Logo Design Love", author: "David Airey", paletteIndex: 1 },
    ],
    Biography: [
        { title: "Steve Jobs", author: "Walter Isaacson", paletteIndex: 1 },
        { title: "Fields of Litava", author: "J. Petras", paletteIndex: 5 },
    ],
    Travel: [
        { title: "One Year on a Bike", author: "K. Voss", paletteIndex: 6 },
        { title: "101 Amazing Places", author: "Travel Ed.", paletteIndex: 0 },
        { title: "The World Rides On", author: "S. Marsh", paletteIndex: 3 },
    ],
};

const CATEGORIES = ["All", ...Object.keys(CATALOG)];

export default function Books() {
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState("All");

    const filtered = useMemo(() => {
        const entries =
            category === "All" ? Object.entries(CATALOG) : [[category, CATALOG[category]]];

        if (!query.trim()) return entries;

        const q = query.toLowerCase();
        return entries
            .map(([cat, books]) => [
                cat,
                books.filter(
                    (b) => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
                ),
            ])
            .filter(([, books]) => books.length > 0);
    }, [query, category]);

    return (
        <div className="min-h-screen bg-[#F7F1E6] px-6 py-12">
            <div className="mx-auto max-w-6xl">
                <h1
                    className="text-[34px] font-semibold text-[#2B2620]"
                    style={{ fontFamily: "'Fraunces', serif" }}
                >
                    Browse the catalog
                </h1>
                <p className="mt-2 text-[14.5px] text-[#8C8375]">
                    Every title in Libora, organized by shelf.
                </p>

                {/* search + filters */}
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <div className="relative flex-1 max-w-md">
                        <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#8C8375]" />
                        <input
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search books, authors, topics..."
                            className="w-full rounded-lg border border-[#E7DFCE] bg-white py-2.5 pl-9 pr-3 text-[13.5px] text-[#2B2620] placeholder:text-[#8C8375] focus:outline-none focus:ring-2 focus:ring-[#2F6FED]/40"
                        />
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setCategory(cat)}
                                className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${category === cat
                                        ? "bg-[#2F6FED] text-white"
                                        : "bg-white text-[#5C5347] border border-[#E7DFCE] hover:border-[#C9A876]"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* shelves */}
                <div className="mt-10">
                    {filtered.length === 0 ? (
                        <p className="text-[14px] text-[#8C8375]">
                            No books match "{query}". Try a different search.
                        </p>
                    ) : (
                        filtered.map(([cat, books]) => (
                            <BookShelf key={cat} title={cat} books={books} showViewAll={false} />
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}