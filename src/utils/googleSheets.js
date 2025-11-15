// Função para capturar parâmetros UTM da URL
const getUTMParams = () => {
  const urlParams = new URLSearchParams(window.location.search)
  return {
    utm_source: urlParams.get('utm_source') || '',
    utm_campaign: urlParams.get('utm_campaign') || '',
    utm_medium: urlParams.get('utm_medium') || '',
    utm_content: urlParams.get('utm_content') || ''
  }
}

// Função para enviar dados para Google Sheets via Google Apps Script Web App
// URL da Web App do Google Apps Script
const GOOGLE_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL || 'https://script.google.com/macros/s/AKfycbwZovJ9dIflNZQ0Pj3_JjAMcvY_GYO-cRLgz8JrWYtY8TP_hlapPUvmQx7qIy5npBO6/exec'

export const saveToGoogleSheets = async (data, source = 'form') => {
  // Se não houver URL configurada, apenas retorna sucesso (não quebra o fluxo)
  if (!GOOGLE_SCRIPT_URL) {
    console.warn('Google Sheets URL não configurada. Dados não serão salvos na planilha.')
    return { success: true, skipped: true }
  }

  try {
    // Capturar parâmetros UTM da URL
    const utmParams = getUTMParams()
    
    // Preparar dados na ordem correta da planilha:
    // DATA | NOME | EMAIL | TELEFONE | SERVIÇO | utm_source | utm_campaign | utm_medium | utm_content
    const formData = {
      date: new Date().toLocaleString('pt-BR', {
        dateStyle: 'short',
        timeStyle: 'short'
      }),
      name: data.name || '',
      email: data.email || '',
      phone: data.phone || '',
      service: data.service || '',
      utm_source: utmParams.utm_source,
      utm_campaign: utmParams.utm_campaign,
      utm_medium: utmParams.utm_medium,
      utm_content: utmParams.utm_content
    }

    // Criar um formulário HTML oculto e submetê-lo
    // Esta abordagem é mais confiável que fetch com no-cors
    const form = document.createElement('form')
    form.method = 'POST'
    form.action = GOOGLE_SCRIPT_URL
    form.target = 'hidden_iframe'
    form.style.display = 'none'
    
    // Criar iframe oculto para receber a resposta
    let iframe = document.getElementById('hidden_iframe')
    if (!iframe) {
      iframe = document.createElement('iframe')
      iframe.id = 'hidden_iframe'
      iframe.name = 'hidden_iframe'
      iframe.style.display = 'none'
      document.body.appendChild(iframe)
    }

    // Adicionar campos ao formulário
    Object.keys(formData).forEach(key => {
      const input = document.createElement('input')
      input.type = 'hidden'
      input.name = key
      input.value = formData[key]
      form.appendChild(input)
    })

    // Adicionar campo JSON para o Google Apps Script processar
    const jsonInput = document.createElement('input')
    jsonInput.type = 'hidden'
    jsonInput.name = 'data'
    jsonInput.value = JSON.stringify(formData)
    form.appendChild(jsonInput)

    // Adicionar formulário ao body, submeter e remover
    document.body.appendChild(form)
    form.submit()
    
    // Remover o formulário após um pequeno delay
    setTimeout(() => {
      document.body.removeChild(form)
    }, 1000)

    return { success: true }
  } catch (error) {
    console.error('Erro ao salvar no Google Sheets:', error)
    // Não bloqueia o fluxo mesmo se houver erro
    return { success: false, error: error.message }
  }
}

