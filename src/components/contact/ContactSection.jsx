import { contact } from '../../data/portfolioData';
import './contact-section.css';

function gmailComposeUrl(subject, body = '') {
  const url = new URL('https://mail.google.com/mail/');
  url.search = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: contact.email,
    su: subject,
    body,
  }).toString();
  return url.toString();
}

export default function ContactSection({ onNotify }) {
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
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') || '').trim();
    const senderEmail = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();
    const body = `Nome: ${name}\nE-mail: ${senderEmail}\n\nMensagem:\n${message}`;

    window.location.assign(gmailComposeUrl(`Contato pelo portfólio - ${name}`, body));
  };

  return (
    <section className="section-anchor contact-section" id="contato" aria-labelledby="contact-title">
      <div className="window-frame contact-window">
        <div className="window-titlebar">
          <span className="window-title" id="contact-title">
            <span aria-hidden="true">🦋</span>
            {contact.displayName} — Conversa do MSN Messenger
          </span>
          <span className="window-controls" aria-hidden="true">
            <span className="window-control">_</span>
            <span className="window-control">□</span>
            <span className="window-control window-control-close">×</span>
          </span>
        </div>

        <div className="contact-toolbar">
          <div className="contact-actions">
            <a
              href={gmailComposeUrl('Contato pelo portfólio')}
              className="contact-mail-link"
            >
              📧 Enviar E-mail
            </a>
            <a
              href={gmailComposeUrl('Envio de arquivo', 'Olá, gostaria de enviar um arquivo em anexo.')}
              className="contact-mail-link"
            >
              📁 Enviar Arquivo
            </a>
            <button className="retro-button contact-copy-button" onClick={copyEmail} type="button">
              📋 Copiar E-mail
            </button>
          </div>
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
                <p className="contact-status-message">
                  Olá! Preencha os campos abaixo para abrir uma mensagem no Gmail. 🏔️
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
                <span>O Gmail será aberto com os dados preenchidos.</span>
                <button className="retro-button contact-submit" type="submit">Enviar</button>
              </div>
            </form>
          </div>

          <aside className="contact-profile">
            <span className="contact-avatar" aria-hidden="true">🏔️</span>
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
