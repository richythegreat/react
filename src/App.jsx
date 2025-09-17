import {BrowserRouter, Routes, Route} from "react-router-dom";

import Layout from "./Pages/Layout";
import Home from "./Pages/Home";
import Register from "./Pages/Auth/Register";
import Login from "./Pages/Auth/Login";
import './App.css';

export default function App() {
  return <BrowserRouter>
  <Routes>
    <Route path="/" element={<Layout/>}>
      <Route index element={<Home/>}/>
      </Route>
      <Route path="/register" element={<Layout/>}>
      <Route index element={<Register/>}/>
      </Route>
      <Route path="/login" element={<Layout/>}>
      <Route index element={<Login/>}/>
      </Route>
      </Routes>
      
    </BrowserRouter>
  

}

 
