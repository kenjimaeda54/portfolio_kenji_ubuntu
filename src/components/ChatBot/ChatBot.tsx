import { useEffect, useRef, useState } from 'react'
import '@n8n/chat/style.css'
import { createChat } from '@n8n/chat'

const WEBHOOK_URL = import.meta.env.VITE_N8N_WEBHOOK_URL

export default function ChatBot() {
  const [open, setOpen] = useState(true)
  const initialized = useRef(false)

  useEffect(() => {
    if (initialized.current) return
    initialized.current = true

    const app = createChat({
      webhookUrl: WEBHOOK_URL,
      mode: 'fullscreen',
      showWelcomeScreen: false,
      showWindowCloseButton: false,
      loadPreviousSession: true,
      enableStreaming: false,
      initialMessages: [],
      i18n: {
        en: {
          title: 'Assistente Kenji',
          subtitle: '',
          footer: '',
          getStarted: 'Nova Conversa',
          inputPlaceholder: 'Digite aqui para pesquisar sobre meus projetos, novidades do canal, currículo e outras coisas legais. Para pesquisar sobre projetos pode filtrar por tecnologia ex: Me traga os repositórios da tecnologia Kotlin. Também pode pesquisar sobre minha carreira. Ex: Me conte mais sobre a carreira do Ricardo.',
          closeButtonTooltip: 'Fechar',
        },
      },
    })

    return () => {
      app.unmount()
      initialized.current = false
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const el = document.querySelector('#n8n-chat .chat-body')
    if (!el) return

    const observer = new MutationObserver(() => {
      el.scrollTop = el.scrollHeight
    })
    observer.observe(el, { childList: true, subtree: true, attributes: false, characterData: false })

    return () => observer.disconnect()
  }, [open])

  return (
    <>
      <style>{`
        #n8n-chat {
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 12px 48px rgba(0,0,0,0.5);
          border: 1px solid rgba(233,84,32,0.15);
        }

        #n8n-chat .chat-wrapper {
          height: 100%;
          display: flex;
          flex-direction: column;
          background: rgba(18,18,26,0.96);
          backdrop-filter: blur(24px);
        }

        #n8n-chat .chat-layout {
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        /* ── HEADER ── */
        #n8n-chat .chat-header {
          flex-shrink: 0;
          padding: 8px 12px;
          background: rgba(233,84,32,0.1);
          border-bottom: 1px solid rgba(255,255,255,0.04);
        }

        #n8n-chat .chat-heading h1 {
          font-size: 0.78rem !important;
          font-weight: 600 !important;
          color: #ccc !important;
          margin: 0 !important;
          padding: 0 !important;
          line-height: normal !important;
        }

        #n8n-chat .chat-heading {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        /* ── BODY ── */
        #n8n-chat .chat-body {
          flex: 1;
          overflow-y: auto;
          background: transparent;
          padding: 0;
        }

        #n8n-chat .chat-messages-list {
          padding: 10px 12px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        #n8n-chat .empty-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          flex: 1;
          text-align: center;
          padding: 40px 0;
        }

        #n8n-chat .empty-container .empty {
          color: #777;
          font-size: 0.75rem;
          max-width: 260px;
          line-height: 1.6;
        }

        /* ── MESSAGES ── */
        #n8n-chat .chat-message {
          max-width: 88%;
          padding: 8px 12px;
          border-radius: 14px;
          font-size: 0.8rem;
          line-height: 1.55;
          white-space: pre-wrap;
          word-break: break-word;
        }

        #n8n-chat .chat-message-from-bot {
          background: rgba(255,255,255,0.05);
          color: #ddd;
          border: 1px solid rgba(255,255,255,0.03);
          align-self: flex-start;
          border-radius: 14px 14px 14px 4px;
        }

        #n8n-chat .chat-message-from-user {
          background: linear-gradient(135deg, rgba(233,84,32,0.18), rgba(119,34,111,0.18));
          color: #ddd;
          border: 1px solid rgba(233,84,32,0.12);
          align-self: flex-end;
          border-radius: 14px 14px 4px 14px;
        }

        #n8n-chat .chat-messages-list {
          display: flex;
          flex-direction: column;
        }

        #n8n-chat .chat-message + .chat-message {
          margin-top: 0;
        }

        /* ── TYPING ── */
        #n8n-chat .chat-message-typing {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.03);
          align-self: flex-start;
          border-radius: 14px 14px 14px 4px;
          padding: 12px 16px !important;
          max-width: fit-content;
        }

        #n8n-chat .chat-message-typing-body {
          display: flex;
          gap: 5px;
          align-items: center;
        }

        #n8n-chat .chat-message-typing-circle {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #E95420;
        }

        #n8n-chat .chat-message-typing-animation-bouncing .chat-message-typing-circle:nth-child(1) { animation: chatDotPulse 1s infinite; }
        #n8n-chat .chat-message-typing-animation-bouncing .chat-message-typing-circle:nth-child(2) { animation: chatDotPulse 1s infinite 0.2s; }
        #n8n-chat .chat-message-typing-animation-bouncing .chat-message-typing-circle:nth-child(3) { animation: chatDotPulse 1s infinite 0.4s; }

        @keyframes chatDotPulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }

        /* ── MARKDOWN ── */
        #n8n-chat .chat-message-markdown {
          font-size: 0.8rem;
          line-height: 1.55;
          color: #ddd;
        }

        #n8n-chat .chat-message-markdown p {
          margin: 0;
        }

        #n8n-chat .chat-message-markdown p + p {
          margin-top: 6px;
        }

        /* ── FOOTER / INPUT ── */
        #n8n-chat .chat-footer {
          flex-shrink: 0;
          padding: 8px 10px;
          background: rgba(0,0,0,0.15);
          border-top: 1px solid rgba(255,255,255,0.04);
        }

        #n8n-chat .chat-input {
          display: flex;
          flex-direction: column;
        }

        #n8n-chat .chat-inputs {
          display: flex;
          gap: 6px;
          align-items: flex-end;
          background: rgba(255,255,255,0.03);
          border-radius: 10px;
          padding: 3px 3px 3px 12px;
          border: 1px solid rgba(255,255,255,0.05);
        }

        #n8n-chat .chat-inputs textarea {
          flex: 1;
          resize: none;
          border: none;
          outline: none;
          background: transparent;
          color: #ddd;
          font-size: 0.8rem;
          line-height: 1.5;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          padding: 7px 0;
          min-height: 20px;
        }

        #n8n-chat .chat-inputs textarea::placeholder {
          color: #666 !important;
          opacity: 1 !important;
        }

        #n8n-chat .chat-inputs-controls {
          display: flex;
          gap: 4px;
          align-items: center;
        }

        #n8n-chat .chat-input-send-button {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          border: none;
          background: linear-gradient(135deg, #E95420, #77216F);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          padding: 0;
          transition: opacity 0.2s;
        }

        #n8n-chat .chat-input-send-button svg {
          color: #fff;
          width: 14px;
          height: 14px;
        }

        #n8n-chat .chat-input-send-button:disabled {
          background: rgba(255,255,255,0.05) !important;
          opacity: 0.35;
          cursor: default;
        }

        #n8n-chat .chat-input-send-button:not(:disabled):hover {
          opacity: 0.85;
        }

        #n8n-chat .chat-input-file-button {
          display: none;
        }

        /* ── WELCOME SCREEN ── */
        #n8n-chat .chat-get-started {
          display: flex;
          align-items: center;
          justify-content: center;
          flex: 1;
          padding: 20px;
        }

        #n8n-chat .chat-get-started .chat-button {
          padding: 8px 20px;
          border-radius: 8px;
          border: none;
          background: linear-gradient(135deg, #E95420, #77216F);
          color: #fff;
          font-size: 0.8rem;
          cursor: pointer;
          font-family: inherit;
        }

        #n8n-chat .chat-get-started-footer {
          display: none;
        }

        /* ── CLOSE BUTTON ── */
        #n8n-chat .chat-close-button {
          display: none;
        }

        /* ── POWEREВ BY ── */
        .chat-powered-by {
          display: none;
        }
      `}</style>

      <div style={{
        position: 'fixed', top: 32, right: 16, zIndex: 9999,
        width: 370, height: 520,
        display: open ? 'block' : 'none',
      }}>
        <button onClick={() => setOpen(false)}
          style={{
            position: 'absolute', top: -12, right: -12, zIndex: 10000,
            width: 24, height: 24, borderRadius: '50%', border: 'none',
            background: 'rgba(0,0,0,0.6)', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0,
            transition: 'background 0.2s',
            boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(0,0,0,0.85)' }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(0,0,0,0.6)' }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div id="n8n-chat" style={{ width: '100%', height: '100%' }} />
      </div>
    </>
  )
}