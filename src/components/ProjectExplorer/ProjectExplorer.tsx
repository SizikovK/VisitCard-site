import { useRef, useState } from 'react'
import { FiArrowUpRight, FiArrowRight } from 'react-icons/fi'
import { projects } from '../../data/portfolio'
import { AgentVisual, ProjectVisual } from '../ProjectVisual/ProjectVisual'

export function ProjectExplorer() {
  const [active, setActive] = useState(0)
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  const project = projects[active]
  return <div className="project-explorer">
    <div className="project-tabs" role="tablist" aria-label="Проекты" aria-orientation="vertical">
      {projects.map((item, index) => <button key={item.name} id={`project-tab-${index}`} role="tab" aria-selected={active === index} aria-controls="project-panel" tabIndex={active === index ? 0 : -1} ref={element => { buttons.current[index] = element }} onClick={() => setActive(index)} onKeyDown={event => {
        let next: number
        if ((event.key === 'ArrowDown' || event.key === 'ArrowRight')) next = (index + 1) % projects.length
        else if ((event.key === 'ArrowUp' || event.key === 'ArrowLeft')) next = (index + projects.length - 1) % projects.length
        else if (event.key === 'Home') next = 0
        else if (event.key === 'End') next = projects.length - 1
        else return
        event.preventDefault(); setActive(next); buttons.current[next]?.focus()
      }}><span>{item.name}</span><FiArrowRight aria-hidden="true" /></button>)}
    </div>
    <article className="project-panel" id="project-panel" role="tabpanel" aria-labelledby={`project-tab-${active}`} tabIndex={0}>
      <div className="project-panel-copy"><p className="project-category">{project.category}</p><h3>{project.name}</h3><p className="project-description">{project.description}</p><p className="project-stack">{project.stack.join(' / ')}</p>{project.href ? <a className="text-action" href={project.href} target="_blank" rel="noreferrer">Исходный код <FiArrowUpRight aria-hidden="true" /></a> : <span className="private-project">Приватный проект</span>}</div>
      <div className="project-panel-art">{project.featured ? <AgentVisual /> : <ProjectVisual kind={project.visual ?? 'chat'} />}</div>
    </article>
  </div>
}
