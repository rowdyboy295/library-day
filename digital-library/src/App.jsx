import Navbar from "./components/common/Navbar";
import Hero from "./components/home/Hero";
import LibrarySearch from "./components/home/LibrarySearch";
import Stats from "./components/home/Stats";

function App() {
  return (
    <div className="min-h-screen bg-slate-50">

      <Navbar />

      <main>
        <Hero />

        <LibrarySearch />

        <Stats />

        {/* Temporary section */}
        <section className="flex min-h-[300px] items-center justify-center bg-white">
          <h2 className="text-3xl font-bold text-slate-900">
            More sections coming next...
          </h2>
        </section>

      </main>

    </div>
  );
}

export default App;