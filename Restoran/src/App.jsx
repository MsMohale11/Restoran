import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Restoran from './Components/Restoran';
import AboutRestoran from './Components/AboutRestoran';
import MenuCards from './Components/MenuCards';
import ReservationSection from './Components/Reservation';
import TestimonialSlider from './Components/Testimonials';
import Footer from './Components/Footer';
import Services from './Components/Services';
import Contact from './Components/Contact';
import Directors from './Components/Directors';

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>

        <Route
          path="/"
          element={
            <>
              <Restoran />
              <Services />
              <AboutRestoran />
              <MenuCards />
              <ReservationSection />
              <Directors/>
              <TestimonialSlider />
              <Footer />
            </>
          }
        />


        <Route
          path="/contact"
          element={<Contact />}
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
