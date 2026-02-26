import React from 'react';
import { Route, createBrowserRouter, createRoutesFromElements, RouterProvider } from 'react-router-dom';
import Home from './pages/Home';
import LandingPage from './components/LandingPage';
import Cart  from './pages/Cart';
import Login from './pages/Login';
import Orders from './pages/Orders';
import ProductDetails from './pages/ProductDetails';
import Signup from './pages/Signup';

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Home/>}>
      <Route index element={<LandingPage/>}/>
      <Route path='/cart' element={<Cart/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/orders' element={<Orders/>}/>
      <Route path='/product/:id' element={<ProductDetails/>}/>
      <Route path='/signup' element={<Signup/>}/>
    </Route>
  )
);

function App() {
  return (
    <RouterProvider router={router}/>
  )
}

export default App
