# Assistente MC-70

Aplicação Full Stack + IA para responder perguntas somente com base em um texto-base enviado ao backend.

## Funcionalidades

- Tela 1 para colar/enviar o texto-base.
- Texto-base do Elevador Manual MC-70 pré-preenchido no frontend.
- Envio obrigatório do texto-base ao backend antes das perguntas.
- Tela 2 com campo de pergunta, botão `Perguntar` e área de resposta.
- API REST em Node.js + TypeScript + Fastify.
- Armazenamento em memória, sem banco de dados obrigatório.
- Fallback obrigatório quando a resposta não está no texto.

## Como rodar

```bash
npm install
npm run dev
```

Acesse:

- Frontend: http://localhost:3000
- Backend: http://localhost:3333

## Testes

```bash
npm test
```

## Build

```bash
npm run build
```

## Prompt de recriação

O arquivo [PROMPT_RECRIACAO.md](PROMPT_RECRIACAO.md) contém um prompt completo para outra IA recriar esta aplicação do zero.

## Endpoints

### `GET /health`

Retorna o status da API e informa se já existe texto-base em memória.

### `POST /upload-text`

Recebe e armazena o texto-base em memória.

```json
{
  "text": "Capacidade nominal: 120 kg. Capacidade máxima absoluta: 180 kg."
}
```

Resposta:

```json
{
  "ok": true,
  "characters": 65
}
```

### `POST /ask`

Recebe uma pergunta e responde somente com base no texto armazenado.

```json
{
  "question": "Qual é a capacidade máxima absoluta?"
}
```

Resposta quando houver evidência no texto:

```json
{
  "answer": "Capacidade máxima absoluta: 180 kg."
}
```

Resposta obrigatória quando não houver evidência no texto:

```json
{
  "answer": "Não sei com base nas informações fornecidas."
}
```

## Estrutura

```text
backend/
  src/
    app.ts
    app.test.ts
    qa.ts
    server.ts
frontend/
  src/
    App.tsx
    main.tsx
    styles.css
```
