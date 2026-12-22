# Changelog

## 17/12/2026 — Etapa 2.2 — Redesign espacial e Hero imersiva

- Centralizada a paleta Mima's Universe e atualizados os componentes para a nova identidade espacial.
- Reconstruída a Hero em largura integral, com nome e CTA centralizados sobre mídia configurável.
- Adicionado fallback branco e suporte para imagem, GIF, vídeo HTML5 e embed, sem conteúdo externo.
- Unificada a Home em Galactic Blue após a onda e definido Footer em Deep Space.
- Adicionados ornamentos SVG discretos de órbita e constelação às seções espaciais.

## 17/12/2026 — Refinamento da Hero

- Compactada a composição da Hero para favorecer a visibilidade da faixa animada na primeira dobra desktop.
- Substituído o card roxo ilustrativo por `HeroMedia`, um container branco preparado para imagem, GIF, vídeo HTML5 ou embed.
- Mantido no fallback demonstrativo apenas o nome Mima's Fest e o CTA para planejamento de festa.

## 17/12/2026 — Etapa 2.1

- Compactada a Hero e reordenada a faixa de serviços.
- Reduzida a Home ao fluxo comercial aprovado e criado o CTA centralizado após avaliações.
- Criada a rota `/conheca` com os componentes institucionais existentes.
- Adicionados `VideoShowcase`, `VideoEmbed`, `ReviewCarousel`, `ReviewItem`, `StarRating` e repositórios locais tipados para dados demonstrativos.
- Removido `src/App.css`, sem importadores no projeto.
- Build e lint aprovados; pendente validação visual manual dos viewports-alvo.

## 17/12/2026 — Auditoria inicial do Codex

- Inventariada a implementação existente, rotas, configurações, dados demonstrativos e estado Git.
- Confirmada compilação com `npm run build` e análise estática com `npm run lint`.
- Criada documentação operacional e de contexto alinhada ao estado real.
- Nenhuma refatoração funcional ou visual foi feita nesta auditoria.
