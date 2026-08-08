import React from "react";
import { Home, BookOpen, ShoppingBag, Newspaper, ChevronRight } from "lucide-react";
import BookCard from "./BookCard";

const NAV_ITEMS = [
    { label: "Home", icon: Home, path: "/" },
    { label: "My library", icon: BookOpen, path: "/dashboard" },
    { label: "Shop", icon: ShoppingBag, path: "/books" },
    { label: "News", icon: Newspaper, path: "/resources" },
];

export default function Sidebar({ activePath = "/dashboard", onNavigate, user, continueReading }) {
    return (
        <aside className="flex h-full w-[220px] shrink-0 flex-col justify-between border-r border-[#E7DFCE] bg-[#FBF7EF] px-4 py-6">
            <div>
                <div className="mb-8 flex items-center gap-2 px-1">
                    <span
                        className="text-[19px] font-bold text-[#2B2620]"
                        style={{ fontFamily: "'Fraunces', serif" }}
                    >
                        Libora
                    </span>
                </div>

                <nav className="flex flex-col gap-1">
                    {NAV_ITEMS.map(({ label, icon: Icon, path }) => {
                        const active = path === activePath;
                        return (
                            <button
                                key={label}
                                onClick={() => onNavigate?.(path)}
                                className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[13.5px] font-medium transition-colors
                  ${active
                                        ? "bg-[#2F6FED]/10 text-[#2F6FED]"
                                        : "text-[#8C8375] hover:bg-[#F0E9D8] hover:text-[#2B2620]"
                                    }`}
                            >
                                <Icon size={17} strokeWidth={2} />
                                {label}
                            </button>
                        );
                    })}
                </nav>
            </div>

            <div className="flex flex-col gap-4">
                {continueReading && (
                    <div className="rounded-xl bg-[#F0E9D8] p-3">
                        <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-wide text-[#8C8375]">
                            Continue reading
                        </p>
                        <div className="flex items-center gap-3">
                            <BookCard
                                title={continueReading.title}
                                size="sm"
                                paletteIndex={continueReading.paletteIndex}
                            />
                            <div className="min-w-0">
                                <p className="truncate text-[12.5px] font-semibold text-[#2B2620]">
                                    {continueReading.title}
                                </p>
                                <p className="truncate text-[11px] text-[#8C8375]">{continueReading.author}</p>
                            </div>
                        </div>
                    </div>
                )}

                <button className="flex items-center gap-2.5 rounded-lg px-2 py-2 text-left transition-colors hover:bg-[#F0E9D8]">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2F6FED] text-[13px] font-semibold text-white">
                        {user?.name?.[0]?.toUpperCase() ?? "U"}
                    </div>
                    <span className="text-[13px] font-medium text-[#2B2620]">{user?.name ?? "Guest"}</span>
                    <ChevronRight size={15} className="ml-auto text-[#8C8375]" />
                </button>
            </div>
        </aside>
    );
}