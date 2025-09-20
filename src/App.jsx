

import { createBrowserRouter, 
          RouterProvider, 
          Route, 
          createRoutesFromElements } from 'react-router-dom'

/*===== Import Layouts =====*/
import MainLayout from './layouts/MainLayout'

/*===== Import Pages =====*/
import Home from './pages/Home'
import About from './pages/About'
import Apartments from './pages/Apartments'
import Contact from './pages/ContactPage'
import Blog from './pages/Blog'
import NotFoundPage from './pages/NotFoundPage'








function App() {

   
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path='about' element={<About />} />
        <Route path='apartments' element={<Apartments/>} />
        <Route path='contact' element={<Contact />} />
        <Route path='blog' element={<Blog />} />
        <Route path='*' element={<NotFoundPage />} />
      </Route>
    )
  )


  return (
    <RouterProvider router={router} />
  )
}

export default App
