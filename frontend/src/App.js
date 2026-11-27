import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import { Nav } from "@/components/site/Nav";
import { Hero, Marquee } from "@/components/site/Hero";
import { House, Garden, Sea, PhotoBand } from "@/components/site/House";
import { Services } from "@/components/site/Services";
import { Tariffs } from "@/components/site/Tariffs";
import { Steps, Reviews } from "@/components/site/Steps";
import { Faq, ContactCta, Footer, WhatsAppFloat } from "@/components/site/Faq";

const Home = () => (
  <div className="bg-linen text-ink">
    <Nav />
    <Hero />
    <Marquee />
    <PhotoBand />
    <House />
    <Garden />
    <Sea />
    <Services />
    <Tariffs />
    <Steps />
    <Reviews />
    <Faq />
    <ContactCta />
    <Footer />
    <WhatsAppFloat />
  </div>
);

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-center" richColors />
    </div>
  );
}

export default App;
