(() => {
  const form = document.querySelector('#visitor-note-form');
  const status = document.querySelector('#note-status');
  const avatar = document.querySelector('#guide-avatar');
  const panel = document.querySelector('#insight-card');
  const close = document.querySelector('#insight-close');
  const storageKey = 'nikhil-portfolio-visitor-notes-v1';

  form?.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const note = String(data.get('note') || '').trim();
    if (!note) return;

    const entry = {
      name: String(data.get('name') || '').trim() || 'Visitor',
      note,
      date: new Date().toISOString()
    };
    let saved = true;
    let notes = [];
    try {
      notes = JSON.parse(localStorage.getItem(storageKey) || '[]');
      notes.push(entry);
      localStorage.setItem(storageKey, JSON.stringify(notes));
    } catch {
      saved = false;
    }

    const markdown = [
      '# Visitor note',
      '',
      `**From:** ${entry.name.replace(/[\r\n]+/g, ' ')}`,
      `**Date:** ${entry.date}`,
      '',
      entry.note,
      ''
    ].join('\n');
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `visitor-note-${entry.date.slice(0, 10)}.md`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);

    status.textContent = saved
      ? 'Markdown note downloaded and kept in this browser. It has not been sent to Nikhil.'
      : 'Markdown note downloaded. This browser could not keep a local copy.';
    form.reset();
  });

  const insights = [
    { selector: '.hero', section: 'PROFILE', title: 'Logistics, data, and AI—connected.', copy: 'A path from operational questions to useful digital decisions.', flow: ['OPERATIONS', 'DATA', 'DECISIONS'] },
    { selector: '#work', section: 'SELECTED WORK', title: 'Ideas move from analysis to operations.', copy: 'Freight intelligence, agentic workflow design, routing, trade automation, and digital twins.', flow: ['FREIGHT', 'WORKFLOWS', 'NETWORKS'] },
    { selector: '#experience', section: 'BOSCH EXPERIENCE', title: 'A progression through data and operations.', copy: 'Three roles across freight analytics, foreign trade, logistics workflows, integration and operational delivery.', flow: ['ANALYZE', 'BUILD', 'INTEGRATE'] },
    { selector: '.capabilities', section: 'STRENGTHS', title: 'A practical technical toolkit.', copy: 'Python and data platforms; applied models and agent tools; logistics analysis; APIs, visualization and delivery.', flow: ['DATA', 'AI / ML', 'DELIVERY'] },
    { selector: '.education', section: 'EDUCATION', title: 'Data science, grounded in continuous learning.', copy: 'M.Sc. Data Science at REVA University · CGPA 9.27/10.', flow: ['FOUNDATION', 'LEARNING', 'APPLICATION'] },
    { selector: '.publications', section: 'PUBLICATIONS', title: 'Research into patterns and integrity.', copy: 'Work on sentiment analysis and FASTag fraud detection.', flow: ['QUESTIONS', 'EVIDENCE', 'RESEARCH'] },
    { selector: '.languages', section: 'HUMAN SIDE', title: 'Four languages. Many ways to connect.', copy: 'English, Kannada, Hindi, and Telugu.', flow: ['ENGLISH', 'KANNADA', 'HINDI · TELUGU'] },
    { selector: '#contact', section: 'CONTACT', title: 'Continue the conversation.', copy: 'Reach Nikhil by email or LinkedIn.', flow: ['EMAIL', 'IDEAS', 'LINKEDIN'] },
    { selector: '#visitor-note', section: 'VISITOR NOTE', title: 'Leave a small signal.', copy: 'Write a note and save it as Markdown on your device—no GitHub sign-in.', flow: ['WRITE', 'SAVE', 'SHARE'] }
  ];

  const currentInsight = () => {
    const marker = window.scrollY + window.innerHeight * 0.42;
    let active = insights[0];
    for (const insight of insights) {
      const section = document.querySelector(insight.selector);
      if (section && section.getBoundingClientRect().top + window.scrollY <= marker) active = insight;
    }
    return active;
  };

  const refreshInsight = () => {
    if (!panel || panel.hidden) return;
    const insight = currentInsight();
    panel.querySelector('#insight-section').textContent = insight.section;
    panel.querySelector('#insight-title').textContent = insight.title;
    panel.querySelector('#insight-copy').textContent = insight.copy;
    panel.querySelector('#insight-flow').replaceChildren(...insight.flow.flatMap((label, index) => {
      const items = [Object.assign(document.createElement('span'), { textContent: label })];
      if (index < insight.flow.length - 1) items.push(document.createElement('i'));
      return items;
    }));
  };

  avatar?.addEventListener('click', () => {
    if (!panel) return;
    const opening = panel.hidden;
    panel.hidden = !opening;
    avatar.setAttribute('aria-expanded', String(opening));
    if (opening) refreshInsight();
  });
  close?.addEventListener('click', () => {
    panel.hidden = true;
    avatar?.setAttribute('aria-expanded', 'false');
    avatar?.focus();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && panel && !panel.hidden) {
      panel.hidden = true;
      avatar?.setAttribute('aria-expanded', 'false');
      avatar?.focus();
    }
  });

  let frame = 0;
  const updateAvatar = () => {
    frame = 0;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const phase = Math.min(3, Math.floor((window.scrollY / maxScroll) * 4));
    avatar?.setAttribute('data-phase', String(phase));
    refreshInsight();
  };
  window.addEventListener('scroll', () => {
    if (!frame) frame = requestAnimationFrame(updateAvatar);
  }, { passive: true });
  window.addEventListener('resize', updateAvatar, { passive: true });
  updateAvatar();

  if (avatar && matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener('pointermove', event => {
      const dx = Math.max(-11, Math.min(11, (event.clientX / innerWidth - 0.5) * 20));
      const dy = Math.max(-11, Math.min(11, (event.clientY / innerHeight - 0.5) * 20));
      avatar.style.setProperty('--follow-x', `${dx}px`);
      avatar.style.setProperty('--follow-y', `${dy}px`);
    }, { passive: true });
  }
})();
