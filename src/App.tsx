import { FiArrowUpRight, FiArrowDown, FiDownload, FiGithub } from 'react-icons/fi'
import { contacts } from './data/contacts'
import { assetUrl, certificates, courses, profile } from './data/portfolio'
import { ProjectExplorer } from './components/ProjectExplorer/ProjectExplorer'
import './App.css'

const skills = [
  { title: 'Машинное обучение', tools: ['NumPy', 'pandas', 'scikit-learn', 'TensorFlow', 'Hugging Face'] },
  { title: 'Языковые модели', tools: ['LangChain', 'LangGraph', 'RAG', 'Chroma', 'Ollama', 'MCP'] },
  { title: 'AI-приложения', tools: ['Python', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'Redis', 'Vosk'] },
  { title: 'Рабочая среда', tools: ['Git', 'Docker', 'Linux'] },
]

function App() {
  return <>
    <a className="skip-link" href="#main">Перейти к содержанию</a>
    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="hero-role">ML Engineer</p>
            <h1 id="hero-title">Константин<br /><span>Сизиков.</span></h1>
            <p className="hero-description">Работаю с машинным обучением,<br className="desktop-break" /> языковыми моделями и AI-агентами.<br className="desktop-break" /> Превращаю идеи в приложения.</p>
            <div className="hero-actions"><a className="hero-button" href="#projects">Исследовать проекты <FiArrowDown aria-hidden="true" /></a><a className="hero-github" href={contacts[0].href} target="_blank" rel="noreferrer" aria-label="Мой GitHub"><FiGithub /></a></div>
            <p className="hero-availability">Рассматриваю стажировку / Junior ML Engineer</p>
          </div>
          <figure className="hero-portrait">
            <div className="hero-photo-frame">
              {profile.photo ? <img src={assetUrl(profile.photo)} alt="Константин Сизиков" width="420" height="480" fetchPriority="high" /> : <div className="portrait-placeholder">КС</div>}
            </div>
            <figcaption>Новосибирск, Россия</figcaption>
          </figure>
        </div>
        <div className="hero-foot"><a href={contacts[1].href} target="_blank" rel="noreferrer">Написать в Telegram <FiArrowUpRight aria-hidden="true" /></a><a href="#about">Больше обо мне <FiArrowDown aria-hidden="true" /></a></div>
      </section>

      <section id="projects" className="section container projects-section" aria-labelledby="projects-title">
        <div className="section-heading"><h2 id="projects-title">Из идеи — в код.</h2><p>Мои проекты с LLM,<br />документами и агентами.</p></div>
        <ProjectExplorer />
      </section>

      <section id="experience" className="section container experience-section" aria-labelledby="experience-title">
        <div className="section-heading"><h2 id="experience-title">Вместе сложнее.<br /><em>И интереснее.</em></h2><p>Командный опыт<br />и проектное обучение.</p></div>
        <div className="experience-layout"><div className="experience-aside"><span className="experience-word" aria-hidden="true">Aide</span><p>AI-сервис для руководителей строительных бригад.</p></div><div className="experience-list">
          <article className="experience"><div className="experience-meta"><h3>Aide</h3><span>Июль 2026 — сейчас</span></div><p className="experience-role">Python Backend Developer</p><p>Интегрирую языковую модель и разрабатываю серверную часть командного AI-продукта.</p><ul><li>Интегрировал LLM-сервис через API, реализовал цикл генерации и валидации ответов.</li><li>Реализовал сервис распознавания текста на изображениях.</li><li>Спроектировал хранение пользователей, диалогов и сообщений. Подключил Redis для активных чатов.</li><li>Разработал асинхронный доступ к PostgreSQL, миграции, авторизацию и API для клиентской части.</li></ul><p className="experience-stack">Python / LangGraph / LangChain / FastAPI / PostgreSQL / SQLAlchemy / Alembic / Redis / Docker / Git</p></article>
          <article className="experience"><div className="experience-meta"><h3>Школа 21</h3><span>С 2026</span></div><p className="experience-role">Проектное обучение от Сбера</p><p>Самостоятельные и командные задачи, взаимные проверки кода и обсуждение решений. Учусь объяснять свой подход и разбираться в чужом.</p></article>
        </div></div>
      </section>

      <section id="skills" className="skills-section" aria-labelledby="skills-title"><div className="container skills-inner"><div className="section-heading"><h2 id="skills-title">То, с чем работаю.</h2><p>Классификация.<br />Регрессия. Сегментация.</p></div><div className="skills-grid">{skills.map(skill => <div className="skill" key={skill.title}><h3>{skill.title}</h3><ul>{skill.tools.map(tool => <li key={tool}>{tool}</li>)}</ul></div>)}</div><div className="working-style"><p>Беру ответственность за свою часть.</p><p>Обсуждаю решения и принимаю обратную связь.</p><p>Разбираюсь в новом через практику.</p></div></div></section>

      <section id="courses" className="section container courses-section" aria-labelledby="courses-title"><div className="section-heading"><h2 id="courses-title">Продолжаю учиться.</h2></div><div className="courses-list">{courses.map(course => <article className="course" key={course.title}><p className="course-provider">{course.provider}</p><h3>{course.title}</h3><p className="course-status">{course.status}</p></article>)}</div></section>

      <section id="awards" className="section container awards-section" aria-labelledby="awards-title"><div className="section-heading"><h2 id="awards-title">За рамками<br /><em>обычных задач.</em></h2><p>Хакатоны, чемпионаты<br />и интенсивы.</p></div><div className="certificate-grid">{certificates.map(certificate => <article className="certificate" key={certificate.title}><a className="certificate-preview" href={assetUrl(certificate.file)} target="_blank" rel="noreferrer" aria-label={`Открыть PDF: ${certificate.title}`}><img src={assetUrl(certificate.preview)} alt={`Диплом «${certificate.title}»`} loading="lazy" width="360" height="260" /><FiArrowUpRight aria-hidden="true" /></a><h3>{certificate.title}</h3><p>{certificate.description}</p><div className="certificate-actions"><a href={assetUrl(certificate.file)} target="_blank" rel="noreferrer">Открыть PDF</a><a href={assetUrl(certificate.file)} download aria-label={`Скачать PDF: ${certificate.title}`}><FiDownload aria-hidden="true" /> Скачать</a></div></article>)}</div></section>

      <section id="about" className="section container about-section" aria-labelledby="about-title"><div className="about-intro"><p className="about-location">Новосибирск</p><h2 id="about-title">Интересно<br /><em>разобраться.</em></h2><div className="about-education"><span>СибГУТИ</span><p>Информатика и вычислительная техника</p><span>2024–2028</span></div></div><div className="about-copy"><p>Живу в Новосибирске и учусь в СибГУТИ на направлении «Информатика и вычислительная техника» с 2024 года.</p><p>Решал задачи классификации, регрессии и сегментации. Сейчас много работаю с языковыми моделями, RAG и агентными системами. Мне нравится соединять модель с данными и инструментами — и смотреть, что из этого получается.</p><p>Участвую в хакатонах, собираю собственные проекты и люблю работать с людьми, у которых можно чему-то научиться. Опыт backend помогает доводить ML-идеи до работающих приложений.</p></div></section>

      <section id="contact" className="contact-section" aria-labelledby="contact-title"><div className="container contact-inner"><div><h2 id="contact-title">Давайте сделаем<br /><em>что-нибудь</em><br />интересное.</h2><p>Стажировка, junior-позиция в ML<br />или совместный AI-проект.</p></div><div className="contact-links"><a className="contact-primary" href={contacts[1].href} target="_blank" rel="noreferrer">Telegram <FiArrowUpRight aria-hidden="true" /></a><a href={contacts[2].href}>{contacts[2].value}<FiArrowUpRight aria-hidden="true" /></a><a href={contacts[0].href} target="_blank" rel="noreferrer">GitHub<FiArrowUpRight aria-hidden="true" /></a>{profile.resume && <a href={assetUrl(profile.resume)} download>Скачать резюме <FiDownload aria-hidden="true" /></a>}</div></div><footer className="container site-footer">Константин Сизиков 2026</footer></section>
    </main>
  </>
}
export default App
