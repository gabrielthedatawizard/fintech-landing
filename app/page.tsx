import A from "@/components/linea/sections/A";
import Nav from "@/components/linea/sections/Nav";
import Hero from "@/components/linea/sections/Hero";
import Listen from "@/components/linea/sections/Listen";
import Calls from "@/components/linea/sections/Calls";
import Tune from "@/components/linea/sections/Tune";
import Rooms from "@/components/linea/sections/Rooms";
import Voices from "@/components/linea/sections/Voices";
import Setup from "@/components/linea/sections/Setup";
import Faq from "@/components/linea/sections/Faq";
import Start from "@/components/linea/sections/Start";
import Contact from "@/components/linea/sections/Contact";
import Footer from "@/components/linea/sections/Footer";
import Motion from "@/components/linea/Motion";

export default function Page() {
  return (
    <div className="linea-page m-text">
      <A />
      <Nav />
      <main id="main">
        <Hero />
        <Listen />
        <Calls />
        <Tune />
        <Rooms />
        <Voices />
        <Setup />
        <Faq />
        <Start />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </div>
  );
}
