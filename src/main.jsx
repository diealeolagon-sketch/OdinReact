import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import App from './App.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Shop from './pages/Shop.jsx'
import ModulePage from './pages/ModulePage.jsx'
import './styles/index.css'

const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <Navigate replace to="/radicacion" />,
      },
      {
        path: 'radicacion',
        element: <Home />,
      },
      {
        path: 'usuarios',
        element: <ModulePage moduleKey="usuarios" />,
      },
      {
        path: 'sedes',
        element: <ModulePage moduleKey="sedes" />,
      },
      {
        path: 'shop',
        element: <Shop />,
      },
      {
        path: 'tramites',
        element: <ModulePage moduleKey="tramites" />,
      },
      {
        path: 'estados',
        element: <ModulePage moduleKey="estados" />,
      },
      {
        path: 'dependencias',
        element: <ModulePage moduleKey="dependencias" />,
      },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
