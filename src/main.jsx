import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Navigate } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import App from './App.jsx'
import Homepage from './components/Homepage/Homepage.jsx'
import GalleryPage from './components/Gallery/GalleryPage.jsx'
import './index.css'

// The site's pages. App holds what they share (the footer, the quote questionnaire). The gallery
// and an open project are one route, so the gallery stays as it was (the chosen filter, the
// scroll) while a project's photos are open over it. Any other address leads to the home page.
// The host has to answer every address with index.html (an SPA fallback), or /radovi opened
// directly gives a 404.
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Homepage /> },
      { path: 'radovi/:slug?', element: <GalleryPage /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
