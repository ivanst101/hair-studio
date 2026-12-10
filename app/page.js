import Banner from "./layouts/banner";
import Cards from "./layouts/cards";
import Hero from "./layouts/hero";
import Services from "./layouts/services";
import Work from "./layouts/work";

export default function Home() {
  return (
    <main>
      <Hero />
      <Cards />
      <Services />
      <Work />
      <Banner />
    </main>
  );
}
