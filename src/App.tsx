import { FiArrowUpRight, FiArrowDown, FiDownload, FiGithub } from 'react-icons/fi'
import { contacts } from './data/contacts'
import { assetUrl, certificates, courses, profile, projects } from './data/portfolio'
import { AgentVisual, ProjectVisual } from './components/ProjectVisual/ProjectVisual'
import './App.css'

const skills = [
  { title: 'LLM и агенты', tools: ['Python', 'LangChain', 'LangGraph', 'Tool calling', 'Ollama'] },
  { title: 'RAG и данные', tools: ['RAG', 'Chroma', 'SQL', 'PostgreSQL', 'SQLite'] },
  { title: 'AI-приложения', tools: ['FastAPI', 'REST API', 'SQLAlchemy', 'Redis', 'Vosk'] },
  { title: 'Инструменты', tools: ['Git', 'Docker', 'Linux', 'MCP'] },
]

function App() {
  const featured = projects[0]
  return (
    <>
      <a className="skip-link" href="#main">Перейти к содержанию</a>
      <main id="main" className="page">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-top"><span>ML Engineer · стажировка / junior</span><span>Новосибирск</span></div>
          <div className="hero-main">
            <div className="hero-copy">
              <h1 id="hero-title">Константин<br />Сизиков</h1>
              <p className="hero-description">Развиваюсь в ML Engineering.<br />Создаю LLM-агентов и RAG-системы,<br className="wide-break" /> работаю с текстом и документами.</p>
              <div className="hero-actions">
                <a className="button button-dark" href="#projects">Мои проекты <FiArrowDown aria-hidden="true" /></a>
                <a className="hero-contact" href={contacts[1].href} target="_blank" rel="noreferrer">Написать мне <FiArrowUpRight aria-hidden="true" /></a>
              </div>
            </div>
            <figure className="portrait">
              <div className="portrait-frame">
                {profile.photo ? <img src={assetUrl(profile.photo)} alt="Константин Сизиков" width="320" height="400" /> : (
                  <div className="portrait-placeholder" role="img" aria-label="Место для будущего фото Константина Сизикова">
                    <span className="portrait-initials" aria-hidden="true">КС</span>
                    <svg className="portrait-orbit" viewBox="0 0 300 380" fill="none" aria-hidden="true"><ellipse cx="150" cy="183" rx="123" ry="135" transform="rotate(-32 150 183)" /><ellipse cx="150" cy="183" rx="83" ry="151" transform="rotate(37 150 183)" /></svg>
                    <span className="portrait-label">Место для моего фото</span>
                  </div>
                )}
              </div>
              <figcaption>ML / LLM / AI-агенты</figcaption>
            </figure>
          </div>
          <div className="hero-bottom"><a href={contacts[0].href} target="_blank" rel="noreferrer"><FiGithub aria-hidden="true" /> SizikovK <FiArrowUpRight aria-hidden="true" /></a>{profile.resume ? <a href={assetUrl(profile.resume)} download>Скачать резюме <FiDownload aria-hidden="true" /></a> : <span>От данных и моделей — к приложению.</span>}</div>
        </section>

        <section id="projects" className="section projects-section" aria-labelledby="projects-title">
          <div className="section-heading"><h2 id="projects-title">Проекты с ML и LLM</h2><a className="inline-link" href={contacts[0].href} target="_blank" rel="noreferrer">Весь GitHub <FiArrowUpRight aria-hidden="true" /></a></div>
          <article className="featured-project">
            <div className="featured-copy"><h3>{featured.name}</h3><p>{featured.description}</p><p className="project-stack">{featured.stack.join(' / ')}</p>{featured.href ? <a className="button button-light" href={featured.href} target="_blank" rel="noreferrer">Посмотреть код <FiArrowUpRight aria-hidden="true" /></a> : <span>Приватный проект</span>}</div>
            <AgentVisual />
          </article>
          <div className="project-grid">{projects.slice(1).map(project => <article className={`project${project.visual === 'code' ? ' project-code' : ''}`} key={project.name}>
            <ProjectVisual kind={project.visual ?? 'chat'} />
            <div className="project-copy"><h3>{project.href ? <a href={project.href} target="_blank" rel="noreferrer">{project.name}<FiArrowUpRight aria-hidden="true" /><span className="sr-only"> на GitHub</span></a> : project.name}</h3><p>{project.description}</p><p className="project-stack">{project.stack.join(' / ')}</p>{!project.href && <span className="private-label">Приватный проект</span>}</div>
          </article>)}</div>
        </section>

        <section id="experience" className="section experience-section" aria-labelledby="experience-title">
          <div className="experience-intro"><h2 id="experience-title">Опыт, который<br />получаешь в деле.</h2><p>LLM-интеграции, обработка документов и инфраструктура AI-приложений.</p></div>
          <div className="experience-list">
            <article className="experience">
              <div className="experience-date">Июль 2026 — сейчас</div>
              <h3>Aide</h3>
              <p className="experience-role">Python Backend Developer · командный продуктовый проект</p>
              <p>Работаю над AI-сервисом для руководителей строительных бригад: интегрирую языковую модель и разрабатываю серверную часть приложения.</p>
              <ul className="experience-tasks">
                <li>Интегрировал внешний LLM-сервис через API, реализовал цикл генерации и валидации ответов модели.</li>
                <li>Реализовал сервис оптического распознавания текста на изображениях.</li>
                <li>Спроектировал хранение пользователей, диалоговых сессий и сообщений. Подключил Redis для активных чатов с агентом.</li>
                <li>Разработал асинхронный доступ к PostgreSQL через SQLAlchemy, миграции Alembic и API для клиентской части.</li>
              </ul>
              <p className="experience-stack">Python, LangGraph, LangChain, LLM API, FastAPI, PostgreSQL, SQLAlchemy, Alembic, Redis, Docker, Git.</p>
            </article>
            <article className="experience"><div className="experience-date">С 2026</div><h3>Школа 21</h3><p className="experience-role">Проектное обучение от Сбера</p><p>Работаю над самостоятельными и командными задачами. Участвую во взаимных проверках: разбираю чужие решения, объясняю свои и обсуждаю альтернативные подходы.</p></article>
          </div>
        </section>

        <section id="skills" className="section skills-section" aria-labelledby="skills-title"><div className="section-heading"><h2 id="skills-title">Инструменты для AI</h2></div>
          <div className="skills-grid">{skills.map(skill => <div className="skill" key={skill.title}><h3>{skill.title}</h3><ul>{skill.tools.map(tool => <li key={tool}>{tool}</li>)}</ul></div>)}</div>
          <div className="working-style"><h3>И то, что не пишут в requirements.txt</h3><div><p>Беру ответственность за свою часть и помогаю команде двигаться дальше.</p><p>Обсуждаю решения, задаю вопросы и спокойно принимаю обратную связь.</p><p>Разбираюсь в новом через документацию и рабочие прототипы.</p></div></div>
        </section>

        <section id="courses" className="section courses-section" aria-labelledby="courses-title">
          <div className="section-heading"><h2 id="courses-title">Курсы</h2></div>
          <div className="courses-grid">{courses.map(course => <article className="course" key={course.title}>
            <p className="course-provider">{course.provider}</p>
            <h3>{course.title}</h3>
            <p className="course-status">{course.status}</p>
          </article>)}</div>
        </section>

        <section id="awards" className="section awards-section" aria-labelledby="awards-title"><div className="section-heading"><h2 id="awards-title">За пределами<br />учебных задач</h2><p>Хакатоны, чемпионаты<br />и интенсивы.</p></div>
          <div className="certificate-grid">{certificates.map(certificate => <article className="certificate" key={certificate.title}><a className="certificate-preview" href={assetUrl(certificate.file)} target="_blank" rel="noreferrer" aria-label={`Открыть PDF: ${certificate.title}`}><img src={assetUrl(certificate.preview)} alt={`Диплом «${certificate.title}»`} loading="lazy" width="360" height="260" /><span className="preview-open"><FiArrowUpRight aria-hidden="true" /></span></a><h3>{certificate.title}</h3><p>{certificate.description}</p><div className="certificate-actions"><a href={assetUrl(certificate.file)} target="_blank" rel="noreferrer">Открыть PDF</a><a href={assetUrl(certificate.file)} download aria-label={`Скачать PDF: ${certificate.title}`}><FiDownload aria-hidden="true" /> Скачать</a></div></article>)}</div>
        </section>

        <section id="about" className="section about-section" aria-labelledby="about-title"><div className="about-heading"><h2 id="about-title">Чуть больше<br />обо мне.</h2><div className="education"><span>СибГУТИ</span><p>Информатика и вычислительная техника</p><span>2024–2028</span></div></div><div className="about-copy"><p className="about-lead">Мне интересно,<br />как модели решают задачи.</p><p>Живу в Новосибирске и учусь в СибГУТИ. Развиваюсь в машинном обучении; мой текущий практический фокус — языковые модели, RAG и агентные системы. Хочу углублять знания в ML и применять их в продуктовых задачах.</p><p>Мне нравится собирать идеи в работающие прототипы: подключать модель к данным и инструментам, экспериментировать с её возможностями. Опыт backend-разработки помогает выстраивать вокруг модели приложение. Участвую в хакатонах и люблю разбираться в новых задачах вместе с командой.</p></div></section>

        <section id="contact" className="contact-section" aria-labelledby="contact-title"><div><h2 id="contact-title">Есть идея?<br />Давайте обсудим.</h2><p>Стажировку, junior-позицию в ML или AI-проект.</p><a className="button button-dark" href={contacts[1].href} target="_blank" rel="noreferrer">Написать в Telegram <FiArrowUpRight aria-hidden="true" /></a></div><div className="contact-links"><a href={contacts[2].href}>{contacts[2].value}<FiArrowUpRight aria-hidden="true" /></a><a href={contacts[0].href} target="_blank" rel="noreferrer">GitHub<FiArrowUpRight aria-hidden="true" /></a>{profile.resume && <a href={assetUrl(profile.resume)} download>Резюме <FiDownload aria-hidden="true" /></a>}</div></section>
        <footer>Константин Сизиков 2026</footer>
      </main>
    </>
  )
}
export default App
