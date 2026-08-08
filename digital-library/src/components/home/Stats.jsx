import React from "react";
import { BookOpen, Users, LibraryBig, Star } from "lucide-react";

const STATS = [
    { label: "Titles in the catalog", value: "2,450+", icon: BookOpen },
    { label: "Active readers", value: "15,000+", icon: Users },
    { label: "Categories to explore", value: "38", icon: LibraryBig },
    { label: "Average shelf rating", value: "4.8", icon: Star },
];

export default function Stats() {
    return (
        <section className="border-y border-[#E7DFCE] bg-[#FBF7EF] px-6 py-14">
            <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 md:grid-cols-4">
                {STATS.map(({ label, value, icon: Icon }) => (
                    <div key={label} className="text-center">
                        <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#F0E9D8] text-[#8B6F47]">
                            <Icon size={19} />
                        </div>
                        <p
                            className="text-[26px] font-semibold text-[#2B2620]"
                            style={{ fontFamily: "'Fraunces', serif" }}
                        >
                            {value}
                        </p>
                        <p className="mt-1 text-[12.5px] text-[#8C8375]">{label}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}