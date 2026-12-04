'use client';

import React, { useState, useEffect, useRef, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { siteConfig } from '@/lib/site-config';
import { C, Icon, body } from '@/components/ui';

interface MiniTemplate {
  slug: string;
  name: string;
  category: string;
  description: string | null;
}

type Msg =
  | { role: 'bot' | 'user'; text: string }
  | { role: 'bot'; recommendations: MiniTemplate[] };

const emptySubscribe = () => () => {};

const QUICK_QUESTIONS = [
  'Quero uma loja online',
  'Quero um site pra vender cursos',
  'Preciso de um site institucional',
  'Quero algo 100% personalizado',
];

export const WhatsAppWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [templates, setTemplates] = useState<MiniTemplate[]>([]);
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: 'bot',
      text: 'Olá! Sou o assistente da MarmitaCode. Me conta o que você precisa que eu recomendo o template e o plano ideais pra você.',
    },
  ]);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  useEffect(() => {
    if (!isOpen || templates.length > 0) return;
    fetch('/api/templates')
      .then((r) => r.json())
      .then((d) => setTemplates(d.templates ?? []))
      .catch(() => {});
  }, [isOpen, templates.length]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const recommend = (text: string): MiniTemplate[] => {
    const t = text.toLowerCase();
    const keywords: Record<string, string[]> = {
      'E-commerce': ['loja', 'ecommerce', 'e-commerce', 'vender produto', 'carrinho', 'checkout'],
      Cursos: ['curso', 'aula', 'membros', 'ensinar', 'ebook'],
      'Portfólio': ['portfólio', 'portfolio', 'trabalhos', 'projetos', 'freelancer'],
      'Landing Page': ['landing', 'captura', 'anúncio', 'leads', 'lancamento', 'lançamento'],
      Institucional: ['empresa', 'institucional', 'apresentar minha empresa'],
      Restaurante: ['restaurante', 'cardápio', 'cardapio', 'comida', 'delivery'],
      Blog: ['blog', 'artigos', 'notícias', 'noticias'],
    };

    const cats = new Set<string>();
    for (const [cat, kws] of Object.entries(keywords)) {
      if (kws.some((k) => t.includes(k))) cats.add(cat);
    }

    let matches = templates.filter((tp) => cats.has(tp.category));
    if (matches.length === 0) matches = templates.slice(0, 3);
    return matches.slice(0, 3);
  };

  const handleSend = (value?: string) => {
    const text = (value ?? input).trim();
    if (!text) return;

    setMessages((prev) => [...prev, { role: 'user', text }]);
    setInput('');

    setTimeout(() => {
      const lower = text.toLowerCase();
      if (lower.includes('personalizado') || lower.includes('do zero') || lower.includes('sob medida')) {
        setMessages((prev) => [
          ...prev,
          {
            role: 'bot',
            text: 'Perfeito! Um projeto 100% personalizado é feito do zero, do jeitinho que você pedir. Você preenche o briefing e a gente monta sob medida.',
          },
        ]);
        return;
      }

      const recs = recommend(text);
      if (recs.length > 0) {
        setMessages((prev) => [
          ...prev,
          { role: 'bot', text: 'Baseado no que você disse, recomendo estes templates:' },
          { role: 'bot', recommendations: recs },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: 'bot',
            text: 'Ainda não tenho template cadastrado pra isso, mas posso criar um site 100% personalizado pra você.',
          },
        ]);
      }
    }, 700);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="absolute right-20 bottom-4 text-[12px] font-semibold px-3 py-1.5 rounded-full whitespace-nowrap flex items-center gap-1.5"
            style={{
              backgroundColor: C.inverseSurface,
              color: C.inverseOnSurface,
              boxShadow: '0 10px 30px rgba(11,12,14,0.14)',
              ...body,
            }}
          >
            <Icon name="auto_awesome" style={{ fontSize: 14 }} /> qual template combina com você?
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full flex items-center justify-center relative"
        style={{
          backgroundColor: C.primary,
          color: C.onPrimary,
          boxShadow: '0 10px 30px rgba(184,75,0,0.3)',
        }}
      >
        <Icon name={isOpen ? 'close' : 'smart_toy'} style={{ fontSize: 26 }} />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.9, originX: 1, originY: 1 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 60, scale: 0.9 }}
            className="absolute bottom-16 right-0 w-[22rem] h-[520px] rounded-[20px] flex flex-col overflow-hidden"
            style={{
              backgroundColor: C.surfaceContainerLowest,
              border: `1px solid ${C.outlineVariant}`,
              color: C.onSurface,
              boxShadow: '0 20px 60px rgba(11,12,14,0.18)',
            }}
          >
            <div
              className="p-4 flex justify-between items-center shrink-0"
              style={{ backgroundColor: C.primary, color: C.onPrimary }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-[12px] flex items-center justify-center"
                  style={{ backgroundColor: 'rgba(255,255,255,0.16)' }}
                >
                  <Icon name="smart_toy" style={{ fontSize: 22 }} />
                </div>
                <div>
                  <div className="text-[14px] font-semibold leading-tight" style={body}>
                    Assistente MarmitaCode
                  </div>
                  <span
                    className="text-[11px] opacity-80"
                    suppressHydrationWarning
                    style={body}
                  >
                    {mounted ? 'online agora' : ''}
                  </span>
                </div>
              </div>
              <Icon name="more_vert" style={{ fontSize: 18, opacity: 0.6 }} />
            </div>

            <div
              className="flex-1 p-4 overflow-y-auto space-y-3 text-[13px]"
              style={{ backgroundColor: C.surface, ...body }}
            >
              {messages.map((m, i) => {
                if ('recommendations' in m) {
                  return (
                    <div key={i} className="space-y-2">
                      {m.recommendations.map((r) => (
                        <Link
                          key={r.slug}
                          href={`/templates/${r.slug}`}
                          className="block p-3 rounded-[12px]"
                          style={{
                            backgroundColor: C.surfaceContainerLowest,
                            border: `1px solid ${C.outlineVariant}`,
                          }}
                        >
                          <span
                            className="block text-[11px] font-semibold uppercase tracking-[0.2px]"
                            style={{ color: C.primary, ...body }}
                          >
                            {r.category}
                          </span>
                          <span
                            className="block text-[14px] font-semibold"
                            style={{ color: C.onSurface, ...body }}
                          >
                            {r.name}
                          </span>
                        </Link>
                      ))}
                    </div>
                  );
                }
                return (
                  <div
                    key={i}
                    className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={cn(
                        'max-w-[85%] p-3 rounded-[14px]',
                        m.role === 'user' ? 'rounded-tr-none' : 'rounded-tl-none',
                      )}
                      style={
                        m.role === 'user'
                          ? { backgroundColor: C.primary, color: C.onPrimary }
                          : {
                              backgroundColor: C.surfaceContainerLowest,
                              color: C.onSurface,
                              border: `1px solid ${C.outlineVariant}`,
                            }
                      }
                    >
                      {m.text}
                      {m.role === 'user' && (
                        <div className="flex justify-end mt-1">
                          <Icon
                            name="done_all"
                            style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)' }}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
              {messages.length === 1 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {QUICK_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      onClick={() => handleSend(q)}
                      className="px-3 py-1.5 rounded-full text-[12px] font-semibold"
                      style={{
                        backgroundColor: C.surfaceContainerLowest,
                        border: `1px solid ${C.outlineVariant}`,
                        color: C.onSurface,
                        ...body,
                      }}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <a
              href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
                'Olá! Vim do site da MarmitaCode e quero conversar.',
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mx-3 mb-2 flex items-center justify-center gap-2 py-2.5 text-[13px] font-semibold rounded-[10px]"
              style={{ backgroundColor: '#25D366', color: '#00140A', ...body }}
            >
              <Icon name="chat" style={{ fontSize: 16 }} /> Converse com o Chef
            </a>

            <div
              className="p-3 flex items-center gap-2"
              style={{ borderTop: `1px solid ${C.outlineVariant}` }}
            >
              <input
                type="text"
                placeholder="Escreva sua dúvida..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                className="flex-1 rounded-[10px] px-3 py-2.5 outline-none text-[14px]"
                style={{
                  backgroundColor: C.surfaceContainerLowest,
                  border: `1px solid ${C.outlineVariant}`,
                  color: C.onSurface,
                }}
              />
              <button
                onClick={() => handleSend()}
                className="w-10 h-10 rounded-[10px] flex items-center justify-center"
                style={{ backgroundColor: C.primary, color: C.onPrimary }}
              >
                <Icon name="send" style={{ fontSize: 18 }} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
