import React from 'react'
import {Routes,Route} from 'react-router-dom'
import HomeMain from './Components/HomeMain'
import AboutUs from './Pages/AboutUs';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';

import ContactUs from './Pages/ContactUs';
import Blogs from './Pages/Blogs';
import BlogDetails from './Pages/BlogDeatils';
const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomeMain />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/blogs" element={<Blogs/>} />
        <Route path="/blog/:id" element={<BlogDetails/>} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App
