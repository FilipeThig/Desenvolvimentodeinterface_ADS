# MPB! – Música Popular Brasileira

Página informativa sobre a MPB, feita com HTML, CSS e JavaScript puros. O site explica o que é o gênero, como ele surgiu nos anos 1960 e apresenta três cantores de referência.

## Sobre o projeto

- **Tema:** Música Popular Brasileira (MPB)
- **Público:** estudantes e curiosos que querem conhecer o básico sobre o gênero de forma rápida e visual
- **Autor:** Filipe Thiago

## Funcionalidades

- Texto introdutório sobre a origem e o significado da MPB
- Lista de cantores de referência: Chico Buarque, Caetano Veloso e Gilberto Gil
- Ao clicar no nome de um cantor, a foto dele aparece ou some
- Link para a página da MPB na Wikipédia
- Layout adaptado para telas pequenas

## Estrutura de arquivos

```
.
├── index.html     # Estrutura e conteúdo da página
├── style.css      # Estilos (cores, fontes e layout)
├── script.js      # Mostrar e esconder as fotos
├── chico.png      # Foto de Chico Buarque
├── caetano.png    # Foto de Caetano Veloso
├── gi.png         # Foto de Gilberto Gil
└── README.md
```

## Como executar

1. Baixe ou clone o projeto e mantenha todos os arquivos na mesma pasta.
2. Abra o arquivo `index.html` em qualquer navegador.

Não é preciso instalar nada nem usar servidor.

## Tecnologias e recursos

**HTML**
- `lang="pt-br"` e meta viewport
- Títulos (`h1`, `h2`), parágrafos, lista ordenada (`ol`) e rodapé (`footer`)
- Imagens com texto alternativo (`alt`)
- Link externo com `target="_blank"` e `rel="noopener"`

**CSS**
- Variáveis (`:root`) para cores e fontes
- Flexbox para colocar as fotos lado a lado
- `clamp()`, `linear-gradient`, `::after`, `::marker` e `object-fit`
- `:focus-visible` e `prefers-reduced-motion`
- `media query` para telas pequenas

**JavaScript**
- `querySelectorAll` e `forEach`
- `addEventListener` para clique e teclado
- Atributo `hidden` para mostrar e esconder as fotos

## Design e usabilidade

- **Cores:** verde, amarelo e azul, inspiradas nas cores do Brasil, com uma faixa tricolor embaixo do título
- **Tipografia:** títulos com serifa, texto sem serifa e largura de parágrafo limitada para facilitar a leitura
- **Fotos:** todas com o mesmo tamanho e uma sombra amarela
- **Acessibilidade:** os nomes dos cantores funcionam pelo teclado (Tab, Enter e Espaço), têm contorno visível no foco e usam `aria-expanded` para leitores de tela
