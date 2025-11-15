import React from 'react'
import { FiStar } from 'react-icons/fi'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const TestimonialCard = ({ testimonial, index }) => {
  const [cardRef, cardVisible] = useScrollAnimation({ 
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  })

  return (
    <div 
      ref={cardRef}
      className={`bg-white p-8 rounded-lg shadow-sm flex flex-col card-hover fade-in-up ${cardVisible ? 'visible' : ''}`}
      style={{ transitionDelay: `${index * 0.15}s` }}
    >
      <div className="flex mb-4">
        {[...Array(5)].map((_, i) => (
          <FiStar key={i} className="text-[#B58A3A] w-5 h-5 fill-[#B58A3A]" />
        ))}
      </div>
      <p className="text-gray-600 mb-6 italic flex-grow whitespace-pre-line">{testimonial.text}</p>
      <div className="flex items-center mt-auto">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className="w-12 h-12 rounded-full mr-4"
        />
        <div>
          <h4 className="font-semibold">{testimonial.name}</h4>
          <p className="text-sm text-gray-500">{testimonial.role}</p>
        </div>
      </div>
    </div>
  )
}

const Testimonials = () => {
  const [titleRef, titleVisible] = useScrollAnimation({ threshold: 0.2 })
  const [descriptionRef, descriptionVisible] = useScrollAnimation({ threshold: 0.2 })
  const testimonials = [
    {
      text: '"Recomendo com toda certeza, excelente no que faz 💕"',
      name: 'Mariana S.',
      role: 'Paciente de Clareamento',
      image: 'http://static.photos/people/100x100/3',
    },
    {
      text: `"Boa tarde ✨🌻✨\n\nAlém de cuidar da minha saúde bucal, também cuida da minha autoestima. Sou feliz com o atendimento e serviços.\n\nExcelente atendimento, principalmente por parte da Dra. Greyce. Excelente serviço, por conta dela meu sorriso me orna melhor. Só tenho a agradecer🌻🌸🌻"`,
      name: 'Ana L.',
      role: 'Paciente de Lentes de Contato',
      image: 'http://static.photos/people/100x100/1',
    },
    {
      text: `"Está minha Dra não existe! Você é incrível, não mesmo!\n\nBelíssima profissional parabéns Dra Greyce amo o seu trabalho 🙏😍🌹🙏"`,
      name: 'nadiamoraesdesouza',
      role: 'Paciente de Implantes',
      image: 'http://static.photos/people/100x100/2',
    },
  ]

  return (
    <section id="depoimentos" className="py-20 px-6 bg-[#f9f9f9]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 
            ref={titleRef}
            className={`font-inter text-3xl md:text-4xl font-bold text-[#1C3A34] mb-4 fade-in-up ${titleVisible ? 'visible' : ''}`}
          >
            Histórias reais. Sorrisos transformados.
          </h2>
          <p 
            ref={descriptionRef}
            className={`text-lg max-w-3xl mx-auto fade-in-up ${descriptionVisible ? 'visible' : ''}`}
            style={{ transitionDelay: '0.1s' }}
          >
            Centenas de pacientes já confiaram em nosso trabalho e viveram a experiência de
            transformar o sorriso — e a autoestima.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials

