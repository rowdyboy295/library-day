import {
    ArrowRight,
    Clock3,
    Search,
    BookOpen,
} from "lucide-react";

export default function Hero() {
    return (
        <section
            id="home"
            className="relative min-h-[760px] overflow-hidden bg-[#211a16]"
        >

            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                    backgroundImage: "url('/images/antique-library.jpg')",
                }}
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-[#120f0c]/65" />

            {/* Warm overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#1c1713]/30 via-[#211a16]/30 to-[#211a16]/90" />

            {/* Main content */}
            <div className="relative z-10 mx-auto flex min-h-[760px] max-w-[1400px] items-center px-6 pb-20 pt-32 lg:px-12">

                <div className="w-full">

                    {/* Top Label */}
                    <div className="mb-8 flex items-center gap-4">

                        <div className="h-px w-14 bg-[#d6c08a]" />

                        <span className="text-xs uppercase tracking-[0.35em] text-[#d6c08a]">
                            Digital Library · Est. 2026
                        </span>

                    </div>

                    {/* Main Heading */}
                    <h1 className="max-w-5xl font-serif text-6xl font-medium leading-[0.9] tracking-tight text-[#f4ead5] sm:text-7xl lg:text-[105px]">

                        Knowledge
                        <br />

                        <span className="italic text-[#d6c08a]">
                            never goes
                        </span>

                        <br />

                        out of style.

                    </h1>

                    {/* Description */}
                    <p className="mt-10 max-w-xl text-base leading-7 text-[#e5dccb]/75 lg:text-lg">

                        A modern digital library inspired by the timeless
                        beauty of traditional reading spaces. Discover,
                        borrow, read and manage knowledge from anywhere.

                    </p>

                    {/* Buttons */}
                    <div className="mt-9 flex flex-wrap gap-4">

                        <button className="group flex items-center gap-3 bg-[#d6c08a] px-7 py-4 text-sm font-semibold uppercase tracking-wider text-[#211a16] transition hover:bg-[#ead7a8]">

                            Explore Collection

                            <ArrowRight
                                size={17}
                                className="transition group-hover:translate-x-1"
                            />

                        </button>

                        <button className="border border-[#e2d5b8]/40 bg-white/5 px-7 py-4 text-sm uppercase tracking-wider text-[#eee3cb] backdrop-blur-sm transition hover:bg-white/10">

                            Our Library

                        </button>

                    </div>

                    {/* Bottom Information */}
                    <div className="mt-20 flex flex-col gap-6 border-t border-[#d8c7a3]/25 pt-7 sm:flex-row sm:items-center sm:justify-between">

                        <div className="flex items-center gap-3">

                            <Clock3
                                size={18}
                                strokeWidth={1.3}
                                className="text-[#d6c08a]"
                            />

                            <div>
                                <p className="text-[10px] uppercase tracking-wider text-[#bcae96]">
                                    Library Hours
                                </p>

                                <p className="mt-1 text-sm text-[#eee3cb]">
                                    Everyday · 9:00 AM — 9:00 PM
                                </p>
                            </div>

                        </div>

                        <div className="flex items-center gap-3">

                            <BookOpen
                                size={18}
                                strokeWidth={1.3}
                                className="text-[#d6c08a]"
                            />

                            <div>
                                <p className="text-[10px] uppercase tracking-wider text-[#bcae96]">
                                    Collection
                                </p>

                                <p className="mt-1 text-sm text-[#eee3cb]">
                                    120,000+ books & resources
                                </p>
                            </div>

                        </div>

                        <button className="flex items-center gap-2 text-sm text-[#d6c08a]">
                            View Catalogue
                            <ArrowRight size={15} />
                        </button>

                    </div>

                </div>

            </div>

            {/* Search dock */}
            <div className="absolute bottom-0 left-1/2 z-20 w-[calc(100%-32px)] max-w-4xl -translate-x-1/2 translate-y-1/2">

                <div className="flex flex-col gap-2 rounded-2xl border border-[#d9c8a7]/50 bg-[#f8f3e9]/95 p-3 shadow-2xl backdrop-blur-xl md:flex-row">

                    <div className="flex flex-1 items-center gap-3 rounded-xl bg-white px-5">

                        <Search
                            size={19}
                            className="text-[#8b7c68]"
                        />

                        <input
                            type="text"
                            placeholder="Search books, authors, subjects..."
                            className="w-full bg-transparent py-4 text-sm text-[#30251f] outline-none placeholder:text-[#9c9183]"
                        />

                    </div>

                    <button className="rounded-xl bg-[#30251f] px-8 py-4 text-sm font-semibold text-[#f6eddc] transition hover:bg-[#211a16]">
                        Search Library
                    </button>

                </div>

            </div>

        </section>
    );
}