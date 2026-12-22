# Design system

## Direção visual

**Mima's Universe — Playful Space Design** combina imaginação infantil, descoberta e acabamento premium. A linguagem usa espaço, órbitas e constelações discretas; não utiliza aparência de dashboard, cyberpunk, neon excessivo ou efeitos 3D decorativos.

## Tokens

| Papel | Cor |
| --- | --- |
| Galactic Blue | `#1A178A` |
| Deep Space | `#080B35` |
| Orbital Blue | `#373DC9` |
| Stellar Cyan | `#64D8FF` |
| Solar Yellow | `#FFD45A` |
| Lunar White | `#F5F7FF` |
| Pure White | `#FFFFFF` |

Os tokens estão em `src/index.css`. Fredoka Variable permanece nos títulos e Plus Jakarta Sans Variable nos textos.

## Componentes e regras

`Button` possui variantes solar, galactic e contornada; `Section` oferece uma variante `space` com ornamentos SVG discretos; `HeroMedia` aceita fallback, imagem, GIF, vídeo HTML5 e embed.

Na Home, a área posterior à onda utiliza Galactic Blue contínuo até o Footer, que usa Deep Space. Títulos sobre azul são brancos, textos usam Lunar White e avaliações usam Solar Yellow. Mídias, controles e mapa podem ter fundos próprios para preservar usabilidade.

Manter contraste, foco visível, HTML semântico e `prefers-reduced-motion`. Elementos espaciais devem ser pontuais e estáticos ou com movimento suave opcional.
