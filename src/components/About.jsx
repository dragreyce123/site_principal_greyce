import React from 'react'
import { FiUser, FiActivity, FiAward, FiHeart } from 'react-icons/fi'
import draGreyceImage from '../assets/images/Dra Greyce.JPG'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const About = () => {
  const [imageRef, imageVisible] = useScrollAnimation({ threshold: 0.2 })
  const [contentRef, contentVisible] = useScrollAnimation({ threshold: 0.2 })

  return (
    <section id="sobre" className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-12">
          <div 
            ref={imageRef}
            className={`md:w-1/2 w-full flex justify-center fade-in-left ${imageVisible ? 'visible' : ''}`}
          >
            <img
              src={draGreyceImage}
              alt="Dra. Greyce Kellen"
              className="rounded-lg shadow-lg w-full max-w-md h-auto object-cover transform transition-transform duration-300 hover:scale-105"
            />
          </div>
          <div 
            ref={contentRef}
            className={`md:w-1/2 fade-in-right ${contentVisible ? 'visible' : ''}`}
          >
            <h2 className="font-inter text-3xl md:text-4xl font-bold text-[#1C3A34] mb-6">
              Odontologia com propósito, precisão e arte.
            </h2>
            <p className="text-lg mb-6">
              A Dra. Greyce Kellen é cirurgiã-dentista especializada em odontologia estética e
              reabilitação oral. Com anos de experiência, alia técnica, tecnologia e sensibilidade
              humana para entregar sorrisos belos, saudáveis e personalizados.
            </p>
            <blockquote className="border-l-4 border-[#B58A3A] pl-6 py-2 mb-6 italic text-lg">
              "A beleza de um sorriso está no cuidado com cada detalhe, e esse é o meu compromisso
              com você."
            </blockquote>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center">
                <FiUser className="text-[#B58A3A] mr-2" size={20} />
                <span>Atendimento humanizado</span>
              </div>
              <div className="flex items-center">
                <FiActivity className="text-[#B58A3A] mr-2" size={20} />
                <span>Técnicas atualizadas</span>
              </div>
              <div className="flex items-center">
                <FiAward className="text-[#B58A3A] mr-2" size={20} />
                <span>Resultados naturais</span>
              </div>
              <div className="flex items-center">
                <FiHeart className="text-[#B58A3A] mr-2" size={20} />
                <span>Tratamento personalizado</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

