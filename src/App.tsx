import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { AllAnime } from './components/pages/AllAnime'
import { AnimeDetail } from './components/pages/AnimeDetail'
import { NotFoundPage } from './components/pages/NotFound'

const App = () => {
  return (
    <React.Fragment>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<AllAnime/>}/>
          <Route path="/anime/:id" element={<AnimeDetail />} />
          <Route path="*" element={<NotFoundPage/>}/>
        </Routes>
      </BrowserRouter>
    </React.Fragment>
  )
}

export default App
