# Prompt para recriar a aplicação

```You are a senior full stack developer. Create a Full Stack + AI application to answer questions only based on a base text provided by the user.

Objective:
Build a local application, without a mandatory database, with a Node.js + TypeScript backend and a React frontend, where the user uploads a base text and then asks questions. The answer must be based exclusively on the uploaded text. If the answer is not in the text, return exactly:
"I don’t know based on the information provided."

Mandatory backend requirements:
- Use Node.js with TypeScript.
- Use Fastify or Express to create a REST API.
- Create a GET /health endpoint to check if the API is active and if a base text is already stored in memory.
- Create a POST /upload-text endpoint.
- The POST /upload-text endpoint must receive JSON in the format:
  {
    "text": "base text here"
  }
- The POST /upload-text endpoint must validate that text is a non-empty string.
- The POST /upload-text endpoint must store the base text in memory.
- Create a POST /ask endpoint.
- The POST /ask endpoint must receive JSON in the format:
  {
    "question": "question here"
  }
- The POST /ask endpoint must validate that question is a non-empty string.
- The POST /ask endpoint must answer only based on the text stored in memory.
- If no base text is stored or if the answer is not in the text, return exactly:
  "I don’t know based on the information provided."
- Do not use a mandatory database.
- Do not invent information.
- Do not consult external knowledge to answer questions.
- Centralize the fallback constant in a single place in the code.
- Create tests covering:
  - question with answer present in the text;
  - question without answer in the text;
  - upload of the base text via API;
  - question via API after upload.

Suggested AI logic:
- Implement a safe, extractive approach.
- Split the base text into sentences.
- Normalize question and sentences by removing accents and punctuation.
- Remove very common words from the question.
- Rank sentences by relevant term matching.
- Return only one existing sentence from the base text when there is sufficient evidence.
- Otherwise, return the mandatory fallback.
- The answer must not be freely invented.

Mandatory frontend requirements:
- Use React with Vite or Next.js.
- Create an interface with two screens or steps.
- Screen 1:
  - large text field to paste/upload the base text;
  - pre-filled base text of the Manual Elevator MC-70;
  - button to send the text to the backend;
  - the pre-filled text still needs to be sent to the backend before asking questions.
- Screen 2:
  - field to type a question;
  - "Ask" button;
  - answer area;
  - prevent asking questions until the base text has been sent.
- The frontend must call:
  - POST /upload-text to send the text;
  - POST /ask to ask questions.
- Use visual state to indicate whether the base text has already been sent.
- Handle API errors in a simple and visible way.

Pre-filled base text of the Manual Elevator MC-70:
The Manual Cargo Elevator Model MC-70 was designed for vertical transport of materials in industrial, commercial, and maintenance environments.

The equipment must be operated manually by a trained user, following the manufacturer’s safety instructions.

Nominal capacity: 120 kg.
Absolute maximum capacity: 180 kg.

The MC-70 must be used only for stable loads, properly distributed on the platform.

Transport of people is prohibited.

Before operation, check cables, locks, wheels, structure, platform, and lifting system.

Do not use the equipment on uneven, inclined, slippery, or inadequate support surfaces.

During lifting, keep hands, feet, and objects away from moving parts.

In case of abnormal noise, excessive play, or structural damage, stop use immediately and call qualified maintenance.

Suggested structure:
- package.json at the root with workspaces.
- backend/package.json.
- backend/tsconfig.json.
- backend/src/app.ts.
- backend/src/server.ts.
- backend/src/qa.ts.
- backend/src/app.test.ts.
- frontend/package.json.
- frontend/index.html.
- frontend/src/main.tsx.
- frontend/src/App.tsx.
- frontend/src/styles.css.
- README.md.
- DECISIONS_AND_IMPROVEMENTS.md.

Expected scripts:
- npm install
- npm run dev
- npm run build
- npm test

Mandatory README:
- Explain the stack.
- Explain how to install and run.
- List endpoints.
- Show example payloads for /upload-text and /ask.
- State the mandatory fallback.
- Explain that the MC-70 text comes pre-filled but must be sent to the backend.

Mandatory DECISIONS_AND_IMPROVEMENTS.md:
- Explain technical decisions.
- Explain how the application avoids inventing information.
- List future improvements.
- List alternatives considered, such as Express vs Fastify, database, and use of external LLM.

Acceptance criteria:
- The application runs locally.
- No database required.
- The backend stores the text in memory.
- The frontend has two screens/steps.
- The MC-70 text comes pre-filled.
- The question "What is the absolute maximum capacity?" returns "Absolute maximum capacity: 180 kg."
- The question "What is the color of the equipment?" returns exactly "I don’t know based on the information provided."
- Tests and build pass.

```
