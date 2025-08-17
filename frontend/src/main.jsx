import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Form from './components/Form.jsx'
import Home from './components/Home.jsx'
import Update from './components/Update.jsx'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<App />}>
          <Route index element={<Home />} />
          <Route path='post' element={<Form />} />
          <Route path='put/:id' element={<Update />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
)
