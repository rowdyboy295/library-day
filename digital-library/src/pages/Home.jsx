import React from "react";
import Hero from "../components/home/Hero";
import LibrarySearch from "../components/home/LibrarySearch";
import Stats from "../components/home/Stats";

export default function Home() {
    return (
        <div className="min-h-screen bg-[#F7F1E6]">
            <Hero />
            <LibrarySearch />
            <Stats />
        </div>
    );
}