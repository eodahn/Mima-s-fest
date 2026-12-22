# MimasFest Digital Platform

Protótipo navegável do Espaço Mima's Fest, desenvolvido para apresentação comercial. Informações comerciais não confirmadas e recursos transacionais são simulados ou identificados como pendentes.

## Requisitos

- Node.js 24
- npm 11

## Comandos

```powershell
npm run dev
npm run build
npm run lint
npm run preview
```

O servidor de desenvolvimento Vite usa, normalmente, `http://localhost:5173/`.

## Estado atual

A Home comercial está disponível em `/` e a jornada institucional em `/conheca`. As demais rotas públicas ainda exibem uma página de construção. Consulte [ROADMAP.md](ROADMAP.md), [ARCHITECTURE.md](ARCHITECTURE.md), [SECURITY.md](SECURITY.md) e [PRODUCTION_REQUIREMENTS.md](PRODUCTION_REQUIREMENTS.md) antes de ampliar o escopo.

## Dados e mídia

Dados institucionais ficam em `src/core/config`. Imagens autorizadas poderão ser registradas em `src/core/config/media.ts`; enquanto isso, o site mostra placeholders identificados. O `localStorage` existente é exclusivo para demonstração e não deve receber dados pessoais ou financeiros reais.
