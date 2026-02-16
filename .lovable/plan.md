
Objetivo
- Atualizar a favicon do site para usar a imagem enviada (logo “CORDONI”), garantindo que ela apareça corretamente na aba do navegador e em atalhos (mobile/desktop).

O que vou checar antes de alterar
- O arquivo `index.html` atualmente não possui nenhuma tag de favicon (`<link rel="icon" ...>`).
- A pasta `public/` atualmente só contém `public/images/` e não tem favicon.
- A imagem enviada está em `user-uploads://275519984_688586688840953_8213111146786646913_n.jpg` (formato JPG). Podemos usar JPG como favicon, mas PNG tende a ser o padrão mais compatível e “limpo” em alguns navegadores.

Implementação (passo a passo)
1) Adicionar o arquivo de favicon ao projeto
- Copiar a imagem enviada para a pasta `public/` para ser servida na raiz do site:
  - `public/favicon.jpg`
- (Opcional recomendado, se necessário pela aparência) Criar uma versão PNG otimizada (se a imagem tiver fundo claro e você quiser preservar melhor a nitidez):
  - `public/favicon.png`
  - Manteremos apenas uma referência no HTML (PNG preferencial; JPG como fallback se necessário).

2) Referenciar a favicon no `index.html`
- Inserir no `<head>` as tags:
  - Favicon padrão:
    - `<link rel="icon" href="/favicon.png" type="image/png" />` (se usarmos PNG)
    - ou `<link rel="icon" href="/favicon.jpg" type="image/jpeg" />` (se mantivermos JPG)
  - (Recomendado) Ícone para iOS:
    - `<link rel="apple-touch-icon" href="/favicon.png" />`
  - (Opcional) Para melhor compatibilidade:
    - `<meta name="theme-color" content="#0B0B0C" />` (combina com o visual premium do site)

3) Validação no Preview
- Abrir o preview e confirmar:
  - O ícone aparece na aba do navegador.
  - Em hard refresh (Ctrl+Shift+R / Cmd+Shift+R), o ícone continua correto.
- Observação: alguns navegadores fazem cache agressivo do favicon; se parecer “não mudou”, o hard refresh normalmente resolve.

4) (Opcional) Ajuste fino de legibilidade do ícone
- Se a favicon ficar “apagada” em tamanhos pequenos (16x16 / 32x32), posso:
  - Criar uma versão mais simplificada (apenas o monograma “MC” centralizado), mantendo o mesmo estilo da marca, para legibilidade máxima.
  - Isso melhora muito a percepção premium em abas pequenas.

Arquivos que serão alterados
- Adicionar (novo):
  - `public/favicon.jpg` (a partir do upload)
  - (Opcional) `public/favicon.png` (versão otimizada)
- Editar:
  - `index.html` (inserir as tags `<link rel="icon">` e opcionalmente `apple-touch-icon`)

Critérios de aceite
- A favicon nova aparece no Preview e permanece após hard refresh.
- Não impacta performance (arquivo pequeno em `public/`, carregamento imediato).
- Favicon fica nítida e reconhecível em desktop e mobile.

Risco conhecido (cache)
- Se o navegador “grudar” na favicon antiga, o procedimento de hard refresh/limpar cache do site resolve. Se necessário, posso versionar a URL (ex.: `/favicon.png?v=2`) para forçar atualização.
