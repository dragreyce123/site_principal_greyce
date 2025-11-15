# Configuração da Integração com Google Forms

Este guia explica como configurar a integração do site com Google Forms, que integra automaticamente com Google Sheets.

**IMPORTANTE**: Os dados do formulário do site serão enviados automaticamente para o Google Forms (ocultamente), sem redirecionar o usuário. O Google Forms salvará automaticamente os dados na planilha conectada.

## Passo 1: Criar um Google Form

1. Acesse [Google Forms](https://forms.google.com)
2. Crie um novo formulário
3. Adicione os seguintes campos (na ordem que você deseja na planilha):
   - **Nome Completo** (resposta curta)
   - **E-mail** (resposta curta)
   - **Telefone** (resposta curta)
   - **Serviço** (menu suspenso ou múltipla escolha)
   - **Mensagem** (parágrafo) - opcional
   - **Origem** (resposta curta) - para identificar se veio do formulário do site ou popup WhatsApp
   - **utm_source** (resposta curta) - opcional
   - **utm_medium** (resposta curta) - opcional
   - **utm_campaign** (resposta curta) - opcional
   - **utm_term** (resposta curta) - opcional
   - **utm_content** (resposta curta) - opcional
   - **gclid** (resposta curta) - opcional (Google Click ID)
   - **fbclid** (resposta curta) - opcional (Facebook Click ID)
   - **Referrer** (resposta curta) - opcional (página de origem)
   - **Landing Page** (resposta curta) - opcional (URL da página de destino)
   - **Timestamp** (resposta curta) - opcional (data/hora do envio)
   - **User Agent** (parágrafo) - opcional (informações do navegador)
   - **Device Info** (resposta curta) - opcional (tipo de dispositivo, navegador, OS)

4. Configure o formulário:
   - Clique em **Configurações** (ícone de engrenagem)
   - Em **Respostas**, ative **Coletar endereços de e-mail** (opcional)
   - Em **Apresentação**, configure conforme necessário

## Passo 2: Conectar com Google Sheets

1. No Google Form, clique na aba **Respostas**
2. Clique no ícone do Google Sheets 📊
3. Selecione **Criar uma nova planilha** ou **Selecionar planilha existente**
4. Se usar a planilha existente, selecione a planilha: https://docs.google.com/spreadsheets/d/1TM4sglilxasDkE6EbfYSfkW1x_G44n43KjfwuTBUP7Q/edit
5. Os dados serão salvos automaticamente na planilha quando o formulário for preenchido

## Passo 3: Obter o ID do Formulário

1. No Google Form, clique em **Enviar** (canto superior direito)
2. Selecione o ícone de link 🔗
3. **Copie o link do formulário** (será algo como: `https://docs.google.com/forms/d/e/FORM_ID/viewform`)
4. **Extraia o FORM_ID** da URL:
   - A URL tem o formato: `https://docs.google.com/forms/d/e/FORM_ID/viewform`
   - O `FORM_ID` é a parte entre `/e/` e `/viewform`
   - Exemplo: Se a URL é `https://docs.google.com/forms/d/e/1FAIpQLSc20WRTxxBCn0pGGMbwJI65QPf5ZB_wYluon364XqCbgjqhDg/viewform`
   - O `FORM_ID` é: `1FAIpQLSc20WRTxxBCn0pGGMbwJI65QPf5ZB_wYluon364XqCbgjqhDg`

## Passo 4: Configurar no Site

### Opção 1: Usando Variável de Ambiente (Recomendado)

1. Crie um arquivo `.env` na raiz do projeto:
```
VITE_GOOGLE_FORM_ID=1FAIpQLSc20WRTxxBCn0pGGMbwJI65QPf5ZB_wYluon364XqCbgjqhDg
```

2. Reinicie o servidor de desenvolvimento

### Opção 2: Configurar Diretamente no Código

Edite o arquivo `src/utils/googleForms.js` e substitua a linha:
```javascript
const GOOGLE_FORM_ID = import.meta.env.VITE_GOOGLE_FORM_ID || ''
```

Por:
```javascript
const GOOGLE_FORM_ID = '1FAIpQLSc20WRTxxBCn0pGGMbwJI65QPf5ZB_wYluon364XqCbgjqhDg'
```

## Passo 5: Obter os IDs dos Campos do Google Forms

**IMPORTANTE**: Você precisa obter os IDs dos campos do Google Forms para que os dados sejam enviados corretamente.

### Método 1: Inspecionar o HTML do Formulário

1. Abra o Google Form no navegador
2. Clique com o botão direito em um campo e selecione **Inspecionar** (ou pressione F12)
3. No código HTML, procure por `name="entry.XXXXXXX"` onde XXXXXXX é o ID do campo
4. Anote os IDs de cada campo

### Método 2: Usar a URL Pré-preenchida

1. No Google Form, clique em **Enviar** > **🔗 Link**
2. Copie o link do formulário
3. Adicione `?entry.XXXXXXX=teste` na URL (substitua XXXXXXX pelo ID do campo)
4. Abra a URL no navegador - se o campo aparecer preenchido, você tem o ID correto
5. Repita para cada campo

### Método 3: Usar Ferramentas de Desenvolvimento

1. Abra o Google Form no navegador
2. Pressione F12 para abrir as ferramentas de desenvolvedor
3. Vá para a aba **Console**
4. Execute o seguinte código JavaScript:
```javascript
document.querySelectorAll('input, textarea, select').forEach(el => {
  if (el.name && el.name.startsWith('entry.')) {
    console.log(el.name, el.type || el.tagName);
  }
});
```
5. Os IDs dos campos aparecerão no console

## Passo 6: Configurar os IDs dos Campos no Site

Após obter os IDs dos campos, configure-os no arquivo `.env`:

```
VITE_GOOGLE_FORM_ID=1FAIpQLSc20WRTxxBCn0pGGMbwJI65QPf5ZB_wYluon364XqCbgjqhDg
VITE_GOOGLE_FORM_FIELD_NAME=entry.1714807403
VITE_GOOGLE_FORM_FIELD_EMAIL=entry.182651658
VITE_GOOGLE_FORM_FIELD_PHONE=entry.1003122736
VITE_GOOGLE_FORM_FIELD_SERVICE=entry.1190233945
VITE_GOOGLE_FORM_FIELD_MESSAGE=entry.2088552847
VITE_GOOGLE_FORM_FIELD_SOURCE=entry.1863634779
VITE_GOOGLE_FORM_FIELD_UTM_SOURCE=entry.609614134
VITE_GOOGLE_FORM_FIELD_UTM_MEDIUM=entry.1697318618
VITE_GOOGLE_FORM_FIELD_UTM_CAMPAIGN=entry.1102663734
VITE_GOOGLE_FORM_FIELD_UTM_TERM=entry.1889002776
VITE_GOOGLE_FORM_FIELD_UTM_CONTENT=entry.1649751135
VITE_GOOGLE_FORM_FIELD_GCLID=entry.838135434
VITE_GOOGLE_FORM_FIELD_FBCLID=entry.540138108
VITE_GOOGLE_FORM_FIELD_REFERRER=entry.1441917657
VITE_GOOGLE_FORM_FIELD_LANDING_PAGE=entry.1474553484
VITE_GOOGLE_FORM_FIELD_TIMESTAMP=entry.266399907
VITE_GOOGLE_FORM_FIELD_USER_AGENT=entry.608855165
VITE_GOOGLE_FORM_FIELD_DEVICE_INFO=entry.1419377696
```

**Nota**: Os IDs acima são apenas exemplos. Você precisa obter os IDs reais dos seus campos do Google Form.

Ou edite diretamente o arquivo `src/utils/googleForms.js` e substitua os valores `'entry.XXXXXXX'` pelos IDs reais dos campos.

## Como Funciona

1. Cliente preenche o formulário do site ou o modal do WhatsApp
2. **Os dados são enviados automaticamente para o Google Forms (ocultamente)** usando `FormData` e `fetch` com `mode: 'no-cors'` - sem redirecionar o usuário
3. O sistema captura automaticamente:
   - Dados do formulário (nome, email, telefone, serviço, mensagem)
   - Parâmetros UTM da URL (utm_source, utm_medium, utm_campaign, utm_term, utm_content)
   - IDs de clique (gclid, fbclid)
   - Informações do navegador (referrer, landing page, user agent, device info)
   - Timestamp do envio
4. Google Form salva automaticamente os dados na planilha Google Sheets conectada
5. Cliente é redirecionado imediatamente para o WhatsApp

## Vantagens do Google Forms

✅ Integração automática com Google Sheets  
✅ Não requer Google Apps Script  
✅ Coleta de dados confiável  
✅ Histórico de respostas no próprio Google Forms  
✅ Envio oculto - usuário não vê o Google Form  
✅ Redirecionamento direto para o WhatsApp  

## Notas Importantes

- **Os dados são enviados ocultamente** - o usuário não vê o Google Form
- O envio usa `fetch` com `mode: 'no-cors'` e `FormData`, que funciona perfeitamente com Google Forms
- O redirecionamento para o WhatsApp acontece imediatamente após o envio
- Os parâmetros UTM são capturados automaticamente da URL e enviados para o Google Forms
- Informações adicionais como device info, user agent, referrer e timestamp são capturadas automaticamente
- Se o Google Form não estiver configurado ou os IDs dos campos estiverem incorretos, o redirecionamento para o WhatsApp ainda funcionará normalmente
- **É essencial configurar os IDs dos campos corretamente** para que os dados sejam salvos na planilha
- Você pode ver os dados sendo enviados no console do navegador (F12 > Console) para debug

