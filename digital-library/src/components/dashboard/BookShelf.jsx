import React from "react";
import { ChevronRight } from "lucide-react";
import BookCard from "./BookCard";

export default function BookShelf({ title, books, size = "md", showViewAll = true, onViewAll }) {
    return (
        <section className="mb-9">
            <div className="mb-3 flex items-center justify-between">
                <h2
                    className="text-[15px] font-semibold text-[#2B2620]"
                    style={{ fontFamily: "'Fraunces', serif" }}
                >
                    {title}
                </h2>
                {showViewAll && (
                    <button
                        onClick={onViewAll}
                        className="flex items-center gap-0.5 text-[12px] font-medium text-[#8C8375] transition-colors hover:text-[#2F6FED]"
                    >
                        Full shelf
                        <ChevronRight size={14} />
                    </button>
                )}
            </div>

            {/* books resting on the shelf */}
            <div className="relative pb-5">
                <div className="flex gap-4 overflow-x-auto pb-3 pl-1 pr-1 [scrollbar-width:thin]">
                    {books.map((book, i) => (
                        <BookCard
                            key={book.title + i}
                            title={book.title}
                            author={book.author}
                            size={size}
                            paletteIndex={book.paletteIndex}
                            progress={book.progress}
                        />
                    ))}
                </div>

                {/* the wood plank */}
                <div
                    className="absolute bottom-0 left-0 h-3 w-full rounded-sm"
                    style={{
                        background:
                            "linear-gradient(180deg, #C9A876 0%, #A9835A 55%, #8B6F47 100%)",
                        boxShadow:
                            "0 6px 10px -4px rgba(43,38,32,0.35), inset 0 1px 0 rgba(255,255,255,0.25)",
                    }}
                />
            </div>
        </section>
    );
}