import './scenery-background.css';

export default function SceneryBackground() {
  return (
    <div className="scenery-background" aria-hidden="true">
      <span className="scenery-sun" />
      <span className="scenery-cloud scenery-cloud-one" />
      <span className="scenery-cloud scenery-cloud-two" />
      <span className="scenery-cloud scenery-cloud-three" />
      <svg className="scenery-landscape" viewBox="0 0 1440 720" preserveAspectRatio="none">
        <path d="M-50 520 220 160 510 520Z" fill="#64748b" />
        <path d="m220 160-85 110 40 15 30-30 30 35 40-30 30 10Z" fill="#f8fafc" />
        <path d="m320 520 360-410 360 410Z" fill="#475569" />
        <path d="M680 110 560 248l50 17 45-40 40 50 50-40 55 13Z" fill="#fff" />
        <path d="m860 520 330-375 330 375Z" fill="#526071" />
        <path d="m1190 145-100 115 45 15 40-35 40 40 40-35 35 15Z" fill="#f8fafc" />
        <path d="M0 450q360-70 760-5t680-30v305H0Z" fill="#2d6a4f" />
        <path d="M0 485q480-50 920 5t520-25v255H0Z" fill="#1b4332" />
        <path d="M410 432q55 23 20 50t65 50q35 20-5 43h50q35-25-5-50t-65-45q35-28-35-48Z" fill="#c2a887" />
        <path d="M1060 445q-50 25-15 55t-60 55h40q50-30 15-57t45-53Z" fill="#c2a887" />
        <g fill="#143627">
          <path d="m90 360-35 135h70Zm85 20-30 125h60Zm95 40-25 85h50Zm910-48-32 130h64Zm105-32-37 117h74Zm90 30-30 100h60Z" />
          <path d="M85 495h10v18H85Zm86 10h8v15h-8Zm95 5h8v14h-8Zm905-8h8v16h-8Zm105-7h10v18h-10Zm90 13h8v15h-8Z" fill="#4e342e" />
        </g>
        <path d="M0 555q360-20 720 3t720-13v175H0Z" fill="#234e37" />
        <path className="scenery-water" d="M0 572q380-20 740 4t700-12v156H0Z" fill="url(#stream-gradient)" />
        <path d="M0 572q380-20 740 4t700-12v10q-360 22-700 18T0 582Z" fill="#e0f7fa" opacity=".78" />
        <g fill="#64748b" opacity=".65">
          <ellipse cx="140" cy="625" rx="14" ry="7" />
          <ellipse cx="320" cy="610" rx="16" ry="8" />
          <ellipse cx="510" cy="638" rx="12" ry="6" />
          <ellipse cx="690" cy="615" rx="18" ry="8" />
          <ellipse cx="880" cy="630" rx="15" ry="7" />
          <ellipse cx="1090" cy="612" rx="13" ry="6" />
          <ellipse cx="1270" cy="635" rx="17" ry="8" />
        </g>
        <g className="scenery-ripples" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity=".65">
          <path d="M90 598h80m220 7h105m265-9h100m260 8h110" />
        </g>
        <defs>
          <linearGradient id="stream-gradient" x1="0" y1="560" x2="0" y2="720" gradientUnits="userSpaceOnUse">
            <stop stopColor="#7dd3fc" />
            <stop offset=".35" stopColor="#38bdf8" />
            <stop offset=".75" stopColor="#0284c7" />
            <stop offset="1" stopColor="#0369a1" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
