import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, Mail, Lock, User } from "lucide-react";
import BookCard from "../components/dashboard/BookCard";

export default function Register() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: "", email: "", password: "" });

    const handleChange = (e) =>
        setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

    const handleSubmit = (e) => {
        e.preventDefault();
        // TODO: wire up to your auth service
        navigate("/dashboard");
    };

    return (
        <div className="grid min-h-screen md:grid-cols-2">
            {/* Left: shelf illustration */}
            <div className="hidden items-center justify-center bg-[#FBF7EF] px-10 md:flex">
                <div className="w-full max-w-sm rounded-2xl border border-[#E7DFCE] bg-white p-7 shadow-[0_20px_40px_-20px_rgba(43,38,32,0.25)]">
                    <p className="mb-4 text-[11.5px] font-semibold uppercase tracking-wide text-[#8C8375]">
                        Start your first shelf
                    </p>
                    <div className="flex gap-4 overflow-x-auto pb-4">
                        <BookCard title="The Design of Everyday Things" author="Don Norman" paletteIndex={2} />
                        <BookCard title="Steve Jobs" author="Walter Isaacson" paletteIndex={1} />
                        <BookCard title="Logo Design Love" author="David Airey" paletteIndex={6} />
                    </div>
                    <div
                        className="h-3 w-full rounded-sm"
                        style={{
                            background: "linear-gradient(180deg, #C9A876 0%, #A9835A 55%, #8B6F47 100%)",
                            boxShadow: "0 6px 10px -4px rgba(43,38,32,0.35), inset 0 1px 0 rgba(255,255,255,0.25)",
                        }}
                    />
                </div>
            </div>

            {/* Right: form */}
            <div className="flex items-center justify-center bg-[#F7F1E6] px-6 py-16">
                <div className="w-full max-w-sm">
                    <button
                        onClick={() => navigate("/")}
                        className="mb-8 flex items-center gap-2"
                    >
                        <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#8B6F47] text-[#F7F1E6]">
                            <BookOpen size={17} />
                        </span>
                        <span
                            className="text-[18px] font-semibold text-[#2B2620]"
                            style={{ fontFamily: "'Fraunces', serif" }}
                        >
                            Libora
                        </span>
                    </button>

                    <h1
                        className="text-[28px] font-semibold text-[#2B2620]"
                        style={{ fontFamily: "'Fraunces', serif" }}
                    >
                        Create your account
                    </h1>
                    <p className="mt-1.5 text-[13.5px] text-[#8C8375]">
                        Start tracking what you read, next.
                    </p>

                    <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
                        <label className="block">
                            <span className="mb-1.5 block text-[12.5px] font-medium text-[#2B2620]">Name</span>
                            <div className="relative">
                                <User size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#8C8375]" />
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    value={form.name}
                                    onChange={handleChange}
                                    placeholder="Your name"
                                    className="w-full rounded-lg border border-[#E7DFCE] bg-white py-2.5 pl-9 pr-3 text-[13.5px] text-[#2B2620] placeholder:text-[#8C8375] focus:outline-none focus:ring-2 focus:ring-[#2F6FED]/40"
                                />
                            </div>
                        </label>

                        <label className="block">
                            <span className="mb-1.5 block text-[12.5px] font-medium text-[#2B2620]">Email</span>
                            <div className="relative">
                                <Mail size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#8C8375]" />
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="you@example.com"
                                    className="w-full rounded-lg border border-[#E7DFCE] bg-white py-2.5 pl-9 pr-3 text-[13.5px] text-[#2B2620] placeholder:text-[#8C8375] focus:outline-none focus:ring-2 focus:ring-[#2F6FED]/40"
                                />
                            </div>
                        </label>

                        <label className="block">
                            <span className="mb-1.5 block text-[12.5px] font-medium text-[#2B2620]">Password</span>
                            <div className="relative">
                                <Lock size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#8C8375]" />
                                <input
                                    type="password"
                                    name="password"
                                    required
                                    value={form.password}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                    className="w-full rounded-lg border border-[#E7DFCE] bg-white py-2.5 pl-9 pr-3 text-[13.5px] text-[#2B2620] placeholder:text-[#8C8375] focus:outline-none focus:ring-2 focus:ring-[#2F6FED]/40"
                                />
                            </div>
                        </label>

                        <button
                            type="submit"
                            className="mt-2 rounded-lg bg-[#2F6FED] py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#1B3F91]"
                        >
                            Create account
                        </button>
                    </form>

                    <p className="mt-6 text-center text-[13px] text-[#8C8375]">
                        Already have an account?{" "}
                        <button
                            onClick={() => navigate("/login")}
                            className="font-medium text-[#2F6FED] hover:underline"
                        >
                            Sign in
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
}