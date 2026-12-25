# Semaforitos (semaforitos.vercel.app)

Xogo de tráfico en pixel art: ti mandas nos semáforos da cidade. 100 niveis e reto do día.

- `index.html`: o xogo enteiro (sen compilación). A ficha de estilo está ao principio do script (`ESTILO`).
- `ranking.html`: ranking para incrustar en cagando (`?n=10&p=hoxe|semana|sempre&lang=gl|ca|eu|es`).
- `semaforitos.png`: imaxe de identidade (512×512). `og.png`: vista previa ao compartir.
- `dev/`: motor por partes, xerador dos 100 niveis e axuste da dificultade con partidas simuladas. Non fai falta para publicar.
- Ranking: Supabase `xogos`, táboa `atas_ranking` (`dev/atas_ranking.sql`).
