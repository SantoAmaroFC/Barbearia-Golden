import Contact from "./layout/Contact";
import Ficture from "./layout/Ficture";
import Footer from "./layout/Footer";
import Hero from "./layout/Hero";
import Info from "./layout/Info";
import Navbar from "./layout/Navbar";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Ficture />
        <Info />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
