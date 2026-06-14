import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import LandingPage from './Pages/LandingPage/LandingPage'
import PlayBoardPage from './Pages/PlayBoardPage/PlayBoardPage'

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<LandingPage/>}/>
          <Route path='/Playboard' element={<PlayBoardPage/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App