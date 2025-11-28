// Função para enviar dados para Google Forms ocultamente
// IMPORTANTE: Configure o ID do seu Google Form e os IDs dos campos
// na variável de ambiente ou diretamente aqui após criar o formulário

// ID do Google Form (extraído da URL: https://docs.google.com/forms/d/e/FORM_ID/viewform)
const GOOGLE_FORM_ID = import.meta.env.VITE_GOOGLE_FORM_ID || '1FAIpQLScGTIyRzjR3G-juHBxZjC8mxyXROlC2NcJa04ZGa0YlvtKMTg'

// URL do Google Forms para envio
const getGoogleFormUrl = () => {
  if (!GOOGLE_FORM_ID) return ''
  return `https://docs.google.com/forms/d/e/${GOOGLE_FORM_ID}/formResponse`
}

// Função para obter dados UTM formatados
const getFormattedUTMs = () => {
  const urlParams = new URLSearchParams(window.location.search)
  return {
    utm_source: urlParams.get('utm_source') || 'direct',
    utm_medium: urlParams.get('utm_medium') || 'none',
    utm_campaign: urlParams.get('utm_campaign') || '',
    utm_term: urlParams.get('utm_term') || '',
    utm_content: urlParams.get('utm_content') || '',
    gclid: urlParams.get('gclid') || '',
    fbclid: urlParams.get('fbclid') || '',
    ref: document.referrer || '',
    landing_page: window.location.href,
    timestamp: new Date().toISOString(),
    user_agent: navigator.userAgent || ''
  }
}

// Função para extrair informações do dispositivo
const getDeviceInfo = (userAgent) => {
  if (!userAgent) return 'Unknown'

  const isMobile = /Mobile|Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent)
  const isTablet = /iPad|Android(?=.*Tablet)|Windows Phone/i.test(userAgent)

  let deviceType = 'Desktop'
  if (isTablet) deviceType = 'Tablet'
  else if (isMobile) deviceType = 'Mobile'

  let browser = 'Unknown'
  if (userAgent.includes('Chrome')) browser = 'Chrome'
  else if (userAgent.includes('Firefox')) browser = 'Firefox'
  else if (userAgent.includes('Safari')) browser = 'Safari'
  else if (userAgent.includes('Edge')) browser = 'Edge'

  let os = 'Unknown'
  if (userAgent.includes('Windows')) os = 'Windows'
  else if (userAgent.includes('Mac')) os = 'macOS'
  else if (userAgent.includes('Linux')) os = 'Linux'
  else if (userAgent.includes('Android')) os = 'Android'
  else if (userAgent.includes('iOS')) os = 'iOS'

  return `${deviceType} - ${browser} - ${os}`
}

// Mapeamento dos IDs dos campos do Google Forms
// IDs identificados do Google Form
const GOOGLE_FORM_FIELD_IDS = {
  name: import.meta.env.VITE_GOOGLE_FORM_FIELD_NAME || 'entry.579502644',
  email: import.meta.env.VITE_GOOGLE_FORM_FIELD_EMAIL || 'entry.1563772331',
  phone: import.meta.env.VITE_GOOGLE_FORM_FIELD_PHONE || 'entry.735481546',
  service: import.meta.env.VITE_GOOGLE_FORM_FIELD_SERVICE || 'entry.797717274',
  message: import.meta.env.VITE_GOOGLE_FORM_FIELD_MESSAGE || 'entry.1984998120',
  source: import.meta.env.VITE_GOOGLE_FORM_FIELD_SOURCE || 'entry.1727155709', // Origem (form/whatsapp)
  utm_source: import.meta.env.VITE_GOOGLE_FORM_FIELD_UTM_SOURCE || 'entry.1345644630',
  utm_medium: import.meta.env.VITE_GOOGLE_FORM_FIELD_UTM_MEDIUM || 'entry.614770001',
  utm_campaign: import.meta.env.VITE_GOOGLE_FORM_FIELD_UTM_CAMPAIGN || 'entry.255473266',
  utm_term: import.meta.env.VITE_GOOGLE_FORM_FIELD_UTM_TERM || 'entry.XXXXXXX', // Campo não presente no formulário
  utm_content: import.meta.env.VITE_GOOGLE_FORM_FIELD_UTM_CONTENT || 'entry.1711998399',
  gclid: import.meta.env.VITE_GOOGLE_FORM_FIELD_GCLID || 'entry.864043970',
  fbclid: import.meta.env.VITE_GOOGLE_FORM_FIELD_FBCLID || 'entry.1529664859',
  referrer: import.meta.env.VITE_GOOGLE_FORM_FIELD_REFERRER || 'entry.1803182096',
  landing_page: import.meta.env.VITE_GOOGLE_FORM_FIELD_LANDING_PAGE || 'entry.1953467462',
  timestamp: import.meta.env.VITE_GOOGLE_FORM_FIELD_TIMESTAMP || 'entry.1521130790',
  user_agent: import.meta.env.VITE_GOOGLE_FORM_FIELD_USER_AGENT || 'entry.1879549516',
  device_info: import.meta.env.VITE_GOOGLE_FORM_FIELD_DEVICE_INFO || 'entry.1743151491',
}

// Função para enviar dados para Google Forms ocultamente
export const submitToGoogleForm = async (data, source = 'form') => {
  const FORM_URL = getGoogleFormUrl()
  
  if (!FORM_URL || !GOOGLE_FORM_ID) {
    console.warn('Google Form ID não configurado. Dados não serão salvos.')
    return { success: true, skipped: true }
  }

  try {
    // 🔍 DEBUG: Verificar URL do formulário
    console.log('🔗 URL do Google Form:', FORM_URL)
    console.log('🆔 ID do Google Form:', GOOGLE_FORM_ID)
    
    // Obter dados UTM formatados
    const utmData = getFormattedUTMs()

    // 🔍 DEBUG: Ver o que está sendo enviado
    console.log('🚀 Enviando para Google Forms:')
    console.log('Nome:', data.name)
    console.log('Email:', data.email)
    console.log('Telefone:', data.phone)
    console.log('Serviço:', data.service)
    console.log('Mensagem:', data.message)
    console.log('Origem:', source)
    console.log('UTM Data:', utmData)

    // Criar FormData
    const formData = new FormData()

    // Adicionar campos básicos
    if (data.name) {
      formData.append(GOOGLE_FORM_FIELD_IDS.name, data.name)
    }
    if (data.email) {
      formData.append(GOOGLE_FORM_FIELD_IDS.email, data.email)
    }
    if (data.phone) {
      formData.append(GOOGLE_FORM_FIELD_IDS.phone, data.phone)
    }
    if (data.service) {
      formData.append(GOOGLE_FORM_FIELD_IDS.service, data.service)
    }
    if (data.message) {
      formData.append(GOOGLE_FORM_FIELD_IDS.message, data.message)
    }

    // Adicionar origem (form/whatsapp)
    formData.append(GOOGLE_FORM_FIELD_IDS.source, source === 'form' ? 'Formulário Site' : 'Popup WhatsApp')

    // Adicionar dados UTM (sempre enviar, mesmo que vazios)
    formData.append(GOOGLE_FORM_FIELD_IDS.utm_source, utmData.utm_source || '')
    formData.append(GOOGLE_FORM_FIELD_IDS.utm_medium, utmData.utm_medium || '')
    
    // Enviar utm_campaign e utm_content (mesmo que vazios)
    formData.append(GOOGLE_FORM_FIELD_IDS.utm_campaign, utmData.utm_campaign || '')
    
    // utm_term só se o ID estiver configurado
    if (GOOGLE_FORM_FIELD_IDS.utm_term !== 'entry.XXXXXXX') {
      formData.append(GOOGLE_FORM_FIELD_IDS.utm_term, utmData.utm_term || '')
    }
    
    formData.append(GOOGLE_FORM_FIELD_IDS.utm_content, utmData.utm_content || '')
    
    // Adicionar IDs de clique e informações adicionais (sempre enviar, mesmo que vazios)
    formData.append(GOOGLE_FORM_FIELD_IDS.gclid, utmData.gclid || '')
    formData.append(GOOGLE_FORM_FIELD_IDS.fbclid, utmData.fbclid || '')
    formData.append(GOOGLE_FORM_FIELD_IDS.referrer, utmData.ref || '')
    
    // Sempre enviar landing_page, timestamp, user_agent e device_info (são importantes para tracking)
    formData.append(GOOGLE_FORM_FIELD_IDS.landing_page, utmData.landing_page)
    formData.append(GOOGLE_FORM_FIELD_IDS.timestamp, utmData.timestamp)
    formData.append(GOOGLE_FORM_FIELD_IDS.user_agent, utmData.user_agent)
    formData.append(GOOGLE_FORM_FIELD_IDS.device_info, getDeviceInfo(utmData.user_agent))

    // 🔍 DEBUG: Ver todos os dados do FormData
    console.log('📋 FormData completo:')
    for (let [key, value] of formData.entries()) {
      console.log(`${key}: ${value}`)
    }

    // Enviar para Google Forms usando fetch com no-cors
    // IMPORTANTE: Com no-cors, não conseguimos ver a resposta, mas o envio funciona
    console.log('📤 Iniciando envio para Google Forms usando fetch...')
    
    try {
      // IMPORTANTE: Não definir Content-Type manualmente quando usar FormData
      // O navegador define automaticamente com o boundary correto
      await fetch(FORM_URL, {
        method: 'POST',
        mode: 'no-cors', // Necessário para evitar CORS, mas não permite ver a resposta
        body: formData
      })
      
      console.log('✅ Requisição enviada para Google Forms (mode: no-cors)')
      console.log('ℹ️ Nota: Com mode no-cors, não é possível ver a resposta HTTP, mas os dados foram enviados')
      console.log('📊 Verifique a planilha do Google Sheets conectada para confirmar o recebimento dos dados')
      console.log('💡 Dica: Os dados podem levar alguns segundos para aparecer na planilha')
      
      return { success: true }
    } catch (fetchError) {
      // Com no-cors, erros de rede podem não ser capturados, mas tentamos mesmo assim
      console.warn('⚠️ Aviso ao enviar (pode ser normal com no-cors):', fetchError)
      return { success: true } // Retornamos success mesmo assim, pois com no-cors não sabemos se funcionou
    }
  } catch (error) {
    console.error('Erro ao enviar para Google Forms:', error)
    // Não bloqueia o fluxo mesmo se houver erro
    return { success: false, error: error.message }
  }
}

