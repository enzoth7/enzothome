import "./case-chat.css";

/** Consulta a los datos del negocio con IA: el bloque "Consultas con IA mediante MCP" de Figma. */
export default function CaseChat({ title, text, question, answer }: { title: string; text: string; question: string; answer: string }) {
  return (
    <section className="case-chat">
      <div className="wrap">
        <div className="case-chat-copy">
          <h2>{title}</h2>
          <div className="case-chat-text">{text}</div>
        </div>
        <div className="case-chat-card">
          <div className="case-chat-question">{question}</div>
          <div className="case-chat-answer">{answer}</div>
        </div>
      </div>
    </section>
  );
}
