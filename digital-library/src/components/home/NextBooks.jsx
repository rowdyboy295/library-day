const books = [
    {
        title: "The Lord of the Rings",
        author: "J.R.R. Tolkien",
        image:
            "https://covers.openlibrary.org/b/isbn/9780544003415-L.jpg",
    },
    {
        title: "The Creative Act",
        author: "Rick Rubin",
        image:
            "https://covers.openlibrary.org/b/isbn/9780593652886-L.jpg",
    },
    {
        title: "Steve Jobs",
        author: "Walter Isaacson",
        image:
            "https://covers.openlibrary.org/b/isbn/9781451648546-L.jpg",
    },
    {
        title: "1984",
        author: "George Orwell",
        image:
            "https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg",
    },
    {
        title: "The Design of Everyday Things",
        author: "Don Norman",
        image:
            "https://covers.openlibrary.org/b/isbn/9780465050659-L.jpg",
    },
];

export default function NextBooks() {
    return (
        <section className="bg-[#ede5d8] px-6 py-24 lg:px-12">

            <div className="mx-auto max-w-[1400px]">

                <div className="mb-10 flex items-end justify-between">

                    <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-[#a58b5a]">
                            Coming Up
                        </p>

                        <h2 className="mt-2 font-serif text-4xl text-[#30251f]">
                            Next on your shelf
                        </h2>
                    </div>

                    <button className="hidden text-sm text-[#69583d] sm:block">
                        Full shelf →
                    </button>

                </div>

                <div className="grid grid-cols-2 gap-7 sm:grid-cols-3 md:grid-cols-5">

                    {books.map((book) => (
                        <div key={book.title} className="group">

                            <div className="relative mx-auto aspect-[2/3] max-w-[190px] overflow-hidden rounded-md bg-[#d6c9b4] shadow-md transition duration-500 group-hover:-translate-y-2 group-hover:shadow-xl">

                                <img
                                    src={book.image}
                                    alt={book.title}
                                    className="h-full w-full object-cover"
                                />

                            </div>

                            <h3 className="mt-4 text-sm font-semibold text-[#30251f]">
                                {book.title}
                            </h3>

                            <p className="mt-1 text-xs text-[#81776d]">
                                {book.author}
                            </p>

                        </div>
                    ))}

                </div>

            </div>

        </section>
    );
}