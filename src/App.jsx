import './App.css'

import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Header from './mainc/Header'
import Footer from './mainc/Footer'

import Home from './pages/Home'
import Services from './pages/Services'
import Work from './pages/Work'
import WorkSingle from './pages/WorkSingle'
import About from './pages/About'
import Blog from './pages/Blog'
import BlogSingle from './pages/BlogSingle'
import Pricing from './pages/Pricing'
import Contact from './pages/Contact'

const App = () => {
  return (
    <BrowserRouter>
      <div className="app">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/work" element={<Work />} />
            <Route path="/work/:id" element={<WorkSingle />} />
            <Route path="/about" element={<About />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogSingle />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
