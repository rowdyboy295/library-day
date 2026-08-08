import Navbar from "./components/common/Navbar";
import Hero from "./components/home/Hero";
import Bookshelf from "./components/home/Bookshelf";
import NextBooks from "./components/home/NextBooks";

function App() {
  return (
    <div className="min-h-screen bg-[#f6f1e8]">

      <Navbar />

      <main>

        <Hero />

        <Bookshelf />

        <NextBooks />

      </main>

    </div>
  );
}

export default App;