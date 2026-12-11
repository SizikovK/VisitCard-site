import { useState } from 'react'
import { FiArrowUpRight, FiPlus } from 'react-icons/fi'
import { projects } from '../../data/portfolio'
import './ProjectGallery.css'

const orderedProjects = [projects[0], ...projects.filter(project => project.visual === 'code'), ...projects.slice(1).filter(project => project.visual !== 'code')]

const projectIntros: Record<string, string> = {
  'Mina Agent': 'Личные документы и память диалога в Telegram.',
  'My Own Code Agent': 'Терминальный агент с инструментами и голосовым вводом.',
  'CDEK RAG Agent': 'Поиск контекста для LLM. Тестовое задание.',
  'Purchase Predictor': 'PDF-выписки Т-Банка в структурированный JSON.',
  'Chat with AI': 'Веб-интерфейс для общения с AI-агентом.',
}

export function ProjectGallery() {
  const [opened, setOpened] = useState<string | null>(orderedProjects[0].name)
  return <div className="project-catalogue">
    {orderedProjects.map((project, index) => {
      const expanded = opened === project.name
      const panelId = `project-detail-${index}`
      return <article data-reveal key={project.name} className={`catalogue-entry${expanded ? ' is-open' : ''}`}>
        <h3><button className="catalogue-trigger" type="button" aria-expanded={expanded} aria-controls={panelId} id={`project-button-${index}`} onClick={() => setOpened(expanded ? null : project.name)}><span>{project.name}</span><FiPlus aria-hidden="true" /></button></h3>
        <p className="catalogue-summary">{projectIntros[project.name] ?? project.summary ?? project.description}</p>
        <div className="catalogue-fold" id={panelId} role="region" aria-labelledby={`project-button-${index}`} inert={!expanded} aria-hidden={!expanded}>
          <div className="catalogue-fold-inner"><div className="catalogue-detail">
            <p>{project.description}</p>
            <div className="catalogue-meta"><ul aria-label="Технологии">{project.stack.map(tool => <li key={tool}>{tool}</li>)}</ul>{project.href ? <a href={project.href} target="_blank" rel="noreferrer">Код проекта <FiArrowUpRight aria-hidden="true" /><span className="sr-only">: {project.name}</span></a> : <p>Приватный проект</p>}</div>
          </div></div>
        </div>
      </article>
    })}
  </div>
}
