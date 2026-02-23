import React, { useState } from 'react'
import '@qpokychuk/gilroy/normal.css';
import './App.css'
import { Route,Routes } from 'react-router-dom';
import Home from './pages/Home';
import CollectionPages from './pages/CollectionPages';
import Navbar from './components/Navbar';
import { ToastContainer} from 'react-toastify';

const App = () => {

  return (
    <div className='min-h-screen w-full bg-gray-950 text-white'>
      <Navbar></Navbar>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/collection' element={<CollectionPages />}/>
      </Routes>
      <ToastContainer />
    </div>
  )
}

export default App