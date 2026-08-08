import React from "react";
const PALETTES = [
    { from: "#2F6FED", to: "#1B3F91", text: "#F7F1E6" }, // libora blue
    { from: "#2B2620", to: "#4A3F33", text: "#F7F1E6" }, // charcoal
    { from: "#C9A876", to: "#8B6F47", text: "#2B2620" }, // oak
    { from: "#7A8B6F", to: "#4E5C43", text: "#F7F1E6" }, // sage
    { from: "#B65C4A", to: "#7A3B2E", text: "#F7F1E6" }, // clay
    { from: "#4A5A6E", to: "#28323F", text: "#F7F1E6" }, // slate
    { from: "#D9B65C", to: "#A87F2E", text: "#2B2620" }, // gold
    { from: "#8C6F9C", to: "#5C4266", text: "#F7F1E6" }, // plum
];

function paletteFor(title, index) {
    if (typeof index === "number") return PALETTES[index % PALETTES.length];
    const hash = [...title].reduce((a, c) => a + c.charCodeAt(0), 0);
    return PALETTES[hash % PALETTES.length];
}

export default function BookCard({ title, author, size = "md", paletteIndex, progress }) {
    const palette = paletteFor(title, paletteIndex);
    const dims = size === "lg"
        ? "w-[130px] h-[190px]"
        : size === "sm"
            ? "w-[92px] h-[136px]"
            : "w-[110px] h-[164px]";

    return (
        <button
            className={`group relative shrink-0 ${dims} rounded-[3px] text-left
        shadow-[0_10px_18px_-8px_rgba(43,38,32,0.45)]
        transition-all duration-300 ease-out
        hover:-translate-y-2 hover:rotate-[-1.5deg]
        hover:shadow-[0_18px_26px_-10px_rgba(43,38,32,0.55)]
        focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F6FED] focus-visible:ring-offset-2`}
            style={{
                background: `linear-gradient(155deg, ${palette.from} 0%, ${palette.to} 100%)`,
            }}
            title={title}
        >
            {/* spine highlight */}
            <span className="absolute left-0 top-0 h-full w-[6px] rounded-l-[3px] bg-white/15" />
            {/* subtle page edge */}
            <span className="absolute right-0 top-[3%] h-[94%] w-[3px] bg-[#F7F1E6]/70 rounded-r-[2px]" />

            <div className="flex h-full flex-col justify-between p-2.5">
                <p
                    className="text-[11px] font-semibold leading-tight line-clamp-4"
                    style={{ color: palette.text, fontFamily: "'Fraunces', serif" }}
                >
                    {title}
                </p>
                {author && (
                    <p
                        className="text-[9px] uppercase tracking-wide opacity-75 line-clamp-1"
                        style={{ color: palette.text }}
                    >
                        {author}
                    </p>
                )}
            </div>

            {typeof progress === "number" && (
                <div className="absolute bottom-0 left-0 h-[3px] w-full bg-black/20 rounded-b-[3px] overflow-hidden">
                    <div
                        className="h-full bg-white/80"
                        style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
                    />
                </div>
            )}
        </button>
    );
}