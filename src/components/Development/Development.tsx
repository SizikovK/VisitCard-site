import { FiArrowDown } from 'react-icons/fi'
import { education, teamExperience } from '../../data/development'

export function Development() {
  return <>
    <section id="experience" className="section container development-section" aria-labelledby="experience-title">
      <div className="section-heading"><h2 id="experience-title">Командный опыт</h2><p>Продукт, обучение и команды,<br /> в которых я развиваюсь.</p></div>
      <div className="work-experiences">{teamExperience.map(item => <article className="work-experience" key={item.name}>
        <div className="work-context"><p className="development-period">{item.period}</p><h3>{item.name}</h3><p className="work-role">{item.role}</p><p className="work-product">{item.context}</p></div>
        <div className="work-contribution"><p className="work-description">{item.description}</p><ul>{item.contributions.map(point => <li key={point}>{point}</li>)}</ul><p className="development-stack">{item.stack.join(' / ')}</p></div>
      </article>)}</div>
    </section>

    <section id="education" className="section container learning-section" aria-labelledby="education-title">
      <div className="section-heading"><h2 id="education-title">Университет<br /> и Школа 21</h2><p>Инженерная база в университете.<br /> Самостоятельность в Школе 21.</p></div>
      <div className="learning-grid">{education.map(item => <article className={`learning-entry learning-${item.id}`} key={item.id}>
        <div className="learning-top"><h3>{item.name}</h3><span>{item.period}</span></div>
        <p className="learning-subtitle">{item.subtitle}</p>
        <p className="learning-description">{item.description}</p>
        <ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul>
      </article>)}</div>
    </section>

    <section id="hackathons" className="section container hackathon-section" aria-labelledby="hackathons-title">
      <div className="hackathon-story"><div className="hackathon-intro"><h2 id="hackathons-title">Хакатоны<br /> и соревнования</h2><p>Хакатоны и кейс-чемпионаты для меня — способ быстро разобраться в незнакомой области и собрать решение вместе с командой.</p><a href="#awards">Дипломы и сертификаты <FiArrowDown aria-hidden="true" /></a></div>
        <div className="hackathon-practice"><article><h3>От задачи к плану</h3><p>Разбираюсь в кейсе, уточняю требования и помогаю превратить их в понятные задачи. Проверяю идеи на рабочих прототипах.</p></article><article><h3>Организация команды</h3><p>Участвую в распределении ответственности, согласую решения и помогаю сохранять фокус на результате. В «Альфа-Будущем» собрал команду из пяти участников и координировал исследование. Команда успешно решила кейс отборочного тура.</p></article><article><h3>Работа в ограниченное время</h3><p>Учусь выбирать приоритеты, поддерживать рабочий темп и пересматривать подход, когда меняются требования. </p></article><article><h3>AI и безопасность</h3><p>На интенсиве AI Agents Security Week разбирал риски агентных систем и на практике работал с атакующими и защитными сценариями.</p></article></div>
      </div>
    </section>
  </>
}
