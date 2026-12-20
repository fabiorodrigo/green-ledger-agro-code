# Green Ledger — site público

https://greenledger.eco.br · React, Vite e Tailwind.

## Desenvolver

```sh
npm ci --legacy-peer-deps
npm run dev
npm test
```

## Publicar

O site roda na VPS, no container `gl-site` (ver `Dockerfile` e `deploy/`).
O merge na `main` não publica sozinho: a nova versão precisa ser construída na VPS.

## Conteúdo

- Documentos: `src/data/programsData.ts` (arquivos em `public/docs/`). Sem link, o documento aparece como "Em preparação".
- Textos comuns em português, inglês e espanhol: `src/i18n/translations.ts`.
