
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Layout from './Components/Layout/Layout'
import Home from './Components/Home/Home'
import About from './Components/About/About'
import Services from './Components/Services/Services'
import Properties from './Components/Properties/Properties'
import ContactUs from './Components/ContactUs/ContactUs'


function App() {

  let router = createBrowserRouter([
    {
      path: '', element: <Layout />, children: [
        { index: true, element: <Home /> },
        { path: 'about', element: <About /> },
        { path: 'services', element: <Services /> },
        { path: 'properties', element: <Properties /> },
        { path: 'contactUs', element: <ContactUs /> },
      ]
    }])

  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  )
}

export default App
