import React, { useState } from 'react'
import Header from './components/Header'
import Home from './pages/Home'
import About from './pages/About'
import Admissions from './pages/Admissions'
import Contact from './pages/Contact'

export default function App() {
  const [page, setPage] = useState('home')

  return (
    <div className="app-root">
      <Header onNavigate={setPage} />
      <main className="container">
        {page === 'home' && <Home />}
        {page === 'about' && <About />}
        {page === 'admissions' && <Admissions />}
        {page === 'contact' && <Contact />}
      </main>
      <footer className="site-footer">
        <div className="container">© {new Date().getFullYear()} Adeyinka Comprehensive College — All rights reserved</div>
      </footer>
    </div>
  )
}
