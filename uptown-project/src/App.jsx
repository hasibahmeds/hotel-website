import { Route, Routes } from 'react-router'
import './App.css'
import Home from './Pages/Home'
import Navbar from './Pages/Resturent/Navbar'
import AboutUs from './Pages/Resturent/AboutUs'
import OurDishes from './Pages/Resturent/OurDishes'
import Discount from './Pages/Resturent/Discount'
import ContactUs from './Pages/Resturent/ContactUs'
import Footer from './Pages/Resturent/Footer'
import CreateAccount from './Pages/Account/CreateAccount'
import Login from './Pages/Account/Login'
import RequireAuth from './Pages/Account/RequireAuth'


function App() {

  return (
    <>
      <Routes>
      <Route path="/" element={<RequireAuth><Home/></RequireAuth>} />
      <Route path="/" element={<AboutUs />} />
      <Route path="/" element={<OurDishes />} />
      <Route path="/" element={<Discount />} />
      <Route path="/" element={<ContactUs />} />
      <Route path="/" element={<Footer />} />
      <Route path="/CreateAccount" element={<CreateAccount />} />
      <Route path="/Login" element={<Login />} />
    </Routes>
    </>
  )
}

export default App
