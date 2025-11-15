import React from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const ServiceCard = ({ service, index }) => {
  const IconComponent = service.icon
  const [cardRef, cardVisible] = useScrollAnimation({ 
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  })

  return (
    <div
      ref={cardRef}
      className={`bg-white p-8 rounded-lg shadow-sm card-hover fade-in-up group ${cardVisible ? 'visible' : ''}`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div className="text-[#B58A3A] mb-4 transform transition-transform duration-300 group-hover:scale-110">
        <IconComponent size={40} className="transition-transform duration-300 group-hover:rotate-6" />
      </div>
      <h3 className="font-inter text-xl font-semibold mb-3">{service.title}</h3>
      <p className="text-gray-600">{service.description}</p>
    </div>
  )
}

export default ServiceCard

