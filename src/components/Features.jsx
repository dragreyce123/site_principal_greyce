import React from 'react'
import { FiUsers, FiCpu, FiHome } from 'react-icons/fi'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const FeatureCard = ({ feature, index }) => {
  const IconComponent = feature.icon
  const [featureRef, featureVisible] = useScrollAnimation({ 
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  })

  return (
    <div 
      ref={featureRef}
      className={`text-center p-6 fade-in-up ${featureVisible ? 'visible' : ''} group`}
      style={{ transitionDelay: `${index * 0.15}s` }}
    >
      <div className="bg-[#f5f0e8] w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-[#B58A3A] group-hover:scale-110 group-hover:shadow-lg">
        <IconComponent className="text-[#B58A3A] group-hover:text-white transition-colors duration-300" size={32} />
      </div>
      <h3 className="font-inter text-xl font-semibold mb-3">{feature.title}</h3>
      <p className="text-gray-600">{feature.description}</p>
    </div>
  )
}

const Features = () => {
  const [titleRef, titleVisible] = useScrollAnimation({ threshold: 0.2 })
  const [descriptionRef, descriptionVisible] = useScrollAnimation({ threshold: 0.2 })
  const features = [
    {
      icon: FiUsers,
      title: 'Atendimento Humanizado',
      description: 'Cuidado individualizado e acolhedor em cada etapa do tratamento.',
    },
    {
      icon: FiCpu,
      title: 'Tecnologia de Ponta',
      description: 'Equipamentos modernos e técnicas atualizadas para melhores resultados.',
    },
    {
      icon: FiHome,
      title: 'Ambiente Premium',
      description: 'Clínica sofisticada e acolhedora para sua total comodidade.',
    },
  ]

  return (
    <section id="diferenciais" className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 
            ref={titleRef}
            className={`font-inter text-3xl md:text-4xl font-bold text-[#1C3A34] mb-4 fade-in-up ${titleVisible ? 'visible' : ''}`}
          >
            Excelência que vai além do sorriso.
          </h2>
          <p 
            ref={descriptionRef}
            className={`text-lg max-w-3xl mx-auto fade-in-up ${descriptionVisible ? 'visible' : ''}`}
            style={{ transitionDelay: '0.1s' }}
          >
            Cada paciente é único — e cada tratamento é pensado de forma personalizada. Na clínica
            da Dra. Greyce Kellen, você encontra uma experiência premium.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features

