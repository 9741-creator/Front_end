import React from "react";
import Login from "./Components/Login";
import Shop from "./Components/Shop";

import { BrowserRouter,Routes,Route } from "react-router-dom";


function App() {
  return (
    <div>
      <BrowserRouter>
      <Routes>
      <Route path="" element={<Login />}/>
        <Route path="./shop" element={<Shop />}/>
      
      </Routes>
      
      
      
      </BrowserRouter>
    </div>
  )
}
export default App