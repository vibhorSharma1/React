import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import Home from './Component/Home/Home.jsx'
import Contact from './Component/Contact/Contact.jsx'
import About from './Component/About/About.jsx'
import Layout from './Layout.jsx'
import User from './Component/User/User.jsx'
import Github,{githubInfoLoader} from './Component/GitHub/GitHUb.jsx'
import Card from './Component/Card/Card.jsx'
import AllCard from './Component/Card/AllCard.jsx'


const router=createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout/>} >
    <Route path="" element={<Home />} />
    <Route path="about" element={<About />} />
    <Route path="contact" element={<Contact />} />
    <Route path="/" element={<Layout />} />
    <Route path="user/:userid" element={<User/>} />
    <Route path="card" element={<AllCard/>} />
    <Route 
      loader={githubInfoLoader}
      path='github' 
      element={<Github />}
       />
    </Route>
  )
)

createRoot(document.getElementById('root')).render(
 
    <RouterProvider router={router}/>
  
)
