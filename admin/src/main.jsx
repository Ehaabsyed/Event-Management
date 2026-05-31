import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './components/Home'
import Scan from './components/Scan'
import Valid from './components/Valid'
import Invalid from './components/Invalid'
import Used from './components/Used'
const router=createBrowserRouter([
 {
  path:"/",
  element:<Home/>
 },
 {
  path:"/scan",
  element:<Scan/>
 },
 {
  path:"/valid",
  element:<Valid/>
 },
 {
  path:"/invalid",
  element:<Invalid/>
 },
 {
  path:"/used",
  element:<Used/>
 },

  
  //diff routes
  {
    path:"*",
    element: <h1 className='text-[100px] text-red-600 underline'>ENTER VALID ROUTE</h1>
  }
])
createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />
)
