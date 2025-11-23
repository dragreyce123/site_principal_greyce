import React, { useState } from 'react'
import { FiMapPin, FiPhone, FiMail, FiClock } from 'react-icons/fi'
import { redirectToWhatsApp } from '../utils/whatsapp'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const Contact = () => {
  const [titleRef, titleVisible] = useScrollAnimation({ threshold: 0.2 })
  const [descriptionRef, descriptionVisible] = useScrollAnimation({ threshold: 0.2 })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    await redirectToWhatsApp(formData, undefined, 'form')
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: '',
    })
  }

  return (
    <section id="contato" className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 
            ref={titleRef}
            className={`font-inter text-3xl md:text-4xl font-bold text-[#1C3A34] mb-4 fade-in-up ${titleVisible ? 'visible' : ''}`}
          >
            Vamos transformar seu sorriso juntos
          </h2>
          <p 
            ref={descriptionRef}
            className={`text-lg fade-in-up ${descriptionVisible ? 'visible' : ''}`}
            style={{ transitionDelay: '0.1s' }}
          >
            Agende sua avaliação personalizada e descubra o tratamento ideal para você.
          </p>
        </div>
        <div className="flex flex-col md:flex-row gap-12">
          <div className="md:w-1/2">
            <form onSubmit={handleSubmit} className="bg-[#f9f9f9] p-8 rounded-lg shadow-sm">
              <div className="mb-6">
                <label htmlFor="name" className="block text-gray-700 mb-2">
                  Nome Completo
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#B58A3A]"
                  required
                />
              </div>
              <div className="mb-6">
                <label htmlFor="email" className="block text-gray-700 mb-2">
                  E-mail
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#B58A3A]"
                  required
                />
              </div>
              <div className="mb-6">
                <label htmlFor="phone" className="block text-gray-700 mb-2">
                  Telefone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#B58A3A]"
                  required
                />
              </div>
              <div className="mb-6">
                <label htmlFor="service" className="block text-gray-700 mb-2">
                  Serviço de Interesse
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#B58A3A]"
                  required
                >
                  <option value="">Selecione um serviço</option>
                  <option value="implante">Implante Dentário</option>
                  <option value="faceta-resina">Facetas de Resina</option>
                  <option value="faceta">Facetas de Porcelana</option>
                  <option value="clareamento">Clareamento Dental</option>
                  <option value="lente">Lentes de Contato Dental</option>
                  <option value="outro">Outro</option>
                </select>
              </div>
              <div className="mb-6">
                <label htmlFor="message" className="block text-gray-700 mb-2">
                  Mensagem
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#B58A3A]"
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-[#B58A3A] hover:bg-[#9c7732] text-white px-6 py-4 rounded-md font-medium transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] btn-hover-effect relative overflow-hidden shadow-md hover:shadow-lg"
              >
                <span className="relative z-10">Enviar Mensagem</span>
              </button>
            </form>
          </div>
          <div className="md:w-1/2">
            <div className="space-y-6">
              <div className="flex items-start">
                <FiMapPin className="text-[#B58A3A] mr-4 mt-1" size={20} />
                <div>
                  <h4 className="font-semibold">Endereço</h4>
                  <p className="text-gray-600">
                    Av. Dr. Theomario Pinto da Costa, 811 - SALA-1109<br />
                    Chapada, Manaus - AM, 69050-055<br />
                    <span className="text-sm italic">Edifício Skye Platinum Offices</span>
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <FiPhone className="text-[#B58A3A] mr-4 mt-1" size={20} />
                <div>
                  <h4 className="font-semibold">Telefone</h4>
                  <p className="text-gray-600">(92) 98410-5568</p>
                </div>
              </div>
              <div className="flex items-start">
                <FiMail className="text-[#B58A3A] mr-4 mt-1" size={20} />
                <div>
                  <h4 className="font-semibold">E-mail</h4>
                  <p className="text-gray-600">contato@greycekellen.com.br</p>
                </div>
              </div>
              <div className="flex items-start">
                <FiClock className="text-[#B58A3A] mr-4 mt-1" size={20} />
                <div>
                  <h4 className="font-semibold">Horário de Atendimento</h4>
                  <p className="text-gray-600">
                    Segunda a Sexta: 8:30 às 18:30<br />
                    Sábado: 8:30 às 12:30
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-8">
              <div className="w-full h-64 md:h-80 rounded-lg overflow-hidden shadow-md">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3983.9!2d-60.034425!3d-3.0928873!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x926c1194097b6b8f%3A0xefef19276ba4345a!2sEDIF%C3%8DCIO%20SKYe%20PLATINUM%20OFFICES!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localização da Clínica Dra. Greyce Kellen - Edifício Skye Platinum Offices"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact

