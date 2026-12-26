/* Könüllü forması, qeydiyyatlar paneli, tooltip */
(() => {
  const ls = { g: k => { try { return localStorage.getItem(k) } catch (e) { return null } }, s: (k, v) => { try { localStorage.setItem(k, v) } catch (e) { } } };
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const BS = () => window.bootstrap;
  const D = `vol_b|Könüllü ol|Become a volunteer|Стать волонтёром
vol_t|Könüllü müraciəti|Volunteer application|Заявка волонтёра
vol_s|Formu doldurun, komandamız 2 iş günü ərzində sizinlə əlaqə saxlayacaq.|Fill in the form and our team will contact you within 2 working days.|Заполните форму, и мы свяжемся с вами в течение 2 рабочих дней.
f_nm|Ad, soyad|Full name|Имя и фамилия
f_em|E-poçt|Email|Email
f_ph|Telefon|Phone|Телефон
f_ar|Hansı sahədə kömək edə bilərsiniz?|Where can you help?|Чем вы можете помочь?
f_a1|Uşaqlarla iş|Working with children|Работа с детьми
f_a2|Təhsil və dərslər|Education and lessons|Образование и занятия
f_a3|Tədbirlərin təşkili|Event organising|Организация мероприятий
f_ag|Şəxsi məlumatlarımın emalına razıyam|I agree to the processing of my data|Согласен(а) на обработку данных
f_in|Zəhmət olmasa sahəni düzgün doldurun.|Please fill in this field correctly.|Пожалуйста, заполните поле корректно.
f_sd|Müraciəti göndər|Send application|Отправить заявку
f_ok|Müraciətiniz qəbul edildi. Təşəkkür edirik!|Application received. Thank you!|Заявка принята. Спасибо!
oc_t|Mənim qeydiyyatlarım|My registrations|Мои записи
oc_n|Hələ qeydiyyat yoxdur.|Nothing yet.|Пока ничего нет.
oc_v|Könüllü müraciəti göndərilib|Volunteer application sent|Заявка волонтёра отправлена
oc_c|Bağla|Close|Закрыть
ev1|Yeni il bayramı|New Year party|Новогодний праздник
ev2|Rəsm emalatxanası|Art workshop|Мастерская рисования
ev3|Futbol turniri|Football tournament|Футбольный турнир
tp_th|İşıq / qaranlıq rejim|Light / dark mode|Светлая / тёмная тема
tp_se|Axtarış|Search|Поиск
tp_ca|Səbət|Cart|Корзина
tp_up|Yuxarı|Back to top|Наверх
tp_sh|Paylaş|Share|Поделиться
tp_my|Qeydiyyatlarım|My registrations|Мои записи
ct|Kart məlumatları brauzerinizin təhlükəsiz kart menecerində saxlanıla bilər.|Card details can be saved by your browser’s secure card manager.|Данные карты можно сохранить в защищённом менеджере карт браузера.`;
  const U = { az: {}, en: {}, ru: {} }; D.split('\n').forEach(l => { const [k, a, e, r] = l.split('|'); U.az[k] = a; U.en[k] = e; U.ru[k] = r });
  let L = ls.g('lg'); if (!U[L]) L = 'az';
  const t = k => U[L][k] || k;
  const EV = [['ev1', '20.12.2026', '🎄'], ['ev2', '15.01.2027', '🎨'], ['ev3', '07.02.2027', '⚽']];
  const LN = { az: 'Azərbaycanca', en: 'English', ru: 'Русский' };

  /* Səhifə açılanda həmişə aydın rejim; düymə basılanda qaranlıq açılır */
  document.documentElement.dataset.theme = 'light'; ls.s('th', 'light');
  { const b = $('#th'); if (b) b.textContent = '🌙' }

  function bsToast(msg) {
    if (!BS()) return;
    const el = document.createElement('div');
    el.className = 'toast'; el.setAttribute('role', 'status');
    el.innerHTML = `<div class="toast-body"><span>✓ ${msg}</span><button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button></div>`;
    $('#u2-tc').appendChild(el);
    el.addEventListener('hidden.bs.toast', () => el.remove());
    new (BS().Toast)(el, { delay: 3500 }).show();
  }
  function regs() { let r = []; try { r = JSON.parse(ls.g('u_ev') || '[]') } catch (e) { } return r }
  function renderOc() {
    const items = regs().map(k => { const e = EV.find(x => x[0] === k); return e ? `<li class="list-group-item d-flex justify-content-between align-items-center gap-2"><span>${e[2]} ${t(k)}</span><small class="mut">${e[1]}</small></li>` : '' });
    if (ls.g('u_vol')) items.push(`<li class="list-group-item">🤝 ${t('oc_v')}</li>`);
    $('#u2-ol').innerHTML = items.join('') || `<li class="list-group-item mut">${t('oc_n')}</li>`;
  }
  function badge() {
    const n = regs().length + (ls.g('u_vol') ? 1 : 0), b = $('#u2-nb');
    b.textContent = n; b.hidden = !n; renderOc();
  }
  function tips() {
    [['#th', 'tp_th'], ['[data-a="search"]', 'tp_se'], ['[data-a="cart"]', 'tp_ca'], ['#u-up', 'tp_up'], ['#u-sh', 'tp_sh'], ['#u2-my', 'tp_my']].forEach(([q, k]) => {
      const e = $(q); if (!e) return;
      e.setAttribute('data-u2-tip', ''); e.setAttribute('data-bs-title', t(k));
      const i = BS() && BS().Tooltip.getInstance(e); if (i) i.dispose();
    });
    $$('.lang button').forEach(b => {
      b.setAttribute('data-u2-tip', ''); b.setAttribute('data-bs-title', LN[b.dataset.l]); b.setAttribute('aria-label', LN[b.dataset.l]);
      const i = BS() && BS().Tooltip.getInstance(b); if (i) i.dispose();
    });
  }
  function render2() {
    $$('[data-u2]').forEach(e => e.textContent = t(e.dataset.u2));
    if (!$('#u2-ct')) {
      const p = document.createElement('p'); p.id = 'u2-ct'; p.className = 'mut cart-note';
      const a = $('#sc'); if (a) a.insertAdjacentElement('afterend', p);
    }
    const c = $('#u2-ct'); if (c) c.textContent = '🔒 ' + t('ct');
    tips(); renderOc();
  }
  document.addEventListener('click', e => {
    const lb = e.target.closest('.lang button');
    if (lb) {
      L = ls.g('lg'); if (!U[L]) L = 'az';
      lb.classList.remove('u-flash'); void lb.offsetWidth; lb.classList.add('u-flash');
      setTimeout(() => lb.classList.remove('u-flash'), 750);
      render2();
    }
    if (e.target.closest('[data-u-ev]')) setTimeout(badge, 0);
  });
  $('#u-vf').addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target; f.classList.add('was-validated');
    if (!f.checkValidity()) return;
    const b = $('#u-vs'); b.disabled = true;
    b.insertAdjacentHTML('afterbegin', '<span class="spinner-border me-2" aria-hidden="true"></span>');
    setTimeout(() => {
      ls.s('u_vol', JSON.stringify({ n: $('#u-vn').value.trim(), a: $('#u-va').value, d: Date.now() }));
      b.disabled = false; const sp = b.querySelector('.spinner-border'); if (sp) sp.remove();
      $('#u-vok').hidden = false; f.reset(); f.classList.remove('was-validated');
      badge(); bsToast(t('f_ok'));
      setTimeout(() => { const m = BS() && BS().Modal.getInstance($('#u-vm')); if (m) m.hide(); $('#u-vok').hidden = true }, 1400);
    }, 900);
  });
  if (BS()) {
    new (BS().ScrollSpy)(document.body, { target: '#nv', rootMargin: '0px 0px -55%', threshold: [0, 1] });
    if (matchMedia('(hover:hover)').matches) new (BS().Tooltip)(document.body, { selector: '[data-u2-tip]', trigger: 'hover focus', delay: { show: 350, hide: 40 } });
  }
  render2(); badge();
})();
