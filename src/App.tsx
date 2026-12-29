import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { AllAnime } from './components/pages/AllAnime'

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
