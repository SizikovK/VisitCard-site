import { useState } from 'react'
import { FiFileText, FiDatabase, FiMessageSquare, FiArrowRight, FiTerminal, FiMic } from 'react-icons/fi'

const stages = [
  { name: 'Документы', icon: FiFileText, description: 'Файл разбивается на фрагменты. Вместе с текстом сохраняются тема и владелец документа.' },
  { name: 'Поиск', icon: FiDatabase, description: 'Chroma находит подходящие фрагменты только в документах конкретного пользователя.' },
  { name: 'Ответ', icon: FiMessageSquare, description: 'Агент использует найденный контекст и историю диалога, чтобы ответить в Telegram.' },
]

export function AgentVisual() {
  const [active, setActive] = useState(1)
  return (
    <div className="agent-visual">
      <div className="agent-flow" role="group" aria-label="Как работает Mina Agent">
        {stages.map((stage, index) => {
          const Icon = stage.icon
          return <div className="agent-step" key={stage.name}>
            <button type="button" aria-pressed={active === index} onClick={() => setActive(index)}>
              <span className="agent-node"><Icon aria-hidden="true" /></span>
              <span>{stage.name}</span>
            </button>
            {index < stages.length - 1 && <FiArrowRight className="flow-arrow" aria-hidden="true" />}
          </div>
        })}
      </div>
      <p className="agent-explanation" aria-live="polite">{stages[active].description}</p>
    </div>
  )
}

export function ProjectVisual({ kind }: { kind: 'rag' | 'data' | 'chat' | 'code' }) {
  if (kind === 'code') return <div className="project-art art-code" aria-hidden="true">
    <div className="code-terminal"><FiTerminal /><span /><span /></div>
    <div className="code-voice"><FiMic /></div>
  </div>
  if (kind === 'rag') return <div className="project-art art-rag" aria-hidden="true">
    <div className="document-stack"><span /><span /><span><FiFileText /></span></div>
    <div className="rag-connector" /><div className="rag-answer"><span /><span /><span /></div>
  </div>
  if (kind === 'data') return <div className="project-art art-data" aria-hidden="true">
    <div className="data-paper"><span>PDF</span><i /><i /><i /></div><FiArrowRight /><div className="data-output">{'{'}<span />{' }'}</div>
  </div>
  return <div className="project-art art-chat" aria-hidden="true"><div className="chat-message"><span /><span /></div><div className="chat-response"><span /><span /><span /></div></div>
}
