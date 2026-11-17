import { useState } from 'react';
import './profile-section.css';

const defaultAvatar = (
  <svg className="pixel-avatar" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="6" y="7" width="20" height="2" fill="#D7CCC8" />
    <rect x="9" y="4" width="14" height="3" fill="#BCAAA4" />
    <rect x="9" y="6" width="14" height="1" fill="#FF7043" />
    <rect x="9" y="9" width="14" height="11" fill="#FFCCBC" />
    <rect x="8" y="9" width="2" height="5" fill="#4E342E" />
    <rect x="22" y="9" width="2" height="5" fill="#4E342E" />
    <rect x="10" y="12" width="5" height="3" fill="#231F20" />
    <rect x="17" y="12" width="5" height="3" fill="#231F20" />
    <rect x="15" y="13" width="2" height="1" fill="#231F20" />
    <rect x="11" y="13" width="2" height="1" fill="#80DEEA" />
    <rect x="18" y="13" width="2" height="1" fill="#80DEEA" />
    <rect x="14" y="17" width="4" height="1" fill="#D84315" />
    <rect x="7" y="20" width="18" height="12" fill="#00ACC1" />
    <rect x="14" y="20" width="4" height="12" fill="#FFE082" />
    <rect x="9" y="23" width="2" height="2" fill="#FF7043" />
    <rect x="21" y="25" width="2" height="2" fill="#66BB6A" />
    <rect x="9" y="28" width="2" height="2" fill="#FFE082" />
  </svg>
);

function EditableText({ as: Element = 'p', className = '', initialValue, label }) {
  const [value, setValue] = useState(initialValue);

  return (
    <Element
      className={`editable-text ${className}`}
      contentEditable
      suppressContentEditableWarning
      spellCheck={false}
      title={`Clique para editar: ${label}`}
      aria-label={`${label} — clique para editar`}
      onBlur={(event) => setValue(event.currentTarget.textContent || '')}
    >
      {value}
    </Element>
  );
}

export default function ProfileSection({ onNotify }) {
  const [avatar, setAvatar] = useState('');

  const handlePhotoChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      onNotify('Selecione um arquivo de imagem para atualizar a foto.');
      event.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatar(reader.result);
        onNotify('Foto atualizada na ficha do programador.');
      } else {
        onNotify('Não foi possível carregar essa imagem.');
      }
    };
    reader.onerror = () => {
      onNotify('Não foi possível ler o arquivo de imagem.');
    };
    reader.readAsDataURL(file);
  };

  const resetAvatar = () => {
    setAvatar('');
    onNotify('Avatar pixel art padrão restaurado.');
  };

  return (
    <div className="profile-section">
      <div className="profile-card-wrap">
        <span className="tape profile-tape profile-tape-left" aria-hidden="true" />
        <span className="tape tape-coral profile-tape profile-tape-right" aria-hidden="true" />
        <div className="profile-edition-badge">
          <span>★ FICHA DEV ★</span>
          <span>EDIÇÃO 2003</span>
        </div>

        <article className="collector-card">
          <div className="collector-card-inner">
            <div className="profile-card-header">
              <div>
                <span className="profile-index">INDEX #042 • HABITAT: PRAIA &amp; ZOO</span>
                <div className="profile-name-row">
                  <EditableText
                    as="h1"
                    className="profile-name"
                    initialValue="LUCAS SILVA"
                    label="nome"
                  />
                  <span title="Clique no nome para editar" aria-hidden="true">✏️</span>
                </div>
              </div>
              <div className="profile-classification">
                <div className="profile-experience">
                  <span>EXP. DEV</span>
                  <strong>FULL-STACK</strong>
                </div>
                <span className="profile-type" title="Tipo: Código & Natureza">🌿</span>
                <span className="profile-type profile-type-ocean" title="Subtipo: Interface & Web">🌊</span>
              </div>
            </div>

            <div className="profile-photo-frame">
              <div className="profile-photo">
                {avatar ? <img src={avatar} alt="Foto do programador" /> : defaultAvatar}
              </div>
              <label className="retro-button profile-upload-button" htmlFor="profile-photo-upload">
                <span aria-hidden="true">📷</span>
                <span>Carregar Foto</span>
              </label>
              <input
                className="visually-hidden"
                id="profile-photo-upload"
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
              />
              {avatar && (
                <button
                  className="retro-button profile-reset-button"
                  onClick={resetAvatar}
                  type="button"
                >
                  👾 Restaurar Pixel
                </button>
              )}
            </div>

            <div className="profile-registration">
              REGISTRO: 042 • DESENVOLVEDOR WEB • ALT: 1.78m • BASE: BRASIL
            </div>

            <div className="profile-bio">
              <div className="profile-bio-heading">
                <strong>📖 DESCRIÇÃO DO INDEX:</strong>
                <span>[clique no texto para editar]</span>
              </div>
              <EditableText
                className="profile-bio-text"
                initialValue="Programador especializado em criar aplicações web criativas, interfaces acessíveis e sistemas robustos. Combina a organização técnica de bancos de dados com a leveza visual da praia e da natureza."
                label="descrição"
              />
            </div>

            <div className="profile-expertise">
              <div className="expertise-row">
                <span className="expertise-icon">💧</span>
                <div className="expertise-copy">
                  <h2>Arquitetura Front-End</h2>
                  <p>Desenvolvimento de interfaces responsivas com React, TypeScript e Tailwind CSS.</p>
                </div>
                <span className="expertise-tag">UI / WEB</span>
              </div>
              <div className="expertise-row">
                <span className="expertise-icon expertise-icon-green">🌿</span>
                <div className="expertise-copy">
                  <h2>Engenharia Back-End &amp; APIs</h2>
                  <p>Construção de serviços escaláveis, bancos de dados relacionais e integrações REST.</p>
                </div>
                <span className="expertise-tag expertise-tag-green">NODE / SQL</span>
              </div>
            </div>

            <div className="profile-card-footer">
              <div>
                <span>STACK PRINCIPAL:</span>
                <span className="profile-stack">JS • TS • React • Node</span>
              </div>
              <span className="profile-catalog">CATÁLOGO PESSOAL v2.0</span>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
