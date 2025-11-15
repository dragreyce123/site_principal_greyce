import React from 'react'
import { FiSmile, FiShield, FiSun, FiStar, FiDroplet, FiLayers, FiAward } from 'react-icons/fi'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import ServiceCard from './ServiceCard'

const Services = () => {
  const [titleRef, titleVisible] = useScrollAnimation({ threshold: 0.2 })
  const [descriptionRef, descriptionVisible] = useScrollAnimation({ threshold: 0.2 })
  const services = [
    {
      icon: FiSmile,
      title: 'Implante Dentário',
      description: 'Substituição definitiva de dentes ausentes com estética e funcionalidade.',
    },
    {
      icon: FiAward,
      title: 'Facetas de Resina',
      description: 'Transformação estética com resina de alta qualidade.',
    },
    {
      icon: FiShield,
      title: 'Facetas de Porcelana',
      description: 'Sorriso transformado com naturalidade e durabilidade.',
    },
    {
      icon: FiSun,
      title: 'Clareamento Dental',
      description: 'Brilho e confiança no seu sorriso com técnicas modernas.',
    },
    {
      icon: FiStar,
      title: 'Lentes de Contato Dental',
      description: 'Transformação estética premium com naturalidade absoluta.',
    },
    {
      icon: FiDroplet,
      title: 'Gengivoplastia',
      description: 'Harmonia entre dentes e gengiva para um sorriso equilibrado.',
    },
    {
      icon: FiLayers,
      title: 'Prótese sobre Implante',
      description: 'Conforto e estabilidade em reabilitações completas.',
    },
  ]

  return (
    <section id="servicos" className="py-20 px-6 bg-[#f9f9f9]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 
            ref={titleRef}
            className={`font-inter text-3xl md:text-4xl font-bold text-[#1C3A34] mb-4 fade-in-up ${titleVisible ? 'visible' : ''}`}
          >
            Tratamentos que unem estética, conforto e confiança.
          </h2>
          <p 
            ref={descriptionRef}
            className={`text-lg max-w-3xl mx-auto fade-in-up ${descriptionVisible ? 'visible' : ''}`}
            style={{ transitionDelay: '0.1s' }}
          >
            Conheça os serviços realizados pela Dra. Greyce, desenvolvidos para transformar o seu
            sorriso com segurança e excelência.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#contato"
            className="inline-block border-2 border-[#B58A3A] text-[#B58A3A] hover:bg-[#B58A3A] hover:text-white px-6 py-3 rounded-md font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 btn-hover-effect relative overflow-hidden"
          >
            <span className="relative z-10">Ver todos os serviços</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Services

