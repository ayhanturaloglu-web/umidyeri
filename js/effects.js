/* Vizual effektlər və Bootstrap ehtiyat rejimi */
(() => {
  const ls = { g: k => { try { return localStorage.getItem(k) } catch (e) { return null } }, s: (k, v) => { try { localStorage.setItem(k, v) } catch (e) { } } };
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const BS = () => window.bootstrap;
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const D = `c1h|Bir ianə, bir uşağa isti ev|One donation, one child’s warm home|Одно пожертвование — тёплый дом ребёнку
c1p|Dekabr kampaniyasında iştirak edin: hər manatın hara getdiyini görəcəksiniz.|Join the December drive and see where every manat goes.|Присоединяйтесь к декабрьской кампании и увидите, куда идёт каждый манат.
c1b|İndi ianə et|Donate now|Пожертвовать
c2h|Hər alış bir uşağa dəstəkdir|Every purchase supports a child|Каждая покупка помогает ребёнку
c2p|Uşaqların əl işləri və hədiyyə dəstləri sizi gözləyir.|Handmade goods and gift sets are waiting for you.|Поделки детей и подарочные наборы ждут вас.
c2b|Mağazaya keç|Visit the shop|В магазин
c3h|Könüllü ol, fərq yarat|Volunteer and make a difference|Станьте волонтёром и меняйте жизни
c3p|Bir saat vaxtınız bir uşağın bütün həftəsini dəyişə bilər.|One hour of your time can change a child’s whole week.|Один час вашего времени может изменить всю неделю ребёнка.
c3b|Müraciət et|Apply now|Подать заявку
c4h|Bizi ziyarət edin|Come and visit us|Приходите в гости
c4p|Əlaqə, xəritə və iş saatları bir yerdə.|Contact details, map and hours in one place.|Контакты, карта и часы работы в одном месте.
c4b|Əlaqə və xəritə|Contact & map|Контакты и карта
pp1|Slaydı dayandır|Pause slideshow|Остановить слайды
pp2|Slaydı davam etdir|Play slideshow|Продолжить слайды
on|Bağlantı bərpa olundu|Back online|Соединение восстановлено
off|İnternet bağlantısı yoxdur|You are offline|Нет подключения к интернету`;
  const U = { az: {}, en: {}, ru: {} }; D.split('\n').forEach(l => { const [k, a, e, r] = l.split('|'); U.az[k] = a; U.en[k] = e; U.ru[k] = r });
  let L = ls.g('lg'); if (!U[L]) L = 'az';
  const t = k => U[L][k] || k;

  /* Ana karusel: dayandır / davam et */
  const pp = $('#u4-pp'); let paused = calm;
  function ppLabel() { pp.textContent = paused ? '▶' : '⏸'; pp.setAttribute('aria-label', t(paused ? 'pp2' : 'pp1')) }
  pp.addEventListener('click', () => {
    const c = BS() && BS().Carousel.getOrCreateInstance($('#u4-car'));
    if (!c) return;
    paused = !paused; paused ? c.pause() : c.cycle(); ppLabel();
  });
  if (calm && BS()) BS().Carousel.getOrCreateInstance($('#u4-car')).pause();
  function render4() { $$('[data-u4]').forEach(e => e.textContent = t(e.dataset.u4)); ppLabel() }

  /* Ürək yağışı: ianə və alış düymələrində */
  function burst(x, y) {
    if (calm) return;
    for (let i = 0; i < 8; i++) {
      const h = document.createElement('span');
      h.className = 'u-bh'; h.textContent = '❤️';
      h.style.cssText = `left:${x}px;top:${y}px;--dx:${((Math.random() - .5) * 160).toFixed(0)}px;--dy:${(-60 - Math.random() * 90).toFixed(0)}px`;
      document.body.appendChild(h); setTimeout(() => h.remove(), 1100);
    }
  }
  document.addEventListener('click', e => {
    if (e.target.closest('.lang button')) { L = ls.g('lg'); if (!U[L]) L = 'az'; render4() }
    const th = e.target.closest('#th');
    if (th) { th.classList.remove('u-spin1'); void th.offsetWidth; th.classList.add('u-spin1') }
    const b = e.target.closest('[data-a="don"],[data-a="buy"],[data-u-bun]');
    if (b) { const r = b.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2) }
  });
  /* Düymələrdə dalğa effekti */
  document.addEventListener('pointerdown', e => {
    const b = e.target.closest('.btn'); if (!b || calm) return;
    const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height), sp = document.createElement('span');
    sp.className = 'u-rip';
    sp.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    b.appendChild(sp); setTimeout(() => sp.remove(), 650);
  });
  /* Loqo basanda səhifənin ən başına qayıt */
  const logo = $('.logo');
  if (logo) logo.addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }) });
  /* Səbət düyməsi: say dəyişəndə yırğalanır */
  const cc = $('#cc'), cb = $('[data-a="cart"]');
  if (cc && cb) {
    let last = cc.textContent;
    new MutationObserver(() => {
      if (cc.textContent === last) return;
      last = cc.textContent; cb.classList.remove('u-wig'); void cb.offsetWidth; cb.classList.add('u-wig');
    }).observe(cc, { childList: true, characterData: true, subtree: true });
  }
  /* Masaüstündə: hero şəkli 3D əyilir, kursor işıq saçır */
  const art = $('.art'), hero = $('.hero');
  if (art && !calm && matchMedia('(hover:hover)').matches) {
    art.style.transition = 'transform .25s ease-out';
    art.addEventListener('pointermove', e => {
      const r = art.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      art.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
    });
    art.addEventListener('pointerleave', () => { art.style.transform = '' });
  }
  if (hero && !calm) hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty('--mx', (e.clientX - r.left) + 'px'); hero.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });
  /* Başlıqların altından xətt çəkilir, siyahı elementləri yandan gəlir */
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    io.unobserve(en.target); en.target.classList.add('in');
  }), { threshold: .15 });
  if (!calm) {
    $$('main h2').forEach(h => { h.classList.add('u-hl'); io.observe(h) });
    $$('#pl li,.u-tl>div,.rep,.u-faq details,.accordion-item').forEach((el, i) => {
      el.classList.add('u-rv2'); el.style.transitionDelay = (i % 5) * 70 + 'ms'; io.observe(el);
    });
  }
  /* Tab gizlənəndə animasiyalar dayanır (batareya qənaəti) */
  document.addEventListener('visibilitychange', () => document.documentElement.classList.toggle('u-paused', document.hidden));
  /* İnternet kəsiləndə / qayıdanda xəbərdarlıq */
  function note(k) {
    const box = $('#u2-tc'); if (!box || !BS()) return;
    const el = document.createElement('div');
    el.className = 'toast'; el.setAttribute('role', 'status');
    el.innerHTML = `<div class="toast-body"><span>${k === 'on' ? '✓' : '⚠'} ${t(k)}</span><button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button></div>`;
    box.appendChild(el); el.addEventListener('hidden.bs.toast', () => el.remove());
    new (BS().Toast)(el, { delay: 3500 }).show();
  }
  addEventListener('online', () => note('on')); addEventListener('offline', () => note('off'));
  /* Bootstrap CDN yüklənməyibsə: modal və yan panel üçün ehtiyat açıb-bağlama */
  if (!BS()) {
    const bd = document.createElement('div');
    const shut = () => {
      $$('.modal.show,.offcanvas.show').forEach(m => { m.classList.remove('show'); m.style.display = '' });
      bd.remove(); document.body.style.overflow = '';
    };
    document.addEventListener('click', e => {
      const o = e.target.closest('[data-bs-toggle="modal"],[data-bs-toggle="offcanvas"]');
      if (o) {
        const m = $(o.dataset.bsTarget); if (!m) return;
        const isModal = m.classList.contains('modal');
        bd.className = (isModal ? 'modal-backdrop' : 'offcanvas-backdrop') + ' show';
        m.style.display = isModal ? 'block' : ''; m.classList.add('show');
        document.body.append(bd); document.body.style.overflow = 'hidden'; return;
      }
      if (e.target.closest('[data-bs-dismiss]') || e.target === bd || e.target.classList.contains('modal')) shut();
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') shut() });
  }
  render4();
})();
