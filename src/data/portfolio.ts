// Все редактируемые материалы портфолио собраны здесь.
// Файлы размещайте в public/, пути указывайте без начального слеша.
export const profile = {
  photo: 'images/portrait-enhanced.png' as string | null,
  resume: null as string | null, // Например: 'documents/resume.pdf'
}
export type Project = { name: string; category: string; description: string; summary?: string; stack: string[]; href?: string; featured?: boolean; visual?: 'rag' | 'data' | 'chat' | 'code' }
export const projects: Project[] = [
  { name: 'Mina Agent', summary: 'Telegram-агент с памятью диалога и RAG по личным документам. Ищет контекст в Chroma и отвечает с учётом истории.', category: 'LLM / RAG', description: 'RAG-агент в Telegram: превращает загруженные документы в контекст для языковой модели. Поиск по фрагментам в Chroma ограничен файлами конкретного пользователя; история диалога сохраняется между сессиями.', stack: ['Python', 'LangGraph', 'Chroma', 'SQLite'], href: 'https://github.com/SizikovK/Mina-Agent', featured: true },
  { name: 'CDEK RAG Agent', summary: 'RAG-агент с поиском контекста для языковой модели. Тестовое задание на позицию LLM Engineer.', visual: 'rag', category: 'LLM / RAG', description: 'RAG-проект, выполненный как тестовое задание на позицию LLM Engineer. Практика построения агента с поиском контекста для языковой модели.', stack: ['Python', 'RAG', 'LLM'], href: 'https://github.com/SizikovK/CDEK-RAG-agent' },
  { name: 'Purchase Predictor', summary: 'Превращает PDF-выписки Т-Банка в структурированный JSON с помощью языковой модели.', visual: 'data', category: 'Обработка данных', description: 'Извлечение данных из PDF-выписок Т-Банка с помощью LLM. Преобразование содержимого документа в структурированный JSON для дальнейшей обработки.', stack: ['Python', 'LLM', 'PDF'], href: 'https://github.com/SizikovK/Purchase-Predictor' },
  { name: 'Chat with AI', summary: 'Веб-чат с AI-агентом. Курсовой проект по визуальному программированию.', visual: 'chat', category: 'Веб-приложение', description: 'Веб-интерфейс для общения с AI-агентом. Курсовой проект: пользовательская часть приложения с языковой моделью.', stack: ['TypeScript', 'AI'], href: 'https://github.com/SizikovK/chat-with-ai' },
  { name: 'My Own Code Agent', summary: 'Терминальный LLM-агент с инструментами и голосовым вводом. Работает с Ollama и OpenAI-совместимым API. Стадия MVP.', category: 'AI / Developer tools', visual: 'code', description: 'LLM-агент с циклом вызова инструментов на LangGraph. Работает с локальными моделями через Ollama и OpenAI-совместимым API; выполняет команды в терминале. Голосовой ввод на Vosk позволяет отредактировать запрос перед отправкой. Стадия MVP.', stack: ['Python', 'LangGraph', 'LangChain', 'Vosk', 'Ollama'], href: 'https://github.com/SizikovK/MyCodeAgent' },
]
export type Certificate = { title: string; description: string; file: string; preview: string }
export const certificates: Certificate[] = [
  {
    title: 'Альфа-Будущее',
    description: 'Команда успешно решила бизнес-кейс отборочного тура. 2026.',
    file: 'documents/alfa-buduschee.pdf',
    preview: 'images/certificates/alfa-buduschee.png',
  },
  {
    title: 'Хакатон MAX',
    description: 'Участник трека «Эффективный бизнес»: разработка сервисов для мессенджера MAX.',
    file: 'documents/max-hackathon.pdf',
    preview: 'images/certificates/max-hackathon.png',
  },
  {
    title: 'AI Agents Security Week',
    description: 'Интенсив Школы анализа данных Яндекса. 27–31 июля 2026.',
    file: 'documents/ai-agents-security-week.pdf',
    preview: 'images/certificates/ai-agents-security-week.png',
  },
]
export const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

export const courses = [
  { title: 'Курс по машинному обучению', provider: 'Samsung', status: 'В процессе' },
  { title: 'Разработка микросервисов на Go', provider: 'Авито', status: 'В процессе' },
] as const
