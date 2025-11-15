// Função para formatar mensagem do WhatsApp
export const formatWhatsAppMessage = (data) => {
  const { name, phone, service, message, email } = data
  
  const serviceNames = {
    implante: 'Implante Dentário',
    faceta: 'Facetas de Porcelana',
    'faceta-resina': 'Facetas de Resina',
    clareamento: 'Clareamento Dental',
    lente: 'Lentes de Contato Dental',
    outro: 'Outro'
  }

  let messageText = `Olá! Gostaria de agendar uma avaliação.\n\n`
  messageText += `*Informações:*\n`
  messageText += `👤 Nome: ${name}\n`
  messageText += `📞 Telefone: ${phone}\n`
  
  if (email) {
    messageText += `📧 E-mail: ${email}\n`
  }
  
  if (service) {
    messageText += `🦷 Serviço de Interesse: ${serviceNames[service] || service}\n`
  }
  
  if (message) {
    messageText += `\n💬 Mensagem:\n${message}`
  }

  return encodeURIComponent(messageText)
}

// Função para redirecionar para WhatsApp
// IMPORTANTE: Altere o número abaixo para o número real do WhatsApp (formato: código do país + DDD + número, sem espaços ou caracteres especiais)
// Exemplo: Para (11) 98765-4321, use: 5511987654321
const WHATSAPP_NUMBER = '559284105568' // WhatsApp: +55 92 8410-5568

export const redirectToWhatsApp = async (data, phoneNumber = WHATSAPP_NUMBER, source = 'form') => {
  // Importar dinamicamente para evitar problemas de inicialização
  const { submitToGoogleForm } = await import('./googleForms')
  
  // Enviar dados para Google Form ocultamente (que salva automaticamente na planilha)
  await submitToGoogleForm(data, source)
  
  // Rastrear evento Lead no Meta Pixel
  if (typeof window !== 'undefined' && window.fbq) {
    try {
      window.fbq('track', 'Lead', {
        content_name: source === 'form' ? 'Formulário Site' : 'Popup WhatsApp',
        content_category: data.service || 'Geral'
      })
      console.log('✅ Evento Lead rastreado no Meta Pixel')
    } catch (error) {
      console.warn('⚠️ Erro ao rastrear evento Lead no Meta Pixel:', error)
    }
  }
  
  // Redirecionar para WhatsApp
  const message = formatWhatsAppMessage(data)
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`
  window.open(whatsappUrl, '_blank')
}

