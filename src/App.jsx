import React, { Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Film from "./components/Film";
function App() {
  

  return (
    <>
      <Router>
        <Suspense>
          <Routes>
              <Route path="/film" element={<Film/>}/>
          </Routes>
        </Suspense>
      </Router>
    </>
  )
}

export default App
