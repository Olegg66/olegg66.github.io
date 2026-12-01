(() => {
  'use strict';
  const data = window.PORTFOLIO;
  if (!data) return;
  const main = document.querySelector('#main');
  const pages = ['about', 'education', 'publications', 'media', 'career', 'awards'];
  const pageTitles = {about: 'About', education: 'Education', publications: 'Publications', media: 'Media Coverage', career: 'Career', awards: 'Awards'};
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));
  const safeUrl = value => /^(https?:\/\/|mailto:)/i.test(value) || /^(assets\/)[a-z0-9_./-]+$/i.test(value) ? escape(value) : '#';
  const external = (url, label, cls = 'text-link') => `<a class="${cls}" href="${safeUrl(url)}" target="_blank" rel="noopener noreferrer">${escape(label)}</a>`;
  const plus = '<span class="expand-icon" aria-hidden="true"></span>';
  const placeholder = text => text ? `<div class="editor-note"><span>Details to add</span><p>${escape(text)}</p></div>` : '';
  const heading = (eyebrow, title, description) => `<div class="page-heading"><p class="eyebrow">${eyebrow}</p><h1 tabindex="-1">${title}</h1><p class="page-intro">${description}</p></div>`;
  const icons = {
    wave: '<path d="M2 13c4-12 8 12 12 0s8 12 12 0M2 21c4-12 8 12 12 0s8 12 12 0"/>',
    compute: '<rect x="6" y="6" width="20" height="20" rx="3"/><rect x="12" y="12" width="8" height="8" rx="1"/><path d="M11 2v4m10-4v4M11 26v4m10-4v4M2 11h4m-4 10h4m20-10h4m-4 10h4"/>',
    network: '<path d="m7 8 9 8 9-9M7 25l9-9 10 9"/><circle cx="7" cy="8" r="3"/><circle cx="7" cy="25" r="3"/><circle cx="16" cy="16" r="3"/><circle cx="25" cy="7" r="3"/><circle cx="26" cy="25" r="3"/>'
  };

  function about() {
    const p = data.profile;
    return `<section class="page about-page" data-section="about">
      <div class="hero">
        <div class="hero-copy"><p class="eyebrow">${escape(p.eyebrow)}</p><h1 tabindex="-1">${escape(p.firstName)}<br><span>${escape(p.lastName)}.</span></h1><p class="hero-role">${escape(p.role)}</p><p class="hero-intro">${escape(p.introduction)}</p><div class="hero-actions"><a class="button primary" href="#publications">Explore publications</a><a class="button secondary" href="${safeUrl(p.cv)}" download="Oleg_Ponomarev_CV.pdf">Download CV <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v9m-3-3 3 3 3-3M4 13v4h12v-4"/></svg></a></div><div class="hero-social">${external(p.github, 'GitHub')}<span aria-hidden="true">/</span>${external(p.telegram, 'Telegram')}<span aria-hidden="true">/</span><a class="text-link" href="mailto:${escape(p.email)}">Email</a></div></div>
        <div class="portrait-column"><figure class="portrait-frame"><img src="${safeUrl(p.portrait)}" alt="${escape(p.portraitAlt)}" width="680" height="800">${p.portraitIsPlaceholder ? '<figcaption class="portrait-caption"><span class="small-square" aria-hidden="true"></span>A place for your portrait</figcaption>' : ''}</figure><div class="current-position"><p class="overline">CURRENTLY</p><p>${escape(p.current)}</p><span>${escape(p.institution)}</span></div></div>
      </div>
      <section class="research-interests" aria-labelledby="interests-title"><div class="section-title"><h2 id="interests-title">Following the physics.<br><span>Building the methods.</span></h2><p>${escape(p.biography)}</p></div><div class="interest-grid">${data.interests.map(i => `<article class="interest-card"><svg class="interest-icon" viewBox="0 0 32 32" aria-hidden="true">${icons[i.icon] || icons.wave}</svg><h3>${escape(i.title)}</h3><p>${escape(i.text)}</p></article>`).join('')}</div></section>
      <section class="explore-strip" aria-label="Explore this portfolio"><div><p class="eyebrow">A CLOSER LOOK</p><h2>A little more about my work.</h2></div><div class="explore-links"><a href="#education">Education</a><a href="#career">Career</a><a href="#awards">Awards</a><a href="#media">Media Coverage</a></div></section>
    </section>`;
  }
  function education() {
    // Optional field in content.js: graduationPhoto: "assets/graduation.jpg"
    // JPG, JPEG, PNG and WebP files are supported as well as SVG.
    const graduationPhoto = data.graduationPhoto || 'assets/IMG_20260701_211027_200.png';
    const graduationIsPlaceholder = graduationPhoto.endsWith('IMG_20260701_211027_200.png');
    return `<section class="page inner-page" data-section="education">${heading('BACKGROUND & TRAINING', 'Education<span>.</span>', 'From a foundation in physics to computational and data science.')}
      <div class="education-layout">
        <figure class="education-portrait"><div class="education-photo-frame"><img src="${safeUrl(graduationPhoto)}" alt="${graduationIsPlaceholder ? 'Placeholder for a graduation portrait' : escape(data.graduationPhotoAlt || 'Oleg Ponomarev in a graduation gown, holding his diploma')}" width="600" height="800">${graduationIsPlaceholder ? '<span class="education-photo-label">A place for your graduation portrait</span>' : ''}</div><figcaption><p class="eyebrow">GRADUATION</p><p class="education-photo-school">Lomonosov Moscow State University</p></figcaption></figure>
        <div class="education-list">${data.education.map(e => `<article class="education-row"><div class="education-date"><p>${escape(e.dates)}</p><span class="status ${e.status === 'IN PROGRESS' ? 'current' : ''}">${escape(e.status)}</span></div><div class="education-body"><div class="institution-icon" aria-hidden="true">${escape(e.abbreviation)}</div><div><p class="overline">${escape(e.type)}</p><h2>${escape(e.degree)}</h2><p class="institution">${escape(e.institution)}</p><p class="education-description">${escape(e.description)}</p>${placeholder(e.placeholder)}</div></div></article>`).join('')}</div>
      </div>
      <section class="skills-section" aria-labelledby="skills-title"><p class="eyebrow">RESEARCH TOOLKIT</p><h2 id="skills-title">Tools I work with.</h2><div class="skills-grid">${data.skills.map(s=>`<div><h3>${escape(s.label)}</h3><p>${escape(s.items)}</p></div>`).join('')}</div></section></section>`;
  }
  function publications() {
    return `<section class="page inner-page" data-section="publications">${heading('SELECTED RESEARCH', 'Publications<span>.</span>', 'Physical insight, numerical methods and real-world observations. Select a paper to explore the work.')}
      <div class="list-context"><span>PEER-REVIEWED PUBLICATIONS</span><span>${data.publications.length} papers · 2025–2026</span></div><div class="publication-list">${data.publications.map(p=>`<details class="publication-card" id="${escape(p.id)}"><summary><span class="paper-year">${escape(p.year)}</span><span class="paper-main"><span class="publication-meta">${escape(p.journal)}<span class="meta-divider" aria-hidden="true">/</span><span>${escape(p.category)}</span></span><span class="paper-title">${escape(p.title)}</span><span class="paper-authors">${escape(p.authors)}</span></span>${plus}</summary><div class="publication-content"><div class="publication-text"><h2>What is this work about?</h2><p>${escape(p.description)}</p><p>${escape(p.approach)}</p><div class="result-box"><span>KEY RESULT</span><p>${escape(p.result)}</p></div><div class="paper-links">${external('https://doi.org/'+p.doi, 'Read paper', 'button primary compact')}${p.code ? external(p.code, 'View code', 'button secondary compact') : ''}</div><p class="doi">DOI: ${escape(p.doi)}</p>${placeholder(p.placeholder)}</div><figure class="paper-figure"><img src="${safeUrl(p.image)}" alt="${escape(p.imageAlt)}" width="800" height="600" loading="lazy"><figcaption>${escape(p.caption)}</figcaption></figure></div></details>`).join('')}</div><p class="section-footnote">Illustrations are conceptual placeholders and do not show measured data.</p></section>`;
  }
  function career() {
    return `<section class="page inner-page" data-section="career">${heading('EXPERIENCE & CONTRIBUTIONS', 'Career<span>.</span>', 'Applying quantitative thinking to practical problems. Expand a role to see my contributions.')}
      <div class="career-list">${data.career.map(c=>`<details class="career-card" id="${escape(c.id)}"><summary><span class="company-icon" aria-hidden="true">${escape(c.abbreviation)}</span><span class="career-heading"><span class="overline">${escape(c.dates)}</span><span class="career-role">${escape(c.role)}</span><span class="career-company">${escape(c.company)}</span></span><span class="career-type">${escape(c.type)}</span>${plus}</summary><div class="career-content"><p>${escape(c.introduction)}</p><h2>What I worked on</h2><ul>${c.bullets.map(b=>`<li>${escape(b)}</li>`).join('')}</ul><div class="tag-list">${c.tags.map(t=>`<span>${escape(t)}</span>`).join('')}</div></div></details>`).join('')}</div>${data.careerPlaceholder ? `<div class="next-chapter"><span class="chapter-plus" aria-hidden="true">+</span><div><h2>The next chapter.</h2><p>${escape(data.careerPlaceholder)}</p><span>PLACEHOLDER FOR A FUTURE ENTRY</span></div></div>` : ''}<aside class="career-research"><div><p class="eyebrow">ALONGSIDE MY PROFESSIONAL WORK</p><h2>Research is a through line.</h2><p>My publications bring together physical modeling, scientific computing and machine learning.</p></div><a href="#publications" class="button secondary">Explore the research</a></aside></section>`;
  }
  function awards() {
    return `<section class="page inner-page" data-section="awards">${heading('RECOGNITION & MILESTONES', 'Awards & achievements<span>.</span>', 'Selected recognition in research, data science and physics. Expand an award for more context.')}
      <div class="list-context"><span>SELECTED AWARDS & COMPETITIONS</span><span>${data.awards.length} distinctions</span></div><div class="award-list">${data.awards.map(a=>`<details class="award-card" id="${escape(a.id)}"><summary><span class="award-year">${escape(a.year)}</span><span class="award-heading"><span class="award-title">${escape(a.title)}</span><span class="award-organisation">${escape(a.organisation)}</span></span><span class="award-category">${escape(a.category)}</span>${plus}</summary><div class="award-content"><p>${escape(a.description)}</p>${placeholder(a.placeholder)}</div></details>`).join('')}</div></section>`;
  }
  function media() {
    const coverage = data.media || [];
    return `<section class="page inner-page" data-section="media">${heading('RESEARCH IN THE NEWS', 'Media Coverage<span>.</span>', 'Selected reporting on my research in ocean sensing and geophysics. Headlines are presented in English; the original articles are in Russian.')}
      <div class="list-context"><span>SELECTED PRESS COVERAGE</span><span>${coverage.length} features · 2025–2026</span></div>
      <div class="media-list">${coverage.map(m => `<article class="media-card" id="${escape(m.id)}"><div class="media-outlet"><span class="media-publisher">${escape(m.outlet)}</span><span class="media-year">${escape(m.year)}</span></div><div class="media-body"><p class="media-meta">${escape(m.category)} <span aria-hidden="true">/</span> ${escape(m.language)} original</p><h2>${external(m.url, m.title, 'media-title-link')}</h2><p class="media-description">${escape(m.description)}</p><div class="media-actions">${external(m.url, 'Read coverage', 'button primary compact')}<a href="#publications/${escape(m.publicationId)}" class="button secondary compact">Related publication</a></div><p class="media-related">Related research: ${escape(m.relatedLabel)}</p></div></article>`).join('')}</div></section>`;
  }
  const templates = {about, education, publications, media, career, awards};
  main.innerHTML = pages.map(p=>templates[p]()).join('');
  document.querySelectorAll('[data-contact]').forEach(a=>{
    const type=a.dataset.contact; a.href=type==='email' ? 'mailto:'+data.profile.email : data.profile[type];
  });
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-nav');
  function closeMenu() {menuToggle.setAttribute('aria-expanded','false'); nav.classList.remove('is-open');}
  menuToggle.addEventListener('click',()=>{
    const expanded=menuToggle.getAttribute('aria-expanded')==='true';
    menuToggle.setAttribute('aria-expanded',String(!expanded));nav.classList.toggle('is-open',!expanded);
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();}});
  document.addEventListener('click',e=>{if(!e.target.closest('.site-header')) closeMenu();});
  function route(initial = false) {
    const [requested, detailId] = location.hash.slice(1).split('/');
    if(requested === 'main') {main.focus(); return;}
    const page=pages.includes(requested) ? requested : 'about';
    document.querySelectorAll('[data-section]').forEach(section=>{section.hidden=section.dataset.section!==page;});
    document.querySelectorAll('[data-page]').forEach(a=>{if(a.dataset.page===page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
    document.title=`${pageTitles[page]} — ${data.profile.name}`;
    closeMenu();
    if(!initial){window.scrollTo({top:0,behavior:'instant'});main.querySelector(`[data-section="${page}"] h1`).focus({preventScroll:true});}
    if(detailId){const detail=document.getElementById(detailId);if(detail?.tagName==='DETAILS' && detail.closest('[data-section]').dataset.section===page){detail.open=true;requestAnimationFrame(()=>detail.scrollIntoView({block:'start'}));}}
  }
  window.addEventListener('hashchange',()=>route());
  route(true);
})();
