import React, { useState } from 'react'
import Navbar from './components/Navbar/Navbar';
import { Route, Routes } from 'react-router';
import Home from './pages/Home/Home';
import Cart from './pages/Cart/Cart';
import PlaceOrder from './pages/Place Order/PlaceOrder';
import Footer from './components/Footer/Footer';
import SignIn from './components/SignIn/SignIn';

const App = () => {
  const [signUp, setSignUp] = useState(false);
  const [search, setSearch] = useState("");

  return (
    <div className='app overflow-x-hidden'>
      {signUp?<SignIn setSignUp={setSignUp}/>:<></>}
      <Navbar setSignUp={setSignUp} setSearch={setSearch}/>
      <Routes>
        <Route path='/' element={<Home search={search}/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/order' element={<PlaceOrder/>}/>
      </Routes>
      <Footer/>
    </div>
  )
}

export default App;
