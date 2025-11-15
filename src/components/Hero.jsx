import React, { useState, useEffect } from 'react'
import img01 from '../assets/images/backgrounds/img01.png'
import img02 from '../assets/images/backgrounds/img02.png'
import img03 from '../assets/images/backgrounds/img03.png'

const Hero = () => {
  const [currentImage, setCurrentImage] = useState(0)
  const images = [img01, img02, img03]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length)
    }, 5000) // Muda a imagem a cada 5 segundos

    return () => clearInterval(interval)
  }, [images.length])

  return (
    <section className="relative pt-36 pb-28 px-6 overflow-hidden min-h-[80vh] flex items-center">
      {/* Carrossel de imagens de fundo */}
      <div className="absolute inset-0 z-0">
        {images.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentImage 
                ? 'opacity-100 scale-100' 
                : 'opacity-0 scale-105'
            }`}
            style={{
              backgroundImage: `url(${img})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }}
          />
        ))}
      </div>
      
      {/* Overlay com transparência */}
      <div className="absolute inset-0 z-10 bg-black bg-opacity-40 transition-opacity duration-1000" />
      
      {/* Conteúdo */}
      <div className="relative z-20 max-w-5xl mx-auto text-center px-4 animate-fadeInUp">
        <h1 className="font-inter text-5xl md:text-6xl font-bold text-white mb-4 md:mb-5 leading-tight drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)] animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
          Seu novo sorriso começa aqui.
        </h1>
        <p className="text-base md:text-lg text-white mb-4 md:mb-5 max-w-4xl mx-auto drop-shadow-[0_2px_6px_rgba(0,0,0,0.7)] font-light animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
          Estética Dental e Reabilitação Oral com Técnica, Cuidado e Amor ao Detalhe
        </p>
        <p className="text-base md:text-lg text-white mb-10 md:mb-12 max-w-3xl mx-auto drop-shadow-[0_2px_6px_rgba(0,0,0,0.7)] leading-relaxed opacity-95 font-light text-center animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
          Há mais de 15 anos dedicando-se a transformar sorrisos, a Dra. Greyce Kellen une experiência, precisão técnica e um atendimento verdadeiramente humano. O foco vai além dos dentes: é sobre elevar autoestima, resgatar confiança e proporcionar bem-estar. Cada paciente é acolhido com atenção, carinho e um olhar individualizado para que o sorriso final seja tão bonito quanto a sensação de ter sido bem cuidado.
        </p>
        <a
          href="#contato"
          className="bg-[#B58A3A] hover:bg-[#9c7732] text-white px-10 py-4 md:px-12 md:py-5 rounded-md font-semibold text-lg transition-all duration-300 inline-block shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 btn-hover-effect relative overflow-hidden animate-fadeInUp"
          style={{ animationDelay: '0.4s' }}
        >
          <span className="relative z-10">Agendar minha avaliação</span>
        </a>
      </div>
    </section>
  )
}

export default Hero

