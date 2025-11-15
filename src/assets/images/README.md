# Pasta de Imagens e Logos

Esta pasta é destinada para armazenar logos e imagens em formato PNG (ou outros formatos de imagem) que serão utilizadas no site.

## Como usar

### Importar uma imagem em um componente React:

```javascript
import logo from '../assets/images/nome-do-logo.png'

// No JSX:
<img src={logo} alt="Logo" />
```

### Ou usar diretamente (se estiver na pasta public):

Se preferir colocar as imagens na pasta `public/images`, você pode referenciar diretamente:

```javascript
<img src="/images/nome-do-logo.png" alt="Logo" />
```

## Estrutura recomendada

- `logos/` - Para logos da empresa, parceiros, etc.
- `icons/` - Para ícones personalizados
- `banners/` - Para banners e imagens promocionais

