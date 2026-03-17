import { useState } from "react";
import "./App.css";
import { Accordion, AccordionItem } from "./components/ui/accordion/accordion";

interface Module {
  id: number;
  title: string;
  content: string;
}

const modules: Module[] = [
  {
    id: 1,
    title: "Fundamentos de la hiperautomatización",
    content:
      "Explora las bases de los Large Language Models (LLMs), desde transformadores hasta el procesamiento de lenguaje natural avanzado. Comprende cómo funcionan las redes neuronales que impulsan a los agentes modernos.",
  },
  {
    id: 2,
    title: "Introduccion a los agentses inteligentes y a la IA generativa",
    content:
      "Aprende a estructurar el razonamiento de un agente (Chain of Thought), la memoria a corto y largo plazo, y el uso de herramientas externas para completar tareas complejas.",
  },
  {
    id: 3,
    title: "Prompt engineering para agentes",
    content:
      "Implementa Retrieval-Augmented Generation (RAG) para dar contexto real a tus agentes, utilizando bases de datos como Pinecone, Chroma o Weaviate.",
  },
  {
    id: 4,
    title: "Herramientas de inteligencia artificial generativa",
    content:
      "Domina los frameworks líderes para orquestar flujos de trabajo multiautor, grafos de decisión y automatización de procesos industriales complejos.",
  },
  {
    id: 5,
    title: "Creacion de agentes n8n",
    content:
      "Lleva tus agentes a producción con seguridad, monitoreo y observabilidad. Analiza los sesgos y el impacto ético de la automatización a gran escala.",
  },
  {
    id: 6,
    title: "Creacion de agentes con make",
    content:
      "Interactúa con agentes a través de voz y visión. Aprende a integrar modelos como Whisper y GPT-4V para crear experiencias de usuario inmersivas.",
  },
  {
    id: 7,
    title: "Creacion de agentes con Botpress",
    content:
      "Desarrolla un sistema completo que integre múltiples agentes para resolver un problema empresarial real, desde la concepción hasta el despliegue final.",
  },
];

function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-sm p-8 sm:p-12">
        <header className="ml-4 mb-10 text-left">
          <h2 className="text-sky-900 font-bold text-xl sm:text-2xl mb-4 tracking-tight">
            Plan de estudio
          </h2>
          <p className="text-sky-900 font-bold text-lg max-w-2xl">
            Contenido del master en agentes de IA e Hiperautomatización de
            procesos
          </p>
        </header>

        <Accordion>
          {modules.map((module, index) => {
            const isBlocked = index >= 3 && !isUnlocked;
            return (
              <AccordionItem
                key={module.id}
                title={module.title}
                isLocked={isBlocked}
                index={module.id}
              >
                {module.content}
              </AccordionItem>
            );
          })}
        </Accordion>

        {!isUnlocked && (
          <div className=" -mt-32 text-center relative">
            {/* Gradient overlay for blocked content feel */}
            <div className="absolute -top-32 left-0 right-0 h-64 bg-gradient-to-t from-white to-transparent pointer-events-none" />

            <button
              onClick={() => setIsUnlocked(true)}
              className="group relative inline-flex items-center justify-center px-6 py-2 font-bold text-white transition-all duration-200 bg-sky-600 font-pj rounded focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 hover:bg-sky-600"
            >
              Ver más contenidos
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

export default App;
