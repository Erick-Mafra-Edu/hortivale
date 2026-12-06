# Imagens do Hortivale

- `photos/plants/`: fotos das plantas, com os IDs de `src/data.ts` como nomes.
- `photos/recipes/`: fotos das receitas, com os IDs de `src/data.ts` como nomes.
- `animations/`: arquivos Lottie em JSON, incluindo a celebração de tarefas.
- `mascot/`: arte do Poti, preferencialmente PNG transparente.
- Raiz: ícones e splash referenciados em `app.json`.

Coloque o arquivo na pasta e troque `undefined` em `src/media.ts` por um require literal, por exemplo `require('../assets/photos/plants/manjericao.jpg')`.
Para o mascote: `mascot: require('../assets/mascot/poti.png')`.
Depois basta substituir o arquivo mantendo nome e extensão. Reinicie o Expo caso a imagem fique em cache.

Sem imagem configurada, os ícones e o mascote desenhado continuam aparecendo. Fotos usam recorte central; o mascote aparece inteiro.
