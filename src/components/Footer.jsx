import React from 'react'
import { FiInstagram, FiFacebook } from 'react-icons/fi'
import logoCircular from '../assets/images/LOGO CIRCULAR.png'

const Footer = () => {

  return (
    <footer className="bg-[#1C3A34] text-white py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <img 
              src={logoCircular} 
              alt="Dra. Greyce Kellen" 
              className="h-24 md:h-28 mb-4 w-auto"
            />
            <p className="mb-4">
              Odontologia Estética e Reabilitação Oral com excelência e cuidado humanizado.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.instagram.com/dra.greycekellen/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white hover:text-[#B58A3A] transition"
                aria-label="Instagram"
              >
                <FiInstagram size={20} />
              </a>
              <a 
                href="https://www.facebook.com/draGreyceKellen" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white hover:text-[#B58A3A] transition"
                aria-label="Facebook"
              >
                <FiFacebook size={20} />
              </a>
            </div>
          </div>
          <div>
            <h3 className="font-inter text-xl font-semibold mb-4">Links Úteis</h3>
            <ul className="space-y-2">
              <li>
                <a href="#sobre" className="hover:text-[#B58A3A] transition">
                  Sobre
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-[#B58A3A] transition">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#diferenciais" className="hover:text-[#B58A3A] transition">
                  Diferenciais
                </a>
              </li>
              <li>
                <a href="#depoimentos" className="hover:text-[#B58A3A] transition">
                  Depoimentos
                </a>
              </li>
              <li>
                <a href="#contato" className="hover:text-[#B58A3A] transition">
                  Contato
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[#2a4e45] mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-center md:text-left">&copy; 2023 Dra. Greyce Kellen - Todos os direitos reservados</p>
            <p className="text-gray-300 text-xs text-center md:text-right">
              Desenvolvido por{' '}
              <a
                href="https://www.kvgroupbr.com.br/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-gray-200 transition-colors duration-300 font-semibold"
              >
                KV <span className="text-yellow-400 font-bold">Group</span>
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

