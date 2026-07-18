import React from 'react'
import ReactDOM from 'react-dom/client'
import { Router } from './router'
import { BookingProvider } from './BookingContext'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Router>
      <BookingProvider>
        <App />
      </BookingProvider>
    </Router>
  </React.StrictMode>
)
