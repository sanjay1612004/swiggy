import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './App.css'
import './index.css'
import './tailwind.css'

import App from './App.jsx'
import Products from './components/products.jsx'
import About from './components/About.jsx'
import {createBrowserRouter,RouterProvider} from "react-router-dom"
import Contact from './components/Contact.jsx'
import Error from './components/Error.jsx'
import Restaurants from './components/Restaurants.jsx'
// import Grocrey from './components/Grocrey.jsx'
import { lazy,Suspense } from 'react'
import { Provider } from 'react-redux'
import appStore from './appStore.jsx'
import Cart from './components/Cart.jsx'

const Grocrey=lazy(()=>import('./components/Grocrey.jsx'))

const appRouter=createBrowserRouter([
  {
    path:"/",
    element:<App/>,
    errorElement:<Error/>,
  },
  {
    path:"/about",
    element:<About/>
  },
  {
    path:'/contact',
    element:<Contact/>
  },
  {
    path:'/restaurants/:id',
    element:<Restaurants/>
  },
  {
    path:"/grocrey",
    element:<Suspense fallback={<h1>Loading.....</h1>}><Grocrey/></Suspense>
  },
  {
    path:"/Products",
    element:<Products/>
  },
  {
    path:"/cart",
    element:<Cart/>
  }
])

createRoot(document.getElementById('root')).render(
  <>
    {/* <App /> */}
      <Provider store={appStore}>

        <RouterProvider router={appRouter}/>
    </Provider>
    
  </>
)
