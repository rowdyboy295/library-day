import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import Sidebar from "../components/dashboard/Sidebar";
import BookShelf from "../components/dashboard/BookShelf";

// TEMP sample data — swap for your real user/library data from services/
const CURRENTLY_READING = [
    { title: "The Road Ahead", author: "M. Reyes", paletteIndex: 0, progress: 62 },
    { title: "Wired Deep", author: "T. Okafor", paletteIndex: 1, progress: 30 },
    { title: "Strategic Writing for UX", author: "L. Cho", paletteIndex: 6, progress: 80 },
];

const NEXT_UP = [
    { title: "Fields of Litava", author: "J. Petras", paletteIndex: 5 },
    { title: "The Lord of the Rings", author: "J.R.R. Tolkien", paletteIndex: 1 },
    { title: "The World Rides On", author: "S. Marsh", paletteIndex: 3 },
    { title: "Metalwork", author: "R. Danes", paletteIndex: 4 },
    { title: "1984", author: "George Orwell", paletteIndex: 1 },
    { title: "The Design of Everyday Things", author: "Don Norman", paletteIndex: 2 },
];

const FINISHED = [
    { title: "Steve Jobs", author: "Walter Isaacson", paletteIndex: 1 },
    { title: "Wildflowers", author: "A. Galimyte", paletteIndex: 4 },
    { title: "One Year on a Bike", author: "K. Voss", paletteIndex: 6 },
    { title: "101 Amazing Places", author: "Travel Ed.", paletteIndex: 0 },
    { title: "The Hobbit", author: "J.R.R. Tolkien", paletteIndex: 4 },
    { title: "Logo Design Love", author: "David Airey", paletteIndex: 1 },
];

export default function Dashboard() {
    const navigate = useNavigate();
    const [tab, setTab] = useState("shelves"); // "shelves" | "all"
    const [query, setQuery] = useState("");

    // Swap with real auth/user context
    const user = { name: "Stephan" };

    return (
        <div className="flex h-screen w-full overflow-hidden bg-[#F7F1E6]">
            <Sidebar
                activePath="/dashboard"
                onNavigate={(path) => navigate(path)}
                user={user}
                continueReading={CURRENTLY_READING[0]}
            />

            <main className="flex-1 overflow-y-auto px-8 py-6">
                {/* top bar: tabs + search */}
                <div className="mb-8 flex items-center gap-4">
                    <div className="flex items-center gap-1 rounded-lg bg-white p-1 shadow-sm">
                        <button
                            onClick={() => setTab("shelves")}
                            className={`rounded-md px-3.5 py-1.5 text-[13px] font-medium transition-colors ${tab === "shelves" ? "bg-[#2F6FED] text-white" : "text-[#8C8375] hover:text-[#2B2620]"
                                }`}
                        >
                            Shelves
                        </button>
                        <button
                            onClick={() => setTab("all")}
                            className={`rounded-md px-3.5 py-1.5 text-[13px] font-medium transition-colors ${tab === "all" ? "bg-[#2F6FED] text-white" : "text-[#8C8375] hover:text-[#2B2620]"
                                }`}
                        >
                            All Books
                        </button>
                    </div>

                    <div className="relative flex-1 max-w-md">
                        <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#8C8375]" />
                        <input
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search in My library"
                            className="w-full rounded-lg border border-[#E7DFCE] bg-white py-2 pl-9 pr-3 text-[13px] text-[#2B2620] placeholder:text-[#8C8375] focus:outline-none focus:ring-2 focus:ring-[#2F6FED]/40"
                        />
                    </div>
                </div>

                {tab === "shelves" ? (
                    <>
                        <BookShelf title="Currently reading" books={CURRENTLY_READING} size="lg" showViewAll={false} />
                        <BookShelf title="Next up" books={NEXT_UP} onViewAll={() => setTab("all")} />
                        <BookShelf title="Finished" books={FINISHED} onViewAll={() => setTab("all")} />
                    </>
                ) : (
                    <BookShelf
                        title="All books"
                        books={[...CURRENTLY_READING, ...NEXT_UP, ...FINISHED]}
                        showViewAll={false}
                    />
                )}
            </main>
        </div>
    );
}