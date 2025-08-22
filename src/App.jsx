import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
import About from './About';
import Contact from './Contact';
import Service from './Service';
import Navbar from './Navbar';


const App = () => {


  return (
    <>

      <Router>

        <Navbar />


        <Routes>

          {/* defined multiple route */}
          <Route path='/' element={<Home />} />

          {/* access url data */}
          <Route path='/about/:name/:id' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/service' element={<Service />} />

          {/* Fallback Routing  */}
          <Route path='*' element={<Home />} />


        </Routes>


      </Router>


    </>
  )
}

export default App
