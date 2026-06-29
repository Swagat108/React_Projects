import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createRoutesFromElements , createBrowserRouter, RouterProvider, Route} from 'react-router-dom'
import Layout from './Layout.jsx'
import About from './components/About/About.jsx'
import Home from './components/Home/Home.jsx';
import Contact from './components/Contact/Contact.jsx';
import User from './components/User/User.jsx';
import Github, { githubLoader } from './components/Github/Github.jsx';


const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route path="" element={<Home />} />
      <Route path="about" element={<About />} />
      <Route path="contact" element={<Contact />} />
      <Route path="user/" element={<User />} >
      <Route path=":userid" element={<User />} />
      </Route>
      <Route 
      loader = {githubLoader}
      path="github" element={<Github />} />
      <Route path="*" element={<div className='text-3xl font-bold text-center mt-10'>404 Not Found</div>} />
    </Route>,
  ),
);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
