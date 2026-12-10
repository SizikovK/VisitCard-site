import { FiArrowUpRight } from 'react-icons/fi'
import { projects } from '../../data/portfolio'
import './ProjectGallery.css'

const orderedProjects = [projects[0], ...projects.filter(project => project.visual === 'code'), ...projects.slice(1).filter(project => project.visual !== 'code')]

export function ProjectGallery() {
  return <div className="project-gallery">
    {orderedProjects.map(project => <article key={project.name} className={`project-card${project.featured || project.visual === 'code' ? ' project-card-featured' : ''}`}>
      {(project.featured || project.visual === 'code') && <div className={`project-flow ${project.visual === 'code' ? 'project-flow-code' : ''}`} aria-label={project.visual === 'code' ? 'Запрос, модель, инструменты, результат' : 'Документы, поиск контекста, ответ в Telegram'}><span>{project.visual === 'code' ? '> Запрос' : 'Документы'}</span><i aria-hidden="true" /><strong>{project.visual === 'code' ? 'Agent / tools' : 'RAG / память'}</strong><i aria-hidden="true" /><span>{project.visual === 'code' ? 'Терминал' : 'Telegram'}</span></div>}
      <p className="project-category">{project.category}</p>
      <h3>{project.name}</h3>
      <p className="project-description">{project.summary ?? project.description}</p>
      <div className="project-bottom"><ul className="project-stack" aria-label="Технологии">{project.stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
      {project.href ? <a className="project-link" href={project.href} target="_blank" rel="noreferrer">Код проекта <FiArrowUpRight aria-hidden="true" /><span className="sr-only">: {project.name}</span></a> : <p className="private-project">Приватный проект</p>}</div>
    </article>)}
  </div>
}
