import React from 'react'
import { useTranslation } from 'react-i18next'
import LanguageSelector from './LanguageSelector'
import './Header.css'

const Header = () => {
  const { t } = useTranslation()

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>CarRental</h1>
        </div>
        <nav className="nav">
          <a href="#home">{t('nav.home')}</a>
          <a href="#fleet">{t('nav.fleet')}</a>
          <a href="#about">{t('nav.about')}</a>
          <a href="#contact">{t('nav.contact')}</a>
        </nav>
        <LanguageSelector />
      </div>
    </header>
  )
}

export default Header

