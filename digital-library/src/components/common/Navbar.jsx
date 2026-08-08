import { Menu, X, Search, BookOpen } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <header className="absolute left-0 right-0 top-0 z-50">

            <div className="mx-auto max-w-[1400px] px-6 pt-6 lg:px-10">

                <div className="flex items-center justify-between border border-[#d8c7a3]/40 bg-[#211a16]/40 px-5 py-4 backdrop-blur-md lg:px-7">

                    {/* Logo */}
                    <div className="flex items-center gap-3 text-[#eee3cb]">

                        <BookOpen size={21} strokeWidth={1.4} />

                        <div>
                            <div className="font-serif text-xl tracking-wide">
                                LIBRARIA
                            </div>

                            <div className="text-[8px] uppercase tracking-[0.35em] text-[#bca97c]">
                                Digital Library
                            </div>
                        </div>

                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden items-center gap-9 lg:flex">

                        {["Home", "Books", "Categories", "Resources", "Dashboard"].map(
                            (item) => (
                                <a
                                    key={item}
                                    href="#"
                                    className="text-xs tracking-wide text-[#e6ddca]/80 transition hover:text-[#d6c08a]"
                                >
                                    {item}
                                </a>
                            )
                        )}

                    </nav>

                    {/* Actions */}
                    <div className="hidden items-center gap-3 lg:flex">

                        <button className="rounded-full border border-[#d8c7a3]/40 p-2.5 text-[#eee3cb] transition hover:bg-white/10">
                            <Search size={16} />
                        </button>

                        <button className="border border-[#d8c7a3]/50 px-5 py-2.5 text-xs uppercase tracking-wider text-[#eee3cb] transition hover:bg-[#d6c08a] hover:text-[#211a16]">
                            Login
                        </button>

                        <button className="bg-[#d6c08a] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#211a16] transition hover:bg-[#ead7a8]">
                            Register
                        </button>

                    </div>

                    {/* Mobile */}
                    <button
                        onClick={() => setOpen(!open)}
                        className="text-[#eee3cb] lg:hidden"
                    >
                        {open ? <X /> : <Menu />}
                    </button>

                </div>

                {open && (
                    <div className="border-x border-b border-[#d8c7a3]/30 bg-[#211a16] p-6 lg:hidden">

                        <div className="flex flex-col gap-5">

                            {["Home", "Books", "Categories", "Resources", "Dashboard"].map(
                                (item) => (
                                    <a
                                        key={item}
                                        href="#"
                                        className="text-sm text-[#e6ddca]"
                                    >
                                        {item}
                                    </a>
                                )
                            )}

                            <div className="flex gap-3 pt-3">
                                <button className="flex-1 border border-[#d8c7a3]/40 py-3 text-sm text-white">
                                    Login
                                </button>

                                <button className="flex-1 bg-[#d6c08a] py-3 text-sm text-[#211a16]">
                                    Register
                                </button>
                            </div>

                        </div>

                    </div>
                )}

            </div>

        </header>
    );
}