/* Sosial şəbəkələr və sərbəst rubrikalar */
(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const lang = () => { const l = document.documentElement.lang; return l === 'en' || l === 'ru' ? l : 'az' };
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* Ekranda görünəndə animasiyanı başlat */
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((es, o) => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('uy-in'); o.unobserve(en.target) } }), { threshold: .25 })
    : null;
  const reveal = el => { if (!el) return; if (io && !calm) io.observe(el); else el.classList.add('uy-in') };

  /* ---- Sosial şəbəkələr: başlıq (AZ/EN/RU) ---- */
  const SOC = { az: 'Bizi izləyin', en: 'Follow us', ru: 'Мы в соцсетях' };
  const soc = $('#uy-soc'), st = $('#uy-soc-t');
  const paintSoc = () => { if (st) st.textContent = SOC[lang()] };
  paintSoc(); reveal(soc);
  new MutationObserver(paintSoc).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  /* ---- Sərbəst rubrikalar: hər düymə öz məzmununu açır ---- */
  const rb = $('#rb'), pn = $('#uy-rb-panel');
  if (!rb || !pn) return;
  const CTA = { az: 'Bizə yazın', en: 'Write to us', ru: 'Напишите нам' };
  const RB = [
    { e: '👩‍👧', c: '236,74,103', t: {
      az: 'Analardan səmimi sözlər: təcrübə, narahatlıq, ümid və uşaq tərbiyəsi barədə fikirlər bu rubrikada toplanır.',
      en: 'Heartfelt words from mothers: experiences, worries, hopes and thoughts on raising children are gathered here.',
      ru: 'Искренние слова матерей: опыт, тревоги, надежды и мысли о воспитании детей собраны здесь.' } },
    { e: '🤝', c: '245,158,11', t: {
      az: 'Sosial işçilərin gündəlik işindən qeydlər, ailələrə və uşaqlara dair praktik məsləhətlər.',
      en: 'Notes from social workers’ daily practice and practical advice for families and children.',
      ru: 'Заметки из ежедневной практики соцработников и практические советы для семей и детей.' } },
    { e: '🧠', c: '139,92,246', t: {
      az: 'Psixoloqlardan uşaqların emosional dayanıqlığı, stress və özünəinamın güclənməsi haqqında sadə izahlar.',
      en: 'Simple explanations from psychologists about children’s emotional resilience, stress and building confidence.',
      ru: 'Простые объяснения психологов об эмоциональной устойчивости детей, стрессе и уверенности в себе.' } },
    { e: '📚', c: '16,185,129', t: {
      az: 'Müəllim və pedaqoqların təhsil, öyrənmə üsulları və uşaqların bacarıqlarının inkişafı barədə fikirləri.',
      en: 'Teachers’ and educators’ views on learning, study methods and developing children’s skills.',
      ru: 'Мнения педагогов об обучении, методах учёбы и развитии навыков детей.' } },
    { e: '🗣️', c: '14,165,233', t: {
      az: 'Uşaqların öz sözləri, rəsmləri və arzuları: onlar eşidilməlidir, fikirləri vacibdir.',
      en: 'Children’s own words, drawings and dreams: they deserve to be heard and their opinions matter.',
      ru: 'Собственные слова, рисунки и мечты детей: их нужно слышать, их мнение важно.' } },
    { e: '📖', c: '249,115,22', t: {
      az: 'Çətinliklərdən keçib ayağa qalxanların real hekayələri başqalarına ilham və ümid verir.',
      en: 'Real stories of people who overcame hardship and stood up again bring inspiration and hope to others.',
      ru: 'Реальные истории людей, переживших трудности и вставших на ноги, дарят вдохновение и надежду.' } },
    { e: '✉️', c: '236,72,153', t: {
      az: 'Cəmiyyətə ünvanlanmış açıq məktublar və çağırışlar: hər kəs uşaqların gələcəyi üçün fikrini bildirə bilər.',
      en: 'Open letters and appeals to society: everyone can voice an opinion for the sake of children’s future.',
      ru: 'Открытые письма и обращения к обществу: каждый может высказаться ради будущего детей.' } }
  ];
  let cur = 0;
  const h2 = $('[data-i="ru_t"]'); if (h2) { h2.id = h2.id || 'uy-ru-t'; rb.setAttribute('aria-labelledby', h2.id) }
  rb.setAttribute('role', 'tablist');

  function show(i, replay) {
    const bs = [...rb.children]; if (!bs.length) return;
    cur = Math.max(0, Math.min(i, bs.length - 1));
    bs.forEach((b, k) => {
      const on = k === cur;
      b.style.setProperty('--i', k);
      b.classList.toggle('on', on);
      b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', on); b.setAttribute('aria-controls', 'uy-rb-panel');
      b.tabIndex = on ? 0 : -1;
    });
    const d = RB[cur] || RB[0], l = lang();
    pn.style.setProperty('--ac', d.c);
    pn.innerHTML = '<div class="uy-rb-e" aria-hidden="true"></div><div class="uy-rb-b"><strong class="uy-rb-h"></strong><p class="uy-rb-t"></p><a class="btn" href="#contact"></a></div>';
    pn.querySelector('.uy-rb-e').textContent = d.e;
    pn.querySelector('.uy-rb-h').textContent = bs[cur].textContent;
    pn.querySelector('.uy-rb-t').textContent = d.t[l];
    pn.querySelector('.btn').textContent = '✍️ ' + CTA[l];
    if (replay !== false && !calm) { pn.classList.remove('uy-anim'); void pn.offsetWidth; pn.classList.add('uy-anim') }
    pn.setAttribute('aria-labelledby', bs[cur].id || (bs[cur].id = 'uy-rb-' + cur));
  }

  rb.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || !rb.contains(b)) return;
    show([...rb.children].indexOf(b));
  });
  rb.addEventListener('keydown', e => {
    const n = rb.children.length; if (!n) return;
    let k = cur;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') k = (cur + 1) % n;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') k = (cur - 1 + n) % n;
    else if (e.key === 'Home') k = 0; else if (e.key === 'End') k = n - 1; else return;
    e.preventDefault(); show(k); rb.children[k].focus();
  });
  /* Dil dəyişəndə sayt düymələri yenidən qurur — məzmunu da yenilə */
  new MutationObserver(() => show(cur, false)).observe(rb, { childList: true });
  show(0, false);
  reveal(rb);
})();
