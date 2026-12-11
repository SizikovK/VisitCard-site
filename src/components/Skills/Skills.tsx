import { useState } from 'react'
import { FiArrowUpRight, FiArrowRight } from 'react-icons/fi'
import { skillGroups, teamExperience } from '../../data/development'
import { projects } from '../../data/portfolio'
import './Skills.css'

const practices: Record<string, string> = {
  llm: 'RAG, поиск по документам и агентные системы в собственных проектах.',
  ml: 'В учебных и самостоятельных проектах: классификация, регрессия, сегментация, подготовка данных и анализ ошибок моделей.',
  apps: 'В Aide: API, хранение диалогов, интеграция LLM и сервис OCR.',
  tools: 'В собственных экспериментах: квантование и инференс в llama.cpp, распределение вычислений между CPU и GPU.',
}

export function Skills() {
  const [groupId, setGroupId] = useState(skillGroups[0].id)
  const [tool, setTool] = useState<string | null>(null)
  const group = skillGroups.find(item => item.id === groupId)!
  const matchingProjects = projects.filter(project => tool
    ? project.stack.some(item => item.toLowerCase() === tool.toLowerCase())
    : group.id === 'llm'
      ? project.name !== 'Chat with AI'
      : group.id === 'tools' && project.visual === 'code')
  const inAide = tool ? teamExperience[0].stack.some(item => item.toLowerCase() === tool.toLowerCase()) : group.id === 'apps'
  return <section id="skills" className="section container skills-section" aria-labelledby="skills-title">
    <div className="section-heading"><h2 id="skills-title">Навыки в работе</h2></div>
    <div data-reveal className="skills-studio">
      <div className="skill-directions" role="group" aria-label="Направления">{skillGroups.map(item => <button key={item.id} type="button" aria-pressed={groupId === item.id} onClick={() => {setGroupId(item.id); setTool(null)}}><span>{item.title}</span><FiArrowRight aria-hidden="true" /></button>)}</div>
      <div className="skill-workspace">
        <div key={group.id} className="skill-current"><h3>{group.title}</h3><p>{group.description}</p><div className="skill-picks" role="group" aria-label="Инструменты">{group.tools.map(item => <button key={item} type="button" aria-pressed={tool === item} onClick={() => setTool(tool === item ? null : item)}>{item}</button>)}</div></div>
        <div className="skill-evidence" aria-live="polite" aria-atomic="true"><p className="skill-evidence-title">{tool ? `${tool} в работе` : 'Практика'}</p><p>{tool ? (matchingProjects.length > 0 || inAide ? `Проекты и командный опыт, в которых использую ${tool}.` : 'В этой подборке нет отдельного проекта с этим инструментом. Использую его в самостоятельной и учебной практике.') : practices[group.id]}</p>
          {(matchingProjects.length > 0 || inAide) && <div className="skill-evidence-links">{inAide && <a href="#experience">Aide <FiArrowRight aria-hidden="true" /></a>}{matchingProjects.map(project => <a key={project.name} href={project.href ?? '#projects'} target={project.href ? '_blank' : undefined} rel={project.href ? 'noreferrer' : undefined}>{project.name}<FiArrowUpRight aria-hidden="true" /></a>)}</div>}
        </div>
      </div>
    </div>
    <div className="working-style"><p>Беру ответственность за свою часть и общий результат.</p><p>Объясняю решения и спокойно принимаю обратную связь.</p><p>Разбираюсь в новом через документацию и практику.</p></div>
  </section>
}
