import React from 'react'
import { useTranslation } from 'react-i18next'
import './FeatureCards.css'

const FeatureCards = () => {
  const { t } = useTranslation()

  const features = [
    {
      id: 1,
      title: t('features.fleet.title'),
      description: t('features.fleet.description'),
      image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: '🚗'
    },
    {
      id: 2,
      title: t('features.automation.title'),
      description: t('features.automation.description'),
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: '📊'
    },
    {
      id: 3,
      title: t('features.damage.title'),
      description: t('features.damage.description'),
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: '🔍'
    }
  ]

  return (
    <section className="feature-cards-section">
      <div className="feature-cards-container">
        {features.map((feature) => (
          <div key={feature.id} className="feature-card">
            <div className="feature-image-container">
              <img src={feature.image} alt={feature.title} className="feature-image" />
              <div className="feature-icon">{feature.icon}</div>
            </div>
            <div className="feature-content">
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default FeatureCards

