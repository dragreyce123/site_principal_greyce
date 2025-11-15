import React, { useState } from 'react'
import { FiX } from 'react-icons/fi'
import { redirectToWhatsApp } from '../utils/whatsapp'

const WhatsAppModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    await redirectToWhatsApp(formData, undefined, 'whatsapp')
    setFormData({
      name: '',
      phone: '',
      service: '',
    })
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6 relative animate-fadeIn">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 transition"
        >
          <FiX size={24} />
        </button>
        
        <div className="mb-6">
          <h3 className="font-inter text-2xl font-bold text-[#1C3A34] mb-2">
            Fale conosco pelo WhatsApp
          </h3>
          <p className="text-gray-600 text-sm">
            Preencha seus dados e seremos redirecionados para o WhatsApp
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="modal-name" className="block text-gray-700 mb-2 text-sm font-medium">
              Nome Completo
            </label>
            <input
              type="text"
              id="modal-name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#25D366]"
              required
            />
          </div>

          <div>
            <label htmlFor="modal-phone" className="block text-gray-700 mb-2 text-sm font-medium">
              Telefone
            </label>
            <input
              type="tel"
              id="modal-phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="(11) 99999-9999"
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#25D366]"
              required
            />
          </div>

          <div>
            <label htmlFor="modal-service" className="block text-gray-700 mb-2 text-sm font-medium">
              Serviço Desejado
            </label>
            <select
              id="modal-service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#25D366]"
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

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition font-medium"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-md transition-all duration-300 font-medium transform hover:scale-[1.02] active:scale-[0.98] btn-hover-effect relative overflow-hidden shadow-md hover:shadow-lg"
            >
              <span className="relative z-10">Enviar para WhatsApp</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default WhatsAppModal

