import assert from "node:assert/strict";
import { buildApp } from "./app.js";
import { FALLBACK_ANSWER, answerFromText } from "./qa.js";

const mc70Text = [
  "O Elevador Manual de Carga Modelo MC-70 foi projetado para transporte vertical de materiais.",
  "Capacidade nominal: 120 kg.",
  "Capacidade máxima absoluta: 180 kg.",
  "Proibido transporte de pessoas.",
  "Antes da operação, verifique cabos, travas, rodas, estrutura, plataforma e sistema de elevação."
].join(" ");

assert.equal(
  answerFromText(mc70Text, "Qual é a capacidade máxima absoluta?"),
  "Capacidade máxima absoluta: 180 kg."
);

assert.equal(
  answerFromText(mc70Text, "Pode transportar pessoas?"),
  "Proibido transporte de pessoas."
);

assert.equal(answerFromText(mc70Text, "Qual é a cor do equipamento?"), FALLBACK_ANSWER);

const app = buildApp();

const uploadResponse = await app.inject({
  method: "POST",
  url: "/upload-text",
  payload: { text: mc70Text }
});
assert.equal(uploadResponse.statusCode, 200);
assert.equal(uploadResponse.json().ok, true);

const knownResponse = await app.inject({
  method: "POST",
  url: "/ask",
  payload: { question: "Qual é a capacidade nominal?" }
});
assert.equal(knownResponse.statusCode, 200);
assert.equal(knownResponse.json().answer, "Capacidade nominal: 120 kg.");

const unknownResponse = await app.inject({
  method: "POST",
  url: "/ask",
  payload: { question: "Qual é a cor do equipamento?" }
});
assert.equal(unknownResponse.statusCode, 200);
assert.equal(unknownResponse.json().answer, FALLBACK_ANSWER);

await app.close();

console.log("Todos os testes passaram.");
