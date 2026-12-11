import { useRef } from 'react'
import { useScrollReveal } from './hooks/useScrollReveal'
import { FiArrowUpRight, FiArrowDown, FiDownload, FiGithub, FiMail, FiPhone } from 'react-icons/fi'
import { FaTelegramPlane } from 'react-icons/fa'
import { contacts } from './data/contacts'
import { assetUrl, certificates, courses, profile } from './data/portfolio'
import { ProjectGallery } from './components/ProjectGallery/ProjectGallery'
import { CloudMotion } from './components/CloudMotion/CloudMotion'
import { Development } from './components/Development/Development'
import { Skills } from './components/Skills/Skills'
import './App.css'

function App() {
  const mainRef = useRef<HTMLElement>(null)
  useScrollReveal(mainRef)
  return <>
    <a className="skip-link" href="#main">Перейти к содержанию</a>
    <div className="page-atmosphere" aria-hidden="true"><img src={assetUrl('images/clouds-dither.webp')} alt="" width="1659" height="948" /></div>
    <main id="main" ref={mainRef}>
      <section className="hero" aria-labelledby="hero-title">
        <img className="hero-sky" src={assetUrl('images/clouds-dither.webp')} alt="" fetchPriority="high" width="1659" height="948" />
        <CloudMotion />
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="hero-role">Data Scientist / ML Engineer</p>
            <h1 id="hero-title">Константин<br /><span>Сизиков</span></h1>
            <p className="hero-availability">Стажировка / Junior · LLM / NLP</p>
            <p className="hero-description">Работаю с данными и языковыми моделями.<br className="desktop-break" /> Собираю RAG-системы и LLM-агентов,<br className="desktop-break" /> исследую инференс локальных моделей.</p>
            <div className="hero-actions" aria-label="Контакты">
              <a className="hero-social" href={contacts[0].href} target="_blank" rel="noreferrer" aria-label="Мой GitHub" title="GitHub"><FiGithub aria-hidden="true" /></a>
              <a className="hero-social" href={contacts[1].href} target="_blank" rel="noreferrer" aria-label="Написать в Telegram" title="Telegram"><FaTelegramPlane aria-hidden="true" /></a>
              <a className="hero-social" href={contacts[2].href} aria-label="Написать на почту" title={contacts[2].value}><FiMail aria-hidden="true" /></a>
              <a className="hero-social" href="tel:+79139102803" aria-label="Позвонить: +7 913 910-28-03" title="+7 913 910-28-03"><FiPhone aria-hidden="true" /></a>
            </div>
          </div>

        </div>
        <div className="hero-foot"><a href={contacts[1].href} target="_blank" rel="noreferrer">Написать в Telegram <FiArrowUpRight aria-hidden="true" /></a><a href="#about">Больше обо мне <FiArrowDown aria-hidden="true" /></a></div>
      </section>

      <section id="projects" className="section container projects-section" aria-labelledby="projects-title">
        <div className="section-heading"><h2 id="projects-title">Избранные проекты</h2></div>
        <ProjectGallery />
      </section>

      <Development />
      <Skills />

      <section id="courses" className="section container courses-section" aria-labelledby="courses-title"><div className="section-heading"><h2 id="courses-title">Сейчас изучаю</h2></div><div className="courses-list" data-reveal>{courses.map(course => <article className="course" key={course.title}><p className="course-provider">{course.provider}</p><h3>{course.title}</h3><p className="course-status">{course.status}</p></article>)}</div></section>

      <section id="awards" className="section container awards-section" aria-labelledby="awards-title"><div className="section-heading"><h2 id="awards-title">За пределами<br />учебных задач</h2></div><div className="certificate-grid">{certificates.map(certificate => <article data-reveal className="certificate" key={certificate.title}><a className="certificate-preview" href={assetUrl(certificate.file)} target="_blank" rel="noreferrer" aria-label={`Открыть PDF: ${certificate.title}`}><img src={assetUrl(certificate.preview)} alt={`Диплом «${certificate.title}»`} loading="lazy" width="360" height="260" /><FiArrowUpRight aria-hidden="true" /></a><h3>{certificate.title}</h3><p>{certificate.description}</p><div className="certificate-actions"><a href={assetUrl(certificate.file)} target="_blank" rel="noreferrer">Открыть PDF</a><a href={assetUrl(certificate.file)} download aria-label={`Скачать PDF: ${certificate.title}`}><FiDownload aria-hidden="true" /> Скачать</a></div></article>)}</div></section>

      <section data-reveal id="about" className="section container about-section" aria-labelledby="about-title"><div className="about-intro"><figure className="about-portrait">{profile.photo ? <img src={assetUrl(profile.photo)} alt="Константин Сизиков" width="360" height="400" loading="lazy" /> : <div className="portrait-placeholder">КС</div>}<figcaption>Константин Сизиков · Новосибирск</figcaption></figure></div><div className="about-copy"><h2 id="about-title">Любопытство<br />двигает вперёд.</h2><p>Живу в Новосибирске и учусь в СибГУТИ на направлении «Информатика и вычислительная техника» с 2024 года.</p><p>Развиваюсь в Data Science и ML Engineering с фокусом на LLM и NLP. Решал задачи классификации, регрессии и сегментации: готовил данные, обучал и оценивал модели, анализировал ошибки. В собственных проектах работаю с RAG, памятью диалога и вызовом инструментов.</p><p>Участвую в хакатонах, собираю собственные проекты и люблю работать с людьми, у которых можно чему-то научиться. Экспериментирую с квантованием и инференсом в llama.cpp: изучаю распределение вычислений между CPU и GPU и влияние параметров запуска. Опыт backend помогает подключать модели к приложениям.</p></div></section>

      <section id="contact" className="contact-section" aria-labelledby="contact-title"><div className="container contact-inner"><div><h2 id="contact-title">Есть идея?<br />Давайте обсудим.</h2></div><div className="contact-links"><a className="contact-primary" href={contacts[1].href} target="_blank" rel="noreferrer">Telegram <FiArrowUpRight aria-hidden="true" /></a><a href={contacts[2].href}>{contacts[2].value}<FiArrowUpRight aria-hidden="true" /></a><a href={contacts[0].href} target="_blank" rel="noreferrer">GitHub<FiArrowUpRight aria-hidden="true" /></a>{profile.resume && <a href={assetUrl(profile.resume)} download>Скачать резюме <FiDownload aria-hidden="true" /></a>}</div></div><footer className="container site-footer">Константин Сизиков 2026</footer></section>
    </main>
  </>
}
export default App
