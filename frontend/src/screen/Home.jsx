import Fleet from "../components/Fleet";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Imperatives from "../components/Imperatives";

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen w-full">
      <Hero />
      <main className="flex-1 w-full">
        <Fleet />
        <Imperatives />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
