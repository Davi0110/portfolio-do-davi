import { useState } from 'react';
import { contact } from '../../data/portfolioData';
import './contact-section.css';

export default function ContactSection({ onNotify }) {
  const [messageSent, setMessageSent] = useState(false);

  const copyEmail = async () => {
    if (!navigator.clipboard) {
      onNotify('A cópia não está disponível neste navegador. Use o endereço de e-mail exibido.');
      return;
    }

    try {
      await navigator.clipboard.writeText(contact.email);
      onNotify(`E-mail copiado: ${contact.email}`);
    } catch (error) {
      console.error('Falha ao copiar o e-mail para a área de transferência.', error);
      onNotify('Não foi possível copiar o e-mail. Você pode copiá-lo manualmente.');
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessageSent(true);
    onNotify('Demonstração: o formulário não transmite dados. Obrigado pela mensagem!');
    event.currentTarget.reset();
  };

  return (
    <section className="section-anchor contact-section" id="contato" aria-labelledby="contact-title">
      <div className="window-frame contact-window">
        <div className="window-titlebar">
          <span className="window-title" id="contact-title">
            <span aria-hidden="true">🦋</span>
            {contact.displayName} (Online) — Conversa do MSN Messenger
          </span>
          <span className="window-controls" aria-hidden="true">
            <span className="window-control">_</span>
            <span className="window-control">□</span>
            <span className="window-control window-control-close">×</span>
          </span>
        </div>

        <div className="contact-toolbar">
          <div className="contact-actions">
            <a href={`mailto:${contact.email}`} className="contact-mail-link">📧 Enviar E-mail</a>
            <a
              href={`mailto:${contact.email}?subject=Envio%20de%20arquivo`}
              className="contact-mail-link"
            >
              📁 Enviar Arquivo
            </a>
            <button className="retro-button contact-copy-button" onClick={copyEmail} type="button">
              📋 Copiar E-mail
            </button>
          </div>
          <span className="contact-online">● Disponível na Praia</span>
        </div>

        <div className="contact-body">
          <div className="contact-conversation">
            <div className="contact-history">
              <p>
                Você iniciou uma conversa com <strong>{contact.displayName}</strong>{' '}
                &lt;{contact.email}&gt;
              </p>
              <div>
                <strong>{contact.displayName} diz:</strong>
                <p className="contact-status-message" aria-live="polite">
                  {messageSent
                    ? 'Mensagem recebida na demonstração local. Para contato real, use o link de e-mail.'
                    : 'Olá! Deixe seu nome, e-mail e mensagem abaixo para conversarmos sobre projetos, freelas ou oportunidades de trabalho. 🌴'}
                </p>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-row">
                <label>
                  <span>Seu Nome:</span>
                  <input name="name" type="text" required placeholder="Ex: Marina Costa" />
                </label>
                <label>
                  <span>Seu E-mail:</span>
                  <input name="email" type="email" required placeholder="marina@exemplo.com" />
                </label>
              </div>
              <label>
                <span>Mensagem:</span>
                <textarea
                  name="message"
                  rows="3"
                  required
                  placeholder="Digite sua mensagem aqui..."
                />
              </label>
              <div className="contact-submit-row">
                <span>Formulário demonstrativo: não envia os dados.</span>
                <button className="retro-button contact-submit" type="submit">Enviar</button>
              </div>
            </form>
          </div>

          <aside className="contact-profile">
            <span className="contact-avatar" aria-hidden="true">🦜</span>
            <div>
              <strong>{contact.displayName}</strong>
              <p>{contact.tagline}</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
