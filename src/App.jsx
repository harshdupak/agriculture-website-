
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Listing from "./pages/Listing";
import ListingDetails from "./pages/ListingDetails";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import ServiceDetails from "./pages/ServiceDetails";
import News from "./pages/News";
import NewsDetails from "./pages/NewsDetails";
import Faq from "./pages/Faq";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import Terms from "./pages/Terms";
import Privacy from"./pages/Privacy";


export default function App() {
  return (
    <BrowserRouter>
   <Navbar></Navbar>
        <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/listings" element={<Listing />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/service/:id" element={<ServiceDetails />} />
        <Route path="/news/:id" element={<NewsDetails />} />

        <Route path="/news" element={<News />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/Terms" element={<Terms/>} />
        <Route path="/Privacy" element={<Privacy/>} />
         {/* DETAILS PAGE */}
    <Route path="/listing/:id" element={<ListingDetails />} />


      </Routes>
      <Footer></Footer>
    </BrowserRouter>
  );
}
