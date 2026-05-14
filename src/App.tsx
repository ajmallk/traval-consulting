import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'motion/react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';

// Lazy load other pages if needed, but for now standard imports
import Stays from './pages/Stays';
import Vehicles from './pages/Vehicles';
import Destinations from './pages/Destinations';
import Agencies from './pages/Agencies';
import Insurance from './pages/Insurance';
import ReviewsPage from './pages/ReviewsPage';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import Dashboard from './pages/Dashboard';
import SearchResults from './pages/SearchResults';
import ScrollToTop from './components/shared/ScrollToTop';

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/stays" element={<Stays />} />
            <Route path="/vehicles" element={<Vehicles />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/agencies" element={<Agencies />} />
            <Route path="/insurance" element={<Insurance />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/search" element={<SearchResults />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}
