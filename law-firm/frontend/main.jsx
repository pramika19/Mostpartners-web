import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
// Stylesheet order matters
import './styles/global.css'
import './styles/home.css'
import './styles/audience.css'
import './styles/audience-rich.css'
import './styles/audience-sections.css'
import './styles/contact.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
