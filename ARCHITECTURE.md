# Arquitetura

## Implementação atual

- `src/core/config`: dados da empresa, conteúdo da Home e slots de mídia.
- `src/campaigns`: campanha ativa e anúncio, persistidos em `localStorage`.
- `src/mock-services`: wrapper versionado de `localStorage`, `VideoRepository` e `ReviewRepository` locais.
- `src/design-system`: botão, logo, seções, placeholders de imagem, animações e formas.
- `src/institutional`: layout público, Home e tela genérica de rota pendente.

O roteamento está em `src/App.tsx`; `/` e `/conheca` estão implementadas. O layout público fornece announcement bar, header, footer, skip link, indicador de demonstração e rolagem entre rotas.

## Evolução planejada

À medida que as jornadas forem implementadas, separar interfaces de repositório de suas fontes locais: `VideoRepository`, `ReviewRepository`, `EventRepository`, `PackageRepository`, `BookingRepository`, `CampaignRepository`, `ChatService` e `PaymentGateway`. APIs, pagamentos e autenticação não devem ser implementados no frontend como fonte de verdade.

Os dados comerciais devem permanecer em configurações ou repositórios, não em componentes. Recursos externos (mapas e YouTube) devem possuir fallback para apresentação offline.
