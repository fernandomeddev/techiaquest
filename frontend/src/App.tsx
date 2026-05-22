import { CheckCircle2, FileText, HelpCircle, Send } from "lucide-react";
import { FormEvent, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3333";

const DEFAULT_MC70_TEXT = `O Elevador Manual de Carga Modelo MC-70 foi projetado para transporte vertical de materiais em ambientes industriais, comerciais e de manutenção.

O equipamento deve ser operado manualmente por usuário treinado, seguindo as instruções de segurança do fabricante.

Capacidade nominal: 120 kg.
Capacidade máxima absoluta: 180 kg.

O MC-70 deve ser utilizado apenas para cargas estáveis, distribuídas corretamente sobre a plataforma.

Proibido transporte de pessoas.

Antes da operação, verifique cabos, travas, rodas, estrutura, plataforma e sistema de elevação.

Não utilize o equipamento em piso irregular, inclinado, escorregadio ou sem condições adequadas de apoio.

Durante a elevação, mantenha mãos, pés e objetos afastados das partes móveis.

Em caso de ruído anormal, folga excessiva ou dano estrutural, interrompa o uso imediatamente e acione manutenção qualificada.`;

type Screen = "text" | "question";

type UploadTextResponse = {
  ok: boolean;
  characters: number;
};

type AskResponse = {
  answer: string;
};

export default function App() {
  const [screen, setScreen] = useState<Screen>("text");
  const [baseText, setBaseText] = useState(DEFAULT_MC70_TEXT);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [status, setStatus] = useState("Texto-base ainda não enviado ao backend.");
  const [hasUploadedText, setHasUploadedText] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isAsking, setIsAsking] = useState(false);

  async function handleUploadText(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsUploading(true);
    setAnswer("");
    setStatus("Enviando texto-base...");

    try {
      const response = await fetch(`${API_URL}/upload-text`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ text: baseText })
      });

      const data = (await response.json()) as UploadTextResponse | { error: string };
      if (!response.ok || "error" in data) {
        throw new Error("error" in data ? data.error : "Erro ao enviar texto-base.");
      }

      setHasUploadedText(data.ok);
      setStatus(`Texto-base enviado com ${data.characters} caracteres.`);
      setScreen("question");
    } catch (error) {
      setHasUploadedText(false);
      setStatus(error instanceof Error ? error.message : "Erro ao enviar texto-base.");
    } finally {
      setIsUploading(false);
    }
  }

  async function handleAsk(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsAsking(true);
    setAnswer("");

    try {
      const response = await fetch(`${API_URL}/ask`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ question })
      });

      const data = (await response.json()) as AskResponse | { error: string };
      if (!response.ok || "error" in data) {
        throw new Error("error" in data ? data.error : "Erro ao perguntar.");
      }

      setAnswer(data.answer);
    } catch (error) {
      setAnswer(error instanceof Error ? error.message : "Erro ao perguntar.");
    } finally {
      setIsAsking(false);
    }
  }

  return (
    <main className="app">
      <section className="workspace">
        <header className="header">
          <div>
            <p className="kicker">Full Stack + IA</p>
            <h1>Assistente MC-70</h1>
          </div>

          <div className={hasUploadedText ? "status status-ready" : "status"}>
            {hasUploadedText ? <CheckCircle2 size={18} /> : <FileText size={18} />}
            <span>{status}</span>
          </div>
        </header>

        <nav className="steps" aria-label="Telas">
          <button
            className={screen === "text" ? "active" : ""}
            onClick={() => setScreen("text")}
            type="button"
          >
            Texto-base
          </button>
          <button
            className={screen === "question" ? "active" : ""}
            onClick={() => setScreen("question")}
            type="button"
          >
            Perguntas
          </button>
        </nav>

        {screen === "text" ? (
          <form className="panel" onSubmit={handleUploadText}>
            <label htmlFor="base-text">Texto-base do Elevador Manual MC-70</label>
            <textarea
              id="base-text"
              value={baseText}
              onChange={(event) => setBaseText(event.target.value)}
            />

            <div className="form-actions">
              <button disabled={isUploading || baseText.trim().length === 0} type="submit">
                <Send size={18} />
                {isUploading ? "Enviando..." : "Enviar ao backend"}
              </button>
            </div>
          </form>
        ) : (
          <form className="panel" onSubmit={handleAsk}>
            <label htmlFor="question">Pergunta</label>

            <div className="question-row">
              <input
                id="question"
                placeholder="Ex.: Qual é a capacidade máxima absoluta?"
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
              />
              <button
                disabled={isAsking || !hasUploadedText || question.trim().length === 0}
                type="submit"
              >
                <HelpCircle size={18} />
                {isAsking ? "Perguntando..." : "Perguntar"}
              </button>
            </div>

            <section className="answer" aria-live="polite">
              <span>Resposta</span>
              <p>{answer || "A resposta aparecerá aqui."}</p>
            </section>
          </form>
        )}
      </section>
    </main>
  );
}
