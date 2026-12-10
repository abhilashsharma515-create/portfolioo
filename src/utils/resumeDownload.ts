import {
  ACHIEVEMENTS_LIST,
  CERTIFICATIONS_LIST,
  EDUCATION_LIST,
  PORTFOLIO_PROFILE,
  PROJECTS_LIST,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

export function downloadResumeFile(): void {
  const htmlContent = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${PORTFOLIO_PROFILE.name} — Resume</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #0f172a;
      max-width: 820px;
      margin: 40px auto;
      padding: 0 24px;
      line-height: 1.55;
    }
    header { border-bottom: 2px solid #0f172a; padding-bottom: 16px; margin-bottom: 24px; }
    h1 { margin: 0 0 4px; font-size: 28px; }
    .tagline { font-size: 15px; color: #4338ca; font-weight: 600; margin: 0 0 8px; }
    .meta { font-size: 13px; color: #475569; }
    section { margin-bottom: 22px; }
    h2 { font-size: 14px; text-transform: uppercase; letter-spacing: 0.08em; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; margin-bottom: 10px; color: #1e293b; }
    h3 { font-size: 15px; margin: 0 0 2px; }
    p { margin: 4px 0 10px; font-size: 14px; color: #334155; }
    ul { margin: 4px 0 10px; padding-left: 18px; font-size: 14px; color: #334155; }
    li { margin-bottom: 4px; }
    .row { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
    .muted { font-size: 13px; color: #64748b; }
  </style>
</head>
<body>
  <header>
    <h1>${PORTFOLIO_PROFILE.name}</h1>
    <p class="tagline">${PORTFOLIO_PROFILE.tagline}</p>
    <div class="meta">
      ${PORTFOLIO_PROFILE.location} &middot; ${PORTFOLIO_PROFILE.phone} &middot; ${PORTFOLIO_PROFILE.emailPlaceholder} &middot; ${PORTFOLIO_PROFILE.githubHandle}
    </div>
  </header>

  <section>
    <h2>Summary</h2>
    <p>${PORTFOLIO_PROFILE.bio}</p>
  </section>

  <section>
    <h2>Education</h2>
    ${EDUCATION_LIST.map(
      (edu) => `
      <div style="margin-bottom: 10px;">
        <div class="row">
          <h3>${edu.institution}</h3>
          <span class="muted">${edu.status}</span>
        </div>
        <p style="margin: 2px 0; font-weight: 600;">${edu.degree}</p>
        <p>${edu.focus}</p>
      </div>`
    ).join('')}
  </section>

  <section>
    <h2>Technical Skills</h2>
    <ul>
      ${SKILL_CATEGORIES.map(
        (cat) => `<li><strong>${cat.title}:</strong> ${cat.items.join(', ')}</li>`
      ).join('')}
    </ul>
  </section>

  <section>
    <h2>Projects</h2>
    ${PROJECTS_LIST.map(
      (proj) => `
      <div style="margin-bottom: 12px;">
        <div class="row">
          <h3>${proj.title}</h3>
          <span class="muted">${proj.techStack.join(' · ')}</span>
        </div>
        <p>${proj.shortDescription}</p>
      </div>`
    ).join('')}
  </section>

  <section>
    <h2>Certifications &amp; Achievements</h2>
    <ul>
      ${CERTIFICATIONS_LIST.map((cert) => `<li><strong>${cert.title}</strong> (${cert.issuer}) — ${cert.focus}</li>`).join('')}
      ${ACHIEVEMENTS_LIST.map((ach) => `<li><strong>${ach.title}:</strong> ${ach.description}</li>`).join('')}
    </ul>
  </section>
</body>
</html>`;

  const blob = new Blob([htmlContent], {type: 'text/html;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Aryan_Kumawat_Resume.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function printResume(): void {
  window.print();
}
