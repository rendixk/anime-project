import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { AllAnime } from './components/pages/jikan-api/All_anime'

const App = () => {
  return (
    <React.Fragment>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<AllAnime/>}/>
        </Routes>
      </BrowserRouter>
    </React.Fragment>
  )
}

export default App
