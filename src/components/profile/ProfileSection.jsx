import { profile } from '../../data/portfolioData';
import './profile-section.css';

const defaultAvatar = (
  <svg className="pixel-avatar" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="6" y="7" width="20" height="2" fill="#1B4332" />
    <rect x="9" y="4" width="14" height="3" fill="#2D6A4F" />
    <rect x="9" y="6" width="14" height="1" fill="#F8FAFC" />
    <rect x="9" y="9" width="14" height="11" fill="#FFCCBC" />
    <rect x="8" y="9" width="2" height="5" fill="#4E342E" />
    <rect x="22" y="9" width="2" height="5" fill="#4E342E" />
    <rect x="10" y="12" width="5" height="3" fill="#231F20" />
    <rect x="17" y="12" width="5" height="3" fill="#231F20" />
    <rect x="15" y="13" width="2" height="1" fill="#231F20" />
    <rect x="11" y="13" width="2" height="1" fill="#80DEEA" />
    <rect x="18" y="13" width="2" height="1" fill="#80DEEA" />
    <rect x="14" y="17" width="4" height="1" fill="#D84315" />
    <rect x="7" y="20" width="18" height="12" fill="#0284C7" />
    <rect x="14" y="20" width="4" height="12" fill="#F8FAFC" />
    <rect x="9" y="23" width="2" height="2" fill="#1B4332" />
    <rect x="21" y="25" width="2" height="2" fill="#2D6A4F" />
    <rect x="9" y="28" width="2" height="2" fill="#F8FAFC" />
  </svg>
);

export default function ProfileSection() {
  return (
    <div className="profile-section">
      <div className="profile-card-wrap">
        <span className="tape profile-tape profile-tape-left" aria-hidden="true" />
        <span className="tape tape-coral profile-tape profile-tape-right" aria-hidden="true" />

        <article className="collector-card">
          <div className="collector-card-inner">
            <div className="profile-card-header">
              <div>
                <span className="profile-index">FICHA DE PERFIL • DESENVOLVEDOR</span>
                <div className="profile-name-row">
                  <h1 className="profile-name">{profile.name}</h1>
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
              <div className="profile-photo">{defaultAvatar}</div>
            </div>

            <div className="profile-registration">
              REGISTRO: 042 • DESENVOLVEDOR WEB • ALT: {profile.height} • PAÍS: {profile.country}
            </div>

            <div className="profile-bio">
              <div className="profile-bio-heading">
                <strong>📖 DESCRIÇÃO DO PERFIL:</strong>
              </div>
              <p className="profile-bio-text">{profile.description}</p>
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
