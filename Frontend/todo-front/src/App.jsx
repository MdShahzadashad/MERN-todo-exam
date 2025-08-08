import React from "react"
import { Route, Routes } from "react-router-dom"
import Registration from "./components/Registration"
import Login from "./components/Login"
import Home from "./components/Home"

function App() {
  return(
   <Routes>
        <Route path="/registration" element={<Registration />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />

         </Routes>

  )
}

export default App
