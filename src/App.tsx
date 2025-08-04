import './App.css'
import Login from '@/pages/Login'
import Home from '@/pages/Home'
import { QueryProvider } from './providers/QueryProvider'
import { ToastProvider } from './providers/ToastProvider'
import { Routes, Route, BrowserRouter } from 'react-router-dom'

function App() {

  return (
    <QueryProvider>
      <ToastProvider/>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </QueryProvider>
  )
}

export default App
