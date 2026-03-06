import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Profile from './pages/Profile'
import Starred from './pages/Starred'
import Recent from './pages/Recent'
import './App.css'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile/:username" element={<Profile />} />
          <Route path="/starred" element={<Starred />} />
          <Route path="/recent" element={<Recent />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
