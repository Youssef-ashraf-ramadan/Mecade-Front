import React, { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home/Home";
import ScrollToTopButton from "./components/ScrollToTop/ScrollToTop";
import Loader from "./components/Loader/Loader";
import FloatingAnimations from "./components/FloatingAnimations/FloatingAnimations";
import AllGames from "./pages/AllGames/AllGames";
import GameDetails from "./pages/gameDetails/gameDetails";
import BuyGame from "./pages/BuyGame/BuyGame";
import Offers from "./pages/Offers/Offers";
import About from "./pages/About/About";
import Auth from "./pages/Auth/Auth";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  
  useEffect(() => {
    // Scroll to top when pathname changes
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  
  useEffect(() => {
    // Handle anchor links
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        const navbarHeight = 80; // Approximate navbar height
        const elementPosition = element.offsetTop - navbarHeight;
        window.scrollTo({
          top: elementPosition,
          behavior: 'smooth'
        });
      }
    }
  }, [hash]);
  
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <Loader />
      <FloatingAnimations />
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/games" element={<AllGames />} />
        <Route path="/game-details" element={<GameDetails />} />
        <Route path="/buy-game" element={<BuyGame />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/about" element={<About />} />
        <Route path="/auth" element={<Auth />} />
      </Routes>
      <Footer />
      <ScrollToTopButton />
    </BrowserRouter>
  );
}
