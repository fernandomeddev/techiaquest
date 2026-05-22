# Decisões e melhorias

## Decisões

- O projeto foi organizado como monorepo com workspaces `backend` e `frontend`.
- O backend usa Fastify com TypeScript por ser simples, rápido e adequado para APIs REST pequenas.
- O texto-base é armazenado em memória para atender ao requisito de rodar sem banco de dados obrigatório.
- A lógica de resposta fica centralizada em `backend/src/qa.ts`.
- A resposta é extrativa: a API retorna uma frase existente no texto-base ou o fallback obrigatório.
- O fallback obrigatório é uma constante única para evitar divergência de texto.
- O frontend usa React + Vite com duas telas por abas: texto-base e perguntas.

## Garantias contra invenção

- A aplicação não consulta conhecimento externo.
- A API não gera respostas livres.
- A resposta só é retornada quando há correspondência mínima entre pergunta e frases do texto-base.
- Quando não há evidência suficiente, a resposta é exatamente:

```text
Não sei com base nas informações fornecidas.
```

## Melhorias possíveis

- Adicionar embeddings para busca semântica mais forte.
- Mostrar o trecho-fonte usado para responder.
- Aceitar upload de `.txt`, `.pdf` ou `.docx`.
- Persistir textos em SQLite, Postgres ou Redis quando houver necessidade de histórico.
- Adicionar autenticação para uso público.
- Criar testes end-to-end no frontend.
- Integrar um LLM externo com validação rígida para resumir apenas os trechos recuperados.

## Alternativas consideradas

- Express: atenderia bem, mas Fastify reduz configuração e mantém boa performance.
- Banco de dados: não foi usado porque o requisito pede execução local sem banco obrigatório.
- LLM externo: poderia melhorar a naturalidade, mas exigiria chave de API e uma camada extra de validação para não inventar.
