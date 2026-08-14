import React from 'react'

function Logo() {
  return (
    <div className="logo">
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="24" height="24" rx="4" fill="#0b5fff" />
        <path d="M6 16L10 10L14 16" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="7" r="2" fill="#fff" />
      </svg>
      <div className="school-name">
        <div className="line1">Adeyinka</div>
        <div className="line2">Comprehensive College</div>
      </div>
    </div>
  )
}

export default function Header({ onNavigate }) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo />
        <nav className="main-nav">
          <button onClick={() => onNavigate('home')}>Home</button>
          <button onClick={() => onNavigate('about')}>About</button>
          <button onClick={() => onNavigate('admissions')}>Admissions</button>
          <button onClick={() => onNavigate('contact')}>Contact</button>
        </nav>
      </div>
    </header>
  )
}
