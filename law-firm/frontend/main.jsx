import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
// order matters for the cascade
import './styles/global.css'
import './styles/home.css'
import './styles/companies.css'
import './styles/investors.css'
import './styles/founders.css'
import './styles/founders-rich.css'
import './styles/companies-rich.css'
import './styles/investors-rich.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
