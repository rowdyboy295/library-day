import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { BookOpen, Menu, X } from "lucide-react";

const LINKS = [
    { label: "Home", path: "/" },
    { label: "Books", path: "/books" },
    { label: "Dashboard", path: "/dashboard" },
];

export default function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-40 border-b border-[#E7DFCE] bg-[#FBF7EF]/95 backdrop-blur">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
                {/* Wordmark */}
                <button
                    onClick={() => navigate("/")}
                    className="flex items-center gap-2"
                >
                    <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#8B6F47] text-[#F7F1E6]">
                        <BookOpen size={17} strokeWidth={2} />
                    </span>
                    <span
                        className="text-[18px] font-semibold text-[#2B2620]"
                        style={{ fontFamily: "'Fraunces', serif" }}
                    >
                        Libora
                    </span>
                </button>

                {/* Desktop links */}
                <nav className="hidden items-center gap-1 md:flex">
                    {LINKS.map(({ label, path }) => {
                        const active = location.pathname === path;
                        return (
                            <button
                                key={label}
                                onClick={() => navigate(path)}
                                className={`rounded-md px-3.5 py-2 text-[13.5px] font-medium transition-colors ${active
                                        ? "text-[#2F6FED]"
                                        : "text-[#5C5347] hover:text-[#2B2620]"
                                    }`}
                            >
                                {label}
                            </button>
                        );
                    })}
                </nav>

                {/* Auth actions */}
                <div className="hidden items-center gap-2 md:flex">
                    <button
                        onClick={() => navigate("/login")}
                        className="rounded-md border border-[#E7DFCE] bg-white px-4 py-2 text-[13px] font-medium text-[#2B2620] transition-colors hover:border-[#C9A876]"
                    >
                        Login
                    </button>
                    <button
                        onClick={() => navigate("/register")}
                        className="rounded-md bg-[#2F6FED] px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#1B3F91]"
                    >
                        Register
                    </button>
                </div>

                {/* Mobile toggle */}
                <button
                    className="md:hidden text-[#2B2620]"
                    onClick={() => setOpen((v) => !v)}
                >
                    {open ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {/* Mobile menu */}
            {open && (
                <div className="border-t border-[#E7DFCE] bg-[#FBF7EF] px-6 py-4 md:hidden">
                    <nav className="flex flex-col gap-1">
                        {LINKS.map(({ label, path }) => (
                            <button
                                key={label}
                                onClick={() => {
                                    navigate(path);
                                    setOpen(false);
                                }}
                                className="rounded-md px-3 py-2.5 text-left text-[14px] font-medium text-[#2B2620] hover:bg-[#F0E9D8]"
                            >
                                {label}
                            </button>
                        ))}
                        <div className="mt-2 flex gap-2 border-t border-[#E7DFCE] pt-3">
                            <button
                                onClick={() => navigate("/login")}
                                className="flex-1 rounded-md border border-[#E7DFCE] bg-white px-4 py-2 text-[13px] font-medium text-[#2B2620]"
                            >
                                Login
                            </button>
                            <button
                                onClick={() => navigate("/register")}
                                className="flex-1 rounded-md bg-[#2F6FED] px-4 py-2 text-[13px] font-medium text-white"
                            >
                                Register
                            </button>
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
}