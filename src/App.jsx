import { useState } from 'react'
import index, {Index} from './pages/Index.jsx'
import Project from "./pages/Project.jsx";
import {createBrowserRouter, Link, NavLink, RouterProvider} from "react-router-dom"


const router = createBrowserRouter([
  {
    path: '/',
    element: <Index/>,
  },
  {
    path: '/projects',
    element: <Project/>,
  }
  ]
)

function App() {
  return (<RouterProvider router={router}/>)
}

export default App
