
import Blogs from './routes/Blogs';
import Contact from './routes/Contact';
import Home1 from './routes/Home1';
import { Routes, Route } from 'react-router';
import Pages from './routes/Pages';
import Services from './routes/Services';
import About from './routes/About';
import FirstBar from './FirstBar'
import Navbar from './Navbar'
import Footer from './Footer'







function App() {


  return (
    <>
      <FirstBar />
      <Navbar />
      <Routes>
        <Route path='/' element={<Home1 />} />
        <Route path='/about' element={<About />} />
        <Route path='/services' element={<Services />} />
        <Route path='/pages' element={<Pages />} />
        <Route path='/blog' element={<Blogs />} />
        <Route path='/contact' element={<Contact />} />

      </Routes>
      <Footer />



    </>
  )
}

export default App
