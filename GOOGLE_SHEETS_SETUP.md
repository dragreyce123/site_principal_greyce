# Configuração da Integração com Google Sheets

Este guia explica como configurar a integração do site com Google Sheets para salvar os dados dos formulários.

## Passo 1: Planilha Google Sheets

A planilha já está criada e configurada com as seguintes colunas:
- DATA
- NOME
- EMAIL
- TELEFONE
- SERVIÇO
- utm_source
- utm_campaign
- utm_medium
- utm_content

Link da planilha: https://docs.google.com/spreadsheets/d/1TM4sglilxasDkE6EbfYSfkW1x_G44n43KjfwuTBUP7Q/edit

## Passo 2: Google Apps Script

O Google Apps Script já está criado e configurado.

Link do script: https://script.google.com/u/0/home/projects/1Hr7eyIB7ReCyKS8i92IeoAx7lhCM_4rrchaJ_GP_dTV3nqAE7rlHGRkr/edit

**Verificar o código do script:**

Certifique-se de que o script contém o seguinte código:

```javascript
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Processar dados de formulário HTML ou JSON
    let data = {};
    
    if (e.postData && e.postData.contents) {
      // Tentar processar como JSON primeiro
      try {
        data = JSON.parse(e.postData.contents);
      } catch (e) {
        // Se não for JSON, processar como form-data
        data = e.parameter;
      }
    } else if (e.parameter) {
      // Dados de formulário HTML
      data = e.parameter;
      
      // Se houver campo 'data' com JSON, usar ele
      if (data.data) {
        try {
          const jsonData = JSON.parse(data.data);
          data = { ...data, ...jsonData };
        } catch (e) {
          // Continuar com dados do formulário
        }
      }
    }
    
    // Preparar os dados na ordem correta das colunas:
    // DATA | NOME | EMAIL | TELEFONE | SERVIÇO | utm_source | utm_campaign | utm_medium | utm_content
    const row = [
      data.date || new Date().toLocaleString('pt-BR', {dateStyle: 'short', timeStyle: 'short'}),
      data.name || '',
      data.email || '',
      data.phone || '',
      data.service || '',
      data.utm_source || '',
      data.utm_campaign || '',
      data.utm_medium || '',
      data.utm_content || ''
    ];
    
    // Inserir na próxima linha disponível
    sheet.appendRow(row);
    
    // Retornar resposta simples para evitar problemas de CORS
    return ContentService.createTextOutput('Dados salvos com sucesso')
      .setMimeType(ContentService.MimeType.TEXT);
  } catch (error) {
    return ContentService.createTextOutput('Erro: ' + error.toString())
      .setMimeType(ContentService.MimeType.TEXT);
  }
}

function doGet(e) {
  return ContentService.createTextOutput('Google Sheets API está funcionando!')
    .setMimeType(ContentService.MimeType.TEXT);
}
```

Se o código estiver diferente, atualize-o conforme acima e salve (Ctrl+S ou Cmd+S).

## Passo 3: Implantar como Web App e Obter a URL

1. No Google Apps Script, clique no botão **Implantar** (canto superior direito)
2. Se já houver uma implantação existente:
   - Clique em **Gerenciar implantações**
   - Clique nos três pontos (⋮) ao lado da implantação existente
   - Selecione **Editar** ou crie uma **Nova implantação**
3. Se for uma nova implantação:
   - Clique no ícone de engrenagem ⚙️ ao lado de "Tipo" e selecione **Aplicativo da Web**
   - Configure:
     - **Descrição**: "API para salvar dados do formulário"
     - **Executar como**: "Eu"
     - **Quem tem acesso**: "Qualquer pessoa" (⚠️ IMPORTANTE: deve ser "Qualquer pessoa" para funcionar)
   - Clique em **Implantar**
4. **Copie a URL da Web App** (será algo como: `https://script.google.com/macros/s/.../exec`)
   - ⚠️ **IMPORTANTE**: A URL deve terminar com `/exec` (não `/dev`)
5. Se solicitado, clique em **Autorizar acesso** e conceda as permissões necessárias

## Passo 4: Configurar no Site

### Opção 1: Usando Variável de Ambiente (Recomendado)

1. Crie um arquivo `.env` na raiz do projeto:
```
VITE_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/SUA_URL_AQUI/exec
```

2. Reinicie o servidor de desenvolvimento

### Opção 2: Configurar Diretamente no Código

Edite o arquivo `src/utils/googleSheets.js` e substitua a linha:
```javascript
const GOOGLE_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL || ''
```

Por:
```javascript
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/SUA_URL_AQUI/exec'
```

## Teste

1. Preencha o formulário de contato ou o modal do WhatsApp
2. Verifique se os dados aparecem na planilha Google Sheets
3. O redirecionamento para o WhatsApp deve continuar funcionando normalmente

## Segurança

⚠️ **Importante**: A URL do Google Apps Script será visível no código do site. Para maior segurança:
- Use validação no Google Apps Script
- Considere usar um serviço intermediário (backend próprio)
- Limite o acesso à planilha se necessário

## Solução de Problemas

- **Dados não aparecem na planilha**: Verifique se a URL está correta e se o acesso está configurado como "Qualquer pessoa"
- **Erro de CORS**: O código já está configurado com `mode: 'no-cors'`, isso é normal
- **Permissões negadas**: Certifique-se de autorizar o acesso quando solicitado

