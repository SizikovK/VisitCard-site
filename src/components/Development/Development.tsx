import { education, teamExperience } from '../../data/development'

export function Development() {
  return <>
    <section id="experience" className="section container development-section" aria-labelledby="experience-title">
      <div className="section-heading"><h2 id="experience-title">Командный опыт</h2></div>
      <div className="work-experiences">{teamExperience.map(item => <article data-reveal className="work-experience" key={item.name}>
        <div className="work-context"><p className="development-period">{item.period}</p><h3>{item.name}</h3><p className="work-role">{item.role}</p><p className="work-product">{item.context}</p></div>
        <div className="work-contribution"><p className="work-description">{item.description}</p><ul>{item.contributions.map(point => <li key={point}>{point}</li>)}</ul><p className="development-stack">{item.stack.join(' / ')}</p></div>
      </article>)}</div>
    </section>

    <section id="education" className="section container learning-section" aria-labelledby="education-title">
      <div className="section-heading"><h2 id="education-title">Университет<br /> и Школа 21</h2></div>
      <div data-reveal className="learning-grid">{education.map(item => <article className={`learning-entry learning-${item.id}`} key={item.id}>
        <div className="learning-top"><h3>{item.name}</h3><span>{item.period}</span></div>
        <p className="learning-subtitle">{item.subtitle}</p>
        <p className="learning-description">{item.description}</p>
        <ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul>
      </article>)}</div>
    </section>


  </>
}
