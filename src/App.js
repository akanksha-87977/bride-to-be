import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import TryStudio from './pages/TryStudio';
import LookPlanner from './pages/LookPlanner';
import Boutiques from './pages/Boutiques';
import Booking from './pages/Booking';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/try-studio" element={<TryStudio />} />
            <Route path="/look-planner" element={<LookPlanner />} />
            <Route path="/boutiques" element={<Boutiques />} />
            <Route path="/booking/:id" element={<Booking />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;