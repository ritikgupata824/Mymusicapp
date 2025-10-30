import React from 'react'
import Home from './Pages/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Search from './Pages/Search'
import Playlist from './Pages/Playlist'
import Liked from './Pages/Liked'
import Nav from './Components/Nav'

function App() {
  return (
   <BrowserRouter>
   <Nav/>
    <Routes>

     <Route path='/' element={<Home/>}/>
      <Route  path='/search' element={<Search/>}/>
       <Route  path='/playlist' element={<Playlist/>}/>
        <Route  path='/liked' element={<Liked/>}/>

    </Routes>
   </BrowserRouter>
  )
}

export default App
