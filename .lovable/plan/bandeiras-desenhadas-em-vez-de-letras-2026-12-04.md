# Bandeiras desenhadas em vez de letras

## Causa
As bandeiras usam emojis. No Windows, os emojis de bandeiras não existem e o navegador mostra letras ("PT", "GB"...).

## Alteração
- Desenhar cada bandeira (Portugal, Reino Unido, Espanha, França, Alemanha) como pequena imagem própria, igual em todos os computadores e telemóveis.
- Usar essa imagem no botão do topo e na lista de idiomas, com cantos ligeiramente arredondados e contorno subtil.
- Manter o nome do idioma para leitores de ecrã.

## Detalhes técnicos
- `src/components/site/language.tsx`: substituir o campo `flag` (emoji) por componentes SVG inline (`FlagPT`, `FlagGB`, `FlagES`, `FlagFR`, `FlagDE`), ~20x14px, `aria-hidden`.
- Verificar no preview que aparecem as bandeiras.
