import Cards from "./layouts/cards";
import Footer from "./layouts/footer";
import Hero from "./layouts/hero";
import Services from "./layouts/services";
import Work from "./layouts/work";

export default function Home() {
  return (
    <>
      <Hero />
      <Cards />
      <Services />
      <Work />
      <Footer />
    </>
  );
}
