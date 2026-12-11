import { skillGroups } from '../../data/development'

export function Skills() {
  return <section id="skills" className="section container skills-section" aria-labelledby="skills-title">
    <div className="section-heading"><h2 id="skills-title">Навыки в работе</h2><p>Какие задачи решаю<br /> и что для этого использую.</p></div>
    <div className="skill-workbench">{skillGroups.map(group => <article className={`skill-work-row skill-work-${group.id}`} key={group.id}>
      <div className="skill-task"><h3>{group.title}</h3><p>{group.description}</p></div>
      <ul className="skill-tools" aria-label={`Инструменты: ${group.title}`}>{group.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
    </article>)}</div>
    <div className="working-style"><p>Беру ответственность за свою часть и общий результат.</p><p>Объясняю решения и спокойно принимаю обратную связь.</p><p>Разбираюсь в новом через документацию и практику.</p></div>
  </section>
}
