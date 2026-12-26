/* Əlaqə bölməsi, iş saatı, açılma animasiyaları, konfeti */
(() => {
  const ls = { g: k => { try { return localStorage.getItem(k) } catch (e) { return null } }, s: (k, v) => { try { localStorage.setItem(k, v) } catch (e) { } } };
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const BS = () => window.bootstrap;
  const D = `st_t|Ümid hekayələri|Stories of hope|Истории надежды
s1|Təhlükəsiz ev: hər uşaq isti yataqda yatır.|A safe home: every child sleeps warm.|Безопасный дом: каждый ребёнок спит в тепле.
s2|Təhsil: yeni dəftər, yeni xəyal.|Education: a new notebook, a new dream.|Образование: новая тетрадь, новая мечта.
s3|Yaradıcılıq: rəngli rəsmlər, parlaq gələcək.|Creativity: bright drawings, a brighter future.|Творчество: яркие рисунки, яркое будущее.
s4|Komanda ruhu: futbol meydançasında dostluq.|Team spirit: friendship on the football pitch.|Командный дух: дружба на футбольном поле.
mq|Təhlükəsizlik,Təhsil,Sevgi,Ümid,Dostluq,Gələcək|Safety,Education,Love,Hope,Friendship,Future|Безопасность,Образование,Любовь,Надежда,Дружба,Будущее
r_t|Əlaqə və ünvan|Contact & location|Контакты и адрес
r_s|Zəng edin, yazın və ya ofisimizə gəlin: sizi gözləyirik.|Call, write or visit our office. We are waiting for you.|Позвоните, напишите или приходите в офис. Мы ждём вас.
r_ph|Telefon|Phone|Телефон
r_em|E-poçt|Email|Email
r_wa|WhatsApp ilə yaz|Message on WhatsApp|Написать в WhatsApp
r_cp|Kopyala|Copy|Копировать
r_cd|Kopyalandı|Copied|Скопировано
r_op|İndi açıqdır|Open now|Сейчас открыто
r_cl|İndi bağlıdır|Closed now|Сейчас закрыто
r_hr|İş saatları: bazar ertəsi–cümə, 09:00–18:00 (Bakı vaxtı)|Hours: Mon–Fri, 09:00–18:00 (Baku time)|Часы работы: пн–пт, 09:00–18:00 (время Баку)
tm|Bakı vaxtı|Baku time|Время в Баку
r_mp|Xəritədə aç|Open in Maps|Открыть на карте
r_dr|Yol göstər|Get directions|Построить маршрут
r_qm|Tez mesaj|Quick message|Быстрое сообщение
r_qp|Mesajınızı yazın…|Write your message…|Напишите сообщение…
r_qe|E-poçtla göndər|Send by email|Отправить по email
d1|Könüllülük sualları|Volunteering questions|Вопросы о волонтёрстве
d1t|info@umidyeri.az ünvanına yazın, mövzuya “Könüllü” əlavə edin.|Write to info@umidyeri.az with “Volunteer” in the subject.|Напишите на info@umidyeri.az, в теме укажите «Волонтёр».
d2|Tərəfdaşlıq və sponsorluq|Partnerships and sponsorship|Партнёрство и спонсорство
d2t|Təklifinizi info@umidyeri.az ünvanına göndərin, komanda cavab verəcək.|Send your proposal to info@umidyeri.az and the team will reply.|Отправьте предложение на info@umidyeri.az, команда ответит.
d3|Media və müsahibə|Media and interviews|Медиа и интервью
d3t|Jurnalist sorğuları info@umidyeri.az ünvanına qəbul olunur.|Press requests are accepted at info@umidyeri.az.|Запросы прессы принимаются на info@umidyeri.az.
sk|Əsas məzmuna keç|Skip to content|Перейти к содержимому
pp1|Slaydı dayandır|Pause slideshow|Остановить слайды
pp2|Slaydı davam etdir|Play slideshow|Продолжить слайды`;
  const U = { az: {}, en: {}, ru: {} }; D.split('\n').forEach(l => { const [k, a, e, r] = l.split('|'); U.az[k] = a; U.en[k] = e; U.ru[k] = r });
  let L = ls.g('lg'); if (!U[L]) L = 'az';
  const t = k => U[L][k] || k;
  const loc = () => L === 'az' ? 'az-AZ' : L === 'ru' ? 'ru-RU' : 'en-GB';
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* Bakı vaxtı ilə: ofis indi açıqdır? (B.e–Cümə 09:00–18:00) */
  function openNow() {
    const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Baku', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
    const g = k => p.find(x => x.type === k).value, m = (+g('hour') % 24) * 60 + +g('minute');
    return !['Sat', 'Sun'].includes(g('weekday')) && m >= 540 && m < 1080;
  }
  function renderReach() {
    const o = openNow(), b = $('#u3-bd');
    b.textContent = t(o ? 'r_op' : 'r_cl'); b.className = 'badge ' + (o ? 'u-open' : 'u-closed');
    $('#u3-clk').textContent = t('tm') + ': ' + new Intl.DateTimeFormat(loc(), { timeZone: 'Asia/Baku', hour: '2-digit', minute: '2-digit' }).format(new Date());
  }
  function msgLinks() {
    const m = encodeURIComponent($('#u3-qm').value.trim());
    $('#u3-qw').href = 'https://wa.me/994120000000' + (m ? '?text=' + m : '');
    $('#u3-qe').href = 'mailto:info@umidyeri.az?subject=' + encodeURIComponent('Ümid Yeri') + (m ? '&body=' + m : '');
  }
  function render3() {
    $$('[data-u3]').forEach(e => e.textContent = t(e.dataset.u3));
    $$('[data-u3p]').forEach(e => e.placeholder = t(e.dataset.u3p));
    const w = t('mq').split(',');
    $('#u3-mq').innerHTML = [0, 1].map(() => w.map(x => `<span>✦ ${x}</span>`).join('')).join('');
    renderReach(); msgLinks(); ppLabel();
  }
  document.addEventListener('click', e => {
    if (e.target.closest('.lang button')) { L = ls.g('lg'); if (!U[L]) L = 'az'; render3() }
    const c = e.target.closest('[data-u3-cp]');
    if (c && navigator.clipboard) {
      navigator.clipboard.writeText(c.dataset.u3Cp).then(() => {
        c.textContent = '✓ ' + t('r_cd'); setTimeout(() => { c.textContent = t('r_cp') }, 1600);
      }).catch(() => { });
    }
  });
  $('#u3-qm').addEventListener('input', msgLinks);
  $('#u3-if').addEventListener('load', () => { const s = $('#u3-sp'); if (s) s.remove() });

  /* Kartların görünəndə yumşaq açılması */
  const rv = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target; rv.unobserve(el); el.classList.add('in');
    setTimeout(() => { el.classList.remove('u-rv', 'in'); el.style.transitionDelay = '' }, 900);
  }), { threshold: .12 });
  if (!calm) $$('main .card').forEach((el, i) => { el.classList.add('u-rv'); el.style.transitionDelay = (i % 4) * 80 + 'ms'; rv.observe(el) });

  /* Uğurlu ödənişdən sonra konfeti */
  function confetti() {
    if (calm) return;
    const box = document.createElement('div'); box.className = 'u-cf';
    for (let i = 0; i < 36; i++) {
      const sp = document.createElement('span');
      sp.textContent = ['❤️', '🎉', '✨', '🧡'][i % 4];
      sp.style.cssText = `left:${Math.random() * 100}%;animation-delay:${(Math.random() * .7).toFixed(2)}s;font-size:${16 + Math.random() * 16}px`;
      box.appendChild(sp);
    }
    document.body.appendChild(box); setTimeout(() => box.remove(), 3800);
  }
  const ps = $('#ps');
  if (ps) new MutationObserver(() => { if (!ps.hidden) confetti() }).observe(ps, { attributes: true, attributeFilter: ['hidden'] });

  if (BS() && calm) { const c = $('#u3-car'); if (c) BS().Carousel.getOrCreateInstance(c).pause() }
  /* Slayd dayandır / davam et düyməsi */
  const pp = $('#u3-pp'); let paused = calm;
  function ppLabel() { pp.textContent = paused ? '▶' : '⏸'; pp.setAttribute('aria-label', t(paused ? 'pp2' : 'pp1')) }
  pp.addEventListener('click', () => {
    const c = BS() && BS().Carousel.getOrCreateInstance($('#u3-car'));
    if (!c) return;
    paused = !paused; paused ? c.pause() : c.cycle(); ppLabel();
  });
  render3(); setInterval(renderReach, 30000);
})();
