import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";
import BookCard from "../dashboard/BookCard";

const SHELF_PREVIEW = [
    { title: "The Design of Everyday Things", author: "Don Norman", paletteIndex: 2 },
    { title: "1984", author: "George Orwell", paletteIndex: 1 },
    { title: "The Hobbit", author: "J.R.R. Tolkien", paletteIndex: 4 },
    { title: "Wired Deep", author: "T. Okafor", paletteIndex: 0 },
];

export default function Hero() {
    const navigate = useNavigate();

    return (
        <section className="bg-[#F7F1E6] px-6 pt-16 pb-20 md:pt-24">
            <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
                {/* Left: copy */}
                <div>
                    <span className="mb-5 inline-block rounded-full border border-[#E7DFCE] bg-white px-4 py-1.5 text-[12.5px] font-medium text-[#8B6F47]">
                        A library that feels like yours
                    </span>

                    <h1
                        className="text-[44px] font-semibold leading-[1.08] text-[#2B2620] md:text-[58px]"
                        style={{ fontFamily: "'Fraunces', serif" }}
                    >
                        Every shelf,
                        <br />
                        <span className="text-[#8B6F47]">every story,</span>
                        <br />
                        in one place.
                    </h1>

                    <p className="mt-6 max-w-md text-[16px] leading-relaxed text-[#5C5347]">
                        Track what you're reading, line up what's next, and keep every
                        book you've finished on a shelf you'll actually want to look at.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        <button
                            onClick={() => navigate("/dashboard")}
                            className="flex items-center gap-2 rounded-md bg-[#2F6FED] px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#1B3F91]"
                        >
                            Go to my library
                            <ArrowRight size={16} />
                        </button>
                        <button
                            onClick={() => navigate("/books")}
                            className="flex items-center gap-2 rounded-md border border-[#E7DFCE] bg-white px-6 py-3 text-[14px] font-semibold text-[#2B2620] transition-colors hover:border-[#C9A876]"
                        >
                            <Play size={14} />
                            Browse books
                        </button>
                    </div>

                    <div className="mt-9 flex items-center gap-3">
                        <div className="flex -space-x-2">
                            {["#2F6FED", "#7A8B6F", "#B65C4A", "#D9B65C"].map((c, i) => (
                                <span
                                    key={i}
                                    className="h-8 w-8 rounded-full border-2 border-[#F7F1E6]"
                                    style={{ background: c }}
                                />
                            ))}
                        </div>
                        <div className="text-[12.5px] text-[#8C8375]">
                            <span className="font-semibold text-[#2B2620]">15,000+ readers</span>
                            <br />
                            Filling their shelves daily
                        </div>
                    </div>
                </div>

                {/* Right: shelf visual */}
                <div className="relative rounded-2xl border border-[#E7DFCE] bg-[#FBF7EF] p-8 shadow-[0_20px_40px_-20px_rgba(43,38,32,0.25)]">
                    <p className="mb-5 text-[12px] font-semibold uppercase tracking-wide text-[#8C8375]">
                        Currently trending
                    </p>
                    <div className="flex gap-4 overflow-x-auto pb-4">
                        {SHELF_PREVIEW.map((b, i) => (
                            <BookCard key={i} title={b.title} author={b.author} paletteIndex={b.paletteIndex} />
                        ))}
                    </div>
                    <div
                        className="h-3 w-full rounded-sm"
                        style={{
                            background: "linear-gradient(180deg, #C9A876 0%, #A9835A 55%, #8B6F47 100%)",
                            boxShadow: "0 6px 10px -4px rgba(43,38,32,0.35), inset 0 1px 0 rgba(255,255,255,0.25)",
                        }}
                    />
                    <div className="absolute -right-4 -top-4 rounded-lg bg-[#2B2620] px-4 py-2.5 text-white shadow-lg">
                        <p className="text-[10px] uppercase tracking-wide text-white/60">Catalog</p>
                        <p className="text-[16px] font-semibold" style={{ fontFamily: "'Fraunces', serif" }}>
                            2,450+ titles
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}