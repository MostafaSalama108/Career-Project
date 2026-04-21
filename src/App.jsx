import { useState } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Home from "./Components/Home/Home.jsx"
import MyNavbar from "./Components/MyNavbar/MyNavbar.jsx"
import Layout from "./Components/Layout/Layout.jsx"


 export default function App() {

 let x = createBrowserRouter([
  {
    path: "",
    element: <Layout/>,
    children:[
      {path: "home", element: <Home/>},
      {path: "/", element: <Home/>},
      {path: "home", element: <Home/>},
      {path: "home", element: <Home/>}
    ]
  }
 ])









  return <RouterProvider router={x}></RouterProvider> 




  
  
}


