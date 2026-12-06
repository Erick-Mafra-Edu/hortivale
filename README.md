# Hortivale

Aplicativo Expo e React Native para aprender jardinagem, acompanhar uma horta caseira e descobrir saberes sustentáveis de Bombinhas (SC).

## Começar

```sh
npm install
npm start
```

Use `npm run android` ou `npm run ios` para abrir o projeto em um dispositivo ou simulador. `npm run typecheck` valida os tipos TypeScript.

## Experiência

- Trilhas curtas, desafios, sequência diária, XP, níveis e conquistas.
- Catálogo pesquisável de plantas medicinais, aromáticas e culinárias.
- Lembretes de cuidado, receitas tradicionais e dicas para reduzir desperdício.
- Conteúdo sobre cultura agroalimentar e cuidado com o território de Bombinhas.

## Fonte de dados

O app inicia em modo mock. A interface assíncrona `DataSource` fica em `src/data/types.ts` e entrega o catálogo de plantas, receitas, aulas, filtros e a trilha. A fonte mock carrega o catálogo de plantas de `src/data/plants.json` e as trilhas específicas de `src/data/plant-trails.json`. Receitas e aulas introdutórias ficam em `src/data/mock.ts`. Os ícones são identificadores no catálogo e são renderizados em `src/contentIcons.ts`.

Para selecionar a fonte real, defina `EXPO_PUBLIC_DATA_MODE=real` no `.env` e reinicie o Expo. Enquanto `src/data/real.ts` não estiver ligado a um backend, o app mostrará uma mensagem de indisponibilidade. Remova a variável ou use `EXPO_PUBLIC_DATA_MODE=mock` para voltar ao catálogo de exemplo.

## Minha horta

Abra uma planta no catálogo e selecione **Quero cultivar** ou **Já cultivo esta planta**. O cadastro, as anotações, o progresso das aulas e os cuidados feitos ficam salvos no aparelho. Em plantas em cultivo, use **Ativar lembrete** para autorizar uma notificação local diária no Android ou iOS.

Os modelos ficam em `src/data/plant-trails.json`, com uma chave por ID de espécie, aulas e horário de lembrete no horário local do aparelho. Os horários são sugestões fixas do catálogo.
