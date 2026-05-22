import cors from "@fastify/cors";
import Fastify from "fastify";
import { z } from "zod";
import { answerFromText } from "./qa.js";

const uploadTextSchema = z.object({
  text: z.string().trim().min(1, "O texto-base é obrigatório.")
});

const askSchema = z.object({
  question: z.string().trim().min(1, "A pergunta é obrigatória.")
});

export function buildApp() {
  const app = Fastify({ logger: true });
  let storedText = "";

  app.register(cors, {
    origin: true
  });

  app.get("/health", async () => ({
    ok: true,
    hasText: storedText.trim().length > 0
  }));

  app.post("/upload-text", async (request, reply) => {
    const parsedBody = uploadTextSchema.safeParse(request.body);

    if (!parsedBody.success) {
      return reply.status(400).send({
        error: parsedBody.error.issues[0]?.message ?? "Payload inválido."
      });
    }

    storedText = parsedBody.data.text;

    return {
      ok: true,
      characters: storedText.length
    };
  });

  app.post("/ask", async (request, reply) => {
    const parsedBody = askSchema.safeParse(request.body);

    if (!parsedBody.success) {
      return reply.status(400).send({
        error: parsedBody.error.issues[0]?.message ?? "Payload inválido."
      });
    }

    return {
      answer: answerFromText(storedText, parsedBody.data.question)
    };
  });

  return app;
}
