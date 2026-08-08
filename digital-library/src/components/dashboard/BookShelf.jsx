import { ArrowRight, Heart, Star } from "lucide-react";

const books = [
    {
        title: "The Design of Everyday Things",
        author: "Don Norman",
        image:
            "https://covers.openlibrary.org/b/isbn/9780465050659-L.jpg",
    },
    {
        title: "Clean Code",
        author: "Robert C. Martin",
        image:
            "https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg",
    },
    {
        title: "Atomic Habits",
        author: "James Clear",
        image:
            "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg",
    },
    {
        title: "The Psychology of Money",
        author: "Morgan Housel",
        image:
            "https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg",
    },
    {
        title: "Deep Work",
        author: "Cal Newport",
        image:
            "https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg",
    },
];

export default function Bookshelf() {
    return (
        <section className="bg-[#f6f1e8] px-6 py-28 lg:px-12">

            <div className="mx-auto max-w-[1400px]">

                {/* Section Header */}
                <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">

                    <div>

                        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#a58b5a]">
                            Your Collection
                        </p>

                        <h2 className="font-serif text-5xl text-[#30251f]">
                            Continue Reading
                        </h2>

                        <p className="mt-3 max-w-lg text-sm leading-6 text-[#81776d]">
                            Pick up where you left off or explore something
                            new from our curated digital shelves.
                        </p>

                    </div>

                    <button className="flex items-center gap-2 text-sm font-semibold text-[#69583d]">
                        View full shelf
                        <ArrowRight size={16} />
                    </button>

                </div>

                {/* Bookshelf */}
                <div className="relative">

                    <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-5">

                        {books.map((book, index) => (
                            <div
                                key={book.title}
                                className={`group ${index === 4 ? "hidden md:block" : ""
                                    }`}
                            >

                                {/* Book */}
                                <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-[#ddd1bd] shadow-md transition duration-500 group-hover:-translate-y-3 group-hover:shadow-2xl">

                                    <img
                                        src={book.image}
                                        alt={book.title}
                                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                    />

                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />

                                    {/* Favorite */}
                                    <button className="absolute right-3 top-3 rounded-full bg-white/90 p-2 opacity-0 shadow transition group-hover:opacity-100">
                                        <Heart size={15} />
                                    </button>

                                    {/* Availability */}
                                    <span className="absolute bottom-3 left-3 rounded-full bg-[#e6d8b8]/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#403528]">
                                        Available
                                    </span>

                                </div>

                                {/* Info */}
                                <div className="mt-4">

                                    <h3 className="line-clamp-1 font-semibold text-[#30251f]">
                                        {book.title}
                                    </h3>

                                    <p className="mt-1 text-xs text-[#81776d]">
                                        {book.author}
                                    </p>

                                    <div className="mt-2 flex items-center gap-1">

                                        <Star
                                            size={13}
                                            fill="currentColor"
                                            className="text-[#a58b5a]"
                                        />

                                        <span className="text-xs font-medium text-[#69583d]">
                                            4.8
                                        </span>

                                    </div>

                                </div>

                            </div>
                        ))}

                    </div>

                    {/* Wooden shelf */}
                    <div className="mt-8 h-3 rounded-full bg-gradient-to-b from-[#cdbb99] to-[#9f8a66] shadow-lg" />

                </div>

            </div>

        </section>
    );
}