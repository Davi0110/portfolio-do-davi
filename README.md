# Fanal Forest Portfolio

Portfólio de página única desenvolvido com React e Vite, com estética de colagem editorial inspirada na Fanal Forest, na Ilha da Madeira. A página inclui perfil, tecnologias, projetos, contato, formulário validado e uma paisagem SVG em camadas com parallax.

## Estrutura

- `src/App.jsx`: conteúdo React e interações da página.
- `src/components/background/FanalForestBackground.jsx`: cenário SVG multicamada.
- `src/index.css`: estilos da paisagem, superfícies editoriais e animações.
- `tailwind.config.cjs`: utilitários compilados localmente para o CSS final.
- `index.html`: metadados e shell da aplicação Vite.

## Desenvolvimento

```sh
npm install
npm run dev
```

## Verificação e build

```sh
npm run lint
npm run build
```

O CSS do Tailwind é compilado durante o build; não há runtime Tailwind via CDN. O formulário de contato valida os campos e abre o cliente de e-mail configurado do visitante.
