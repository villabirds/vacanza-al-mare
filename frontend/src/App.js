import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import { Nav } from "@/components/site/Nav";
import { Hero, Marquee } from "@/components/site/Hero";
import { House, Garden, Sea, PhotoBand } from "@/components/site/House";
import { Services } from "@/components/site/Services";
import { Included } from "@/components/site/Included";
import { Amenities } from "@/components/site/Amenities";
import { Beaches } from "@/components/site/Beaches";
import { Training } from "@/components/site/Training";
import { Steps } from "@/components/site/Steps";
import { Reviews } from "@/components/site/Reviews";
import { Faq, ContactCta, Footer, WhatsAppFloat } from "@/components/site/Faq";
import { ShareButton } from "@/components/site/ShareButton";
import { LangProvider } from "@/i18n";

const Home = () => (
  <div className="bg-linen text-ink">
    <Nav />
    <Hero />
    <Marquee />
    <PhotoBand />
    <House />
    <Garden />
    <Training />
    <Sea />
    <Beaches />
    <Services />
    <Amenities />
    <Included />
    <Steps />
    <Reviews />
    <Faq />
    <ContactCta />
    <Footer />
    <WhatsAppFloat />
    <ShareButton />
  </div>
);

function App() {
  return (
    <div className="App">
      <LangProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
      </LangProvider>
      <Toaster position="top-center" richColors />
    </div>
  );
}

export default App;
