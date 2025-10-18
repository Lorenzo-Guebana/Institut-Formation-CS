import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Courses from './pages/Courses'
import Testimonials from './pages/Testimonials'
import Contact from './pages/Contact'

function Nav() {
  return (
    <header className="bg-white shadow">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-6">
          <div className="flex items-center space-x-3">
            <div className="text-indigo-700 font-bold text-xl">CyberAcademy</div>
            <div className="text-sm text-gray-500">École de cybersécurité</div>
          </div>
          <nav className="space-x-4">
            <Link to="/" className="text-gray-700 hover:text-indigo-700">Accueil</Link>
            <Link to="/formations" className="text-gray-700 hover:text-indigo-700">Nos formations</Link>
            <Link to="/temoignages" className="text-gray-700 hover:text-indigo-700">Témoignages</Link>
            <Link to="/contact" className="text-gray-700 hover:text-indigo-700">Contact</Link>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <Nav />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/formations" element={<Courses />} />
          <Route path="/temoignages" element={<Testimonials />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <footer className="bg-white border-t">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-sm text-gray-500">
          © {new Date().getFullYear()} CyberAcademy — Tous droits réservés
        </div>
      </footer>
    </div>
  )
}
