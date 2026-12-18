import React, { useEffect, useRef, useState } from 'react';
import { MessageCircle, RotateCcw, Send, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const normalize = (value) => value.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();

function getAnswer(input) {
  const question = normalize(input);
  const { personal, about, skills, projects, experience, education } = portfolioData;

  if (/^(hi|hello|hey|namaste|good morning|good afternoon)\b/.test(question)) {
    return `Hi! I'm ${personal.name}'s portfolio assistant. Ask me about skills, projects, experience, education, or contact details.`;
  }

  const project = projects.find(({ id, title }) => {
    const normalizedId = normalize(id);
    const normalizedTitle = normalize(title);
    return question.includes(normalizedId) || question.includes(normalizedTitle);
  });

  if (project) {
    const projectLink = project.demoUrl || project.githubUrl;
    return `${project.title} — ${project.subtitle}. ${project.description}\nTech: ${project.tags.join(', ')}.${projectLink ? `\nProject link: ${projectLink}` : ''}`;
  }

  if (/\b(available|availability|hire|hiring|open to work)\b/.test(question)) {
    return `${personal.name} is ${personal.status.toLowerCase()}.`;
  }

  if (/\b(education|degree|mca|bca|studied|study|university|college|graduate)\b/.test(question)) {
    return education.map((item) => `${item.degree}: ${item.institution}, ${item.location} (${item.period}; ${item.status}).`).join('\n');
  }

  if (/\b(experience|career|work|job|company|intern|employment)\b/.test(question)) {
    return experience.map((item) => `${item.role} at ${item.company} (${item.period}). ${item.points.slice(0, 2).join(' ')}`).join('\n\n');
  }

  if (/\b(skill|skills|technology|technologies|tech stack|framework|database|programming language|tools)\b/.test(question)) {
    const allSkills = Object.values(skills).flat().map((skill) => skill.name);
    return `Vishal's skills include ${allSkills.join(', ')}.`;
  }

  if (/\b(location|based|where|city|live)\b/.test(question)) {
    return `${personal.name} is based in ${personal.location}.`;
  }

  if (/\b(contact|email|phone|call|whatsapp|linkedin|github|resume|cv)\b/.test(question)) {
    const details = [];
    if (/\b(email|contact)\b/.test(question)) details.push(`Email: ${personal.email}`);
    if (/\b(phone|call|contact)\b/.test(question)) details.push(`Phone: ${personal.phone}`);
    if (/\b(whatsapp|contact)\b/.test(question)) details.push(`WhatsApp: ${personal.socials.whatsapp}`);
    if (/\blinkedin\b/.test(question)) details.push(`LinkedIn: ${personal.socials.linkedin}`);
    if (/\b(resume|cv)\b/.test(question)) details.push(`Resume: ${personal.resumeUrl}`);
    return details.join('\n');
  }

  if (/\b(project|projects|application|apps|built|portfolio)\b/.test(question)) {
    return projects.map((item) => `${item.title} — ${item.subtitle}: ${item.description}`).join('\n\n');
  }

  if (/\b(about|who|name|developer|vishal|yourself)\b/.test(question)) {
    return `${personal.name} is a ${personal.role}. ${about.paragraphs[0]}`;
  }

  return `I can answer using the information in ${personal.name}'s portfolio. Try asking about skills, projects, experience, education, or contact details.`;
}

export default function PortfolioChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 0,
      role: 'assistant',
      content: `Hi! I'm ${portfolioData.personal.name}'s portfolio assistant. What would you like to know?`
    }
  ]);
  const messagesEndRef = useRef(null);
  const suggestedQuestions = [
    'What are Vishal\'s main skills?',
    ...Object.values(portfolioData.skills).flat().slice(0, 2).map((skill) => `How much experience does Vishal have with ${skill.name}?`),
    ...portfolioData.projects.slice(0, 3).map((project) => `Tell me about ${project.title}`),
    'Is Vishal available for work?',
  ];

  useEffect(() => {
    if (isOpen) messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [isOpen, messages]);

  const handleRestart = () => {
    setInput('');
    setMessages([
      {
        id: 0,
        role: 'assistant',
        content: `Hi! I'm ${portfolioData.personal.name}'s portfolio assistant. What would you like to know?`
      }
    ]);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const question = input.trim();
    if (!question) return;

    const messageId = Date.now();
    setMessages((currentMessages) => [
      ...currentMessages,
      { id: messageId, role: 'user', content: question },
      { id: messageId + 1, role: 'assistant', content: getAnswer(question) }
    ]);
    setInput('');
  };

  const handleSuggestion = (question) => {
    const messageId = Date.now();
    setMessages((currentMessages) => [
      ...currentMessages,
      { id: messageId, role: 'user', content: question },
      { id: messageId + 1, role: 'assistant', content: getAnswer(question) }
    ]);
  };

  return (
    <div>
      {isOpen && (
        <section
          id="portfolio-chat-panel"
          role="dialog"
          aria-label="Portfolio chatbot"
          className="fixed bottom-20 right-4 z-50 flex h-[28rem] max-h-[calc(100vh-6rem)] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b1120] shadow-2xl shadow-black/50 sm:right-6 sm:w-[360px]"
        >
          <header className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-3">
            <div className="flex items-center gap-3">
              <img
                src="/chatbot-avatar.svg"
                alt=""
                className="h-10 w-10 rounded-full border border-blue-400/30 object-cover shadow-md shadow-blue-600/20"
              />
              <div>
                <h2 className="text-sm font-semibold text-white">Portfolio Assistant</h2>
                <p className="text-[11px] text-slate-400">Ask about Vishal and his work</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleRestart}
                className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Restart chat"
                title="Restart chat"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Close chatbot"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto p-4" role="log" aria-live="polite">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex items-end gap-2 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {message.role === 'assistant' && (
                  <img
                    src="/chatbot-avatar.svg"
                    alt=""
                    className="h-7 w-7 flex-shrink-0 rounded-full border border-blue-400/30 object-cover"
                  />
                )}
                <div className={`flex max-w-[78%] items-start rounded-2xl px-3 py-2.5 ${
                  message.role === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'border border-white/5 bg-white/[0.05] text-slate-200'
                }`}>
                  <p className="break-words whitespace-pre-line text-xs leading-relaxed">{message.content}</p>
                </div>
                {message.role === 'user' && (
                  <img
                    src={portfolioData.personal.avatar}
                    alt=""
                    className="h-7 w-7 flex-shrink-0 rounded-full border border-white/15 object-cover"
                  />
                )}
              </div>
            ))}
            {messages.length === 1 && (
              <div className="pt-1">
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                  Suggested questions
                </p>
                <div className="flex flex-wrap gap-2">
                  {suggestedQuestions.map((question) => (
                    <button
                      key={question}
                      type="button"
                      onClick={() => handleSuggestion(question)}
                      className="rounded-full border border-blue-400/20 bg-blue-500/[0.08] px-3 py-2 text-left text-[11px] leading-snug text-blue-100 transition-colors hover:border-blue-400/40 hover:bg-blue-500/[0.16]"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-white/10 p-3">
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about skills, projects..."
              aria-label="Ask a question about the portfolio"
              className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-xs text-white placeholder-slate-500 outline-none transition-colors focus:border-blue-500/50"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="rounded-xl bg-blue-600 p-2.5 text-white transition-colors hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        className="flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-3 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:-translate-y-0.5 hover:shadow-blue-600/40"
        aria-label={isOpen ? 'Close portfolio chatbot' : 'Open portfolio chatbot'}
        aria-expanded={isOpen}
        aria-controls="portfolio-chat-panel"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">Ask Portfolio</span>
      </button>
    </div>
  );
}
