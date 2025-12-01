import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import './HeroSection.css'

const HeroSection = () => {
  const { t } = useTranslation()
  const [formData, setFormData] = useState({
    pickupLocation: '',
    pickupDate: '',
    pickupTime: '',
    returnDate: '',
    returnTime: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle search logic here
    console.log('Search submitted:', formData)
  }

  return (
    <section className="hero-section">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">{t('hero.title')}</h1>
        <div className="search-form-container">
          <form className="search-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>{t('hero.pickupLocation')}</label>
                <input
                  type="text"
                  name="pickupLocation"
                  value={formData.pickupLocation}
                  onChange={handleChange}
                  placeholder={t('hero.pickupLocation')}
                />
              </div>
              <div className="form-group">
                <label>{t('hero.pickupDate')}</label>
                <input
                  type="date"
                  name="pickupDate"
                  value={formData.pickupDate}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>{t('hero.pickupTime')}</label>
                <input
                  type="time"
                  name="pickupTime"
                  value={formData.pickupTime}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>{t('hero.returnDate')}</label>
                <input
                  type="date"
                  name="returnDate"
                  value={formData.returnDate}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>{t('hero.returnTime')}</label>
                <input
                  type="time"
                  name="returnTime"
                  value={formData.returnTime}
                  onChange={handleChange}
                />
              </div>
              <button type="submit" className="search-btn">
                {t('hero.search')}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default HeroSection

