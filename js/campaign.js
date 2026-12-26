/* Kampaniya, kalkulyator, tədbirlər, FAQ, paylaşma */
(() => {
  const ls = { g: k => { try { return localStorage.getItem(k) } catch (e) { return null } }, s: (k, v) => { try { localStorage.setItem(k, v) } catch (e) { } } };
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const ic = n => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const AZM = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avqust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr']; /* Chrome az-AZ ay adlarını tanımır */
  const D = `tr1|Rəsmi qeydiyyatdan keçmiş QHT|Officially registered NGO|Официально зарегистрированная НКО
tr2|30 illik təcrübə|30 years of experience|30 лет опыта
tr3|Şəffaf aylıq hesabatlar|Transparent monthly reports|Прозрачные отчёты
tr4|Təhlükəsiz ödəniş|Secure payment|Безопасная оплата
g_t|Dekabr kampaniyası: qışda hər uşağa isti ev|December drive: a warm home for every child|Декабрьская кампания: тёплый дом каждому ребёнку
g_r|toplanıb|raised|собрано
g_o|hədəf|goal|цель
g_d|gün qalıb|days left|дней осталось
g_p|ianəçi|donors|доноров
g_l|Canlı ianələr (demo)|Live donations (demo)|Живые пожертвования (демо)
g_n|indi|just now|только что
c_t|İanənizin təsiri|See your impact|Ваш вклад в цифрах
c_s|Məbləği seçin və nəyə çevrildiyini görün.|Pick an amount and see what it becomes.|Выберите сумму и узнайте, во что она превратится.
c_m|isti yemək|hot meals|горячих обедов
c_k|məktəb dəsti|school kits|школьных наборов
c_h|psixoloq seansı|therapy sessions|сеансов психолога
c_y|Aylıq verilsə, il ərzində|Given monthly, over a year|При ежемесячном взносе за год
c_b|Bu məbləği ianə et|Donate this amount|Пожертвовать эту сумму
b_t|Hədiyyə dəstləri|Gift sets|Подарочные наборы
b_s|Hazır dəstlər: bir kliklə səbətə əlavə olunur.|Ready-made sets, added to your cart in one click.|Готовые наборы: в корзину одним кликом.
b1|Məktəbli dəsti|Student set|Набор школьника
b2|Sevgi dəsti|Love set|Набор «Любовь»
b3|Dost dəsti|Friend set|Набор «Друг»
b_a|Dəsti əlavə et|Add set|Добавить набор
g1|Əl işi bilərzik|Handmade bracelet|Браслет ручной работы
g2|Rəsm dəftəri|Sketchbook|Альбом для рисования
g3|Ümid ayıcığı|Ümid teddy|Мишка Ümid
g4|Suvenir maqnit|Souvenir magnet|Сувенирный магнит
g5|Xeyriyyə çantası|Charity tote|Сумка
g6|“Mən Ümid Yeri Dostuyam” kartı|“Friend of Ümid Yeri” card|Карта «Друг Ümid Yeri»
h_t|30 illik yol|30 years of care|30 лет заботы
y1|İlk sığınacaq açıldı və ilk 20 uşaq ailə qayğısı tapdı.|The first shelter opened and 20 children found care.|Открыт первый приют, 20 детей обрели заботу.
y2|Təhsil və psixoloji dəstək proqramları başladı.|Education and counselling programmes began.|Запущены программы образования и поддержки.
y3|Gündüz qayğı və yaradıcılıq mərkəzləri fəaliyyətə başladı.|Day-care and creativity centres opened.|Открыты центры дневного ухода и творчества.
y4|Müstəqil həyata hazırlıq proqramı və Ümid Məzunları yarandı.|The independent-living programme and Ümid Alumni were born.|Появились программа самостоятельной жизни и «Выпускники Ümid».
y5|3000-dən çox uşağa dəstək və yeni rəqəmsal layihə.|Over 3000 children supported and a new digital project.|Более 3000 детей и новый цифровой проект.
e_t|Tədbirlər və könüllülük|Events & volunteering|События и волонтёрство
e_s|Yerinizi ayırın: qeydiyyat bir kliklə.|Reserve your spot in one click.|Забронируйте место одним кликом.
ev1|Yeni il bayramı: uşaqlarla bir gün|New Year party with the children|Новогодний праздник с детьми
ev2|Rəsm və yaradıcılıq emalatxanası|Art and creativity workshop|Мастерская рисования и творчества
ev3|Xeyriyyə futbol turniri|Charity football tournament|Благотворительный турнир по футболу
e_r|Qeydiyyatdan keç|Register|Записаться
e_ok|Qeydiyyatdasınız|You are registered|Вы записаны
e_l|yer qalıb|seats left|мест осталось
e_c|Qeydiyyat ləğv edildi|Registration cancelled|Запись отменена
e_d|Qeydiyyat qəbul edildi|Registration confirmed|Запись подтверждена
v_t|Onlar nə deyir|What people say|Что говорят о нас
v1|Burada oğlum ilk dəfə təhlükəsiz hiss etdi. Bu komandaya minnətdaram.|Here my son felt safe for the first time. I am grateful to this team.|Здесь мой сын впервые почувствовал себя в безопасности. Благодарна команде.
v1a|Ana, nümunə rəy|Mother, sample review|Мама, пример отзыва
v2|Hər ay hesabatı görürəm, pulumun hara getdiyini bilirəm. Etibar budur.|I see the report every month and know where my money goes. That is trust.|Каждый месяц вижу отчёт и знаю, куда идут деньги. Это доверие.
v2a|Daimi ianəçi, nümunə rəy|Monthly donor, sample review|Постоянный донор, пример отзыва
v3|Könüllü kimi gəldim, indi hər həftə uşaqlarla rəsm çəkirik.|I came as a volunteer and now we paint with the kids every week.|Пришёл волонтёром, теперь каждую неделю рисуем с детьми.
v3a|Könüllü, nümunə rəy|Volunteer, sample review|Волонтёр, пример отзыва
q_t|Tez-tez verilən suallar|FAQ|Частые вопросы
q1|İanəm necə istifadə olunur?|How is my donation used?|Как используется моё пожертвование?
a1|İanələr yemək, təhsil, psixoloji dəstək və təhlükəsiz yaşayış üçün xərclənir. Hər ay hesabat dərc olunur.|Donations fund food, education, counselling and safe housing. A report is published monthly.|Средства идут на питание, образование, поддержку и безопасное жильё. Отчёт публикуется ежемесячно.
q2|Aylıq ianəni necə dayandırım?|How do I stop a monthly donation?|Как отменить ежемесячное пожертвование?
a2|info@umidyeri.az ünvanına yazın, ianə növbəti ödənişdən əvvəl dayandırılacaq.|Email info@umidyeri.az and it will be stopped before the next payment.|Напишите на info@umidyeri.az, и платёж будет остановлен до следующего списания.
q3|Könüllü necə ola bilərəm?|How can I volunteer?|Как стать волонтёром?
a3|Əlaqə bölməsində “Könüllü ol” seçin, formu doldurun, komandamız sizinlə əlaqə saxlayacaq.|Choose “Volunteer” in the contact section and our team will get back to you.|В разделе «Контакты» выберите «Волонтёр», и мы свяжемся с вами.
q4|Mağazadakı gəlir hara gedir?|Where do shop proceeds go?|Куда идёт выручка магазина?
a4|Bütün gəlir birbaşa uşaqların təhsil və inkişaf proqramlarına yönəldilir.|All proceeds go directly to children’s education and development programmes.|Вся выручка направляется на программы образования и развития детей.
q5|Ödəniş təhlükəsizdir?|Is payment secure?|Платёж безопасен?
a5|Saytda kart yoxlaması aparılır, lakin hazırkı rejim demodur. Real ödəniş üçün sertifikatlı ödəniş şlüzü qoşulmalıdır.|Cards are validated on the site, but the current mode is a demo. A certified payment gateway must be connected for real payments.|Карты проверяются на сайте, но сейчас демо-режим. Для реальных платежей нужен сертифицированный платёжный шлюз.
ck|Saytı yaxşılaşdırmaq üçün brauzer yaddaşından istifadə edirik.|We use browser storage to improve the site.|Мы используем память браузера, чтобы улучшить сайт.
ck1|Qəbul et|Accept|Принять
ck2|Rədd et|Decline|Отклонить
sh_ok|Link kopyalandı|Link copied|Ссылка скопирована
nm|Aygün,Rəşad,Nigar,Elvin,Səbinə,Kamran,Leyla,Tural,Aysel,Orxan|Aygun,Rashad,Nigar,Elvin,Sabina,Kamran,Leyla,Tural,Aysel,Orkhan|Айгюн,Рашад,Нигяр,Эльвин,Сабина,Камран,Лейла,Тураль,Айсель,Орхан`;
  const U = { az: {}, en: {}, ru: {} }; D.split('\n').forEach(l => { const [k, a, e, r] = l.split('|'); U.az[k] = a; U.en[k] = e; U.ru[k] = r });
  let L = ls.g('lg'); if (!U[L]) L = 'az';
  const t = k => U[L][k] || k, fm = n => n.toFixed(2) + ' ₼';
  const loc = () => L === 'az' ? 'az-AZ' : L === 'ru' ? 'ru-RU' : 'en-US', num = n => Math.round(n).toLocaleString(loc());
  const toast = m => { const e = $('#ts'); if (!e) return; e.textContent = m; e.classList.add('on'); clearTimeout(toast.i); toast.i = setTimeout(() => e.classList.remove('on'), 2800) };
  const price = { g1: 15, g2: 9, g3: 24, g4: 5, g5: 18, g6: 20 };
  const BUN = [['b1', 'books', ['g2', 'g1']], ['b2', 'heart', ['g3', 'g6']], ['b3', 'gift', ['g5', 'g4', 'g1']]];
  const EV = [['ev1', '2026-12-20', 'tree-evergreen', 40, 28], ['ev2', '2027-01-15', 'paint-brush', 25, 11], ['ev3', '2027-02-07', 'soccer-ball', 60, 35]];
  const YR = [1996, 2004, 2012, 2019, 2026];
  const VO = ['v1', 'v2', 'v3'];
  const FQ = [1, 2, 3, 4, 5];
  let goal = { raised: 38420, target: 50000, donors: 1264, end: new Date(2026, 11, 31, 23, 59, 59) };
  let reg = []; try { reg = JSON.parse(ls.g('u_ev') || '[]') } catch (e) { }
  let vi = 0, vt = null, feed = [], seen = false;
  function renderGoal() {
    const pc = Math.min(100, goal.raised / goal.target * 100), days = Math.max(0, Math.ceil((goal.end - new Date()) / 864e5));
    $('#u-gb').style.width = seen ? pc + '%' : '0'; $('.u-bar').setAttribute('aria-valuenow', Math.round(pc));
    $('#u-gs').innerHTML = `<div><b>${num(goal.raised)} ₼</b><small>${t('g_r')}</small></div><div><b>${num(goal.target)} ₼</b><small>${t('g_o')}</small></div><div><b>${days}</b><small>${t('g_d')}</small></div><div><b>${num(goal.donors)}</b><small>${t('g_p')}</small></div>`;
  }
  function renderFeed() {
    $('#u-fd').innerHTML = feed.map(f => `<li><span>${f.n}</span><span><b>${f.a} ₼</b> <small>${f.s < 8 ? t('g_n') : Math.round(f.s / 60) + ' min'}</small></span></li>`).join('');
  }
  function pushDonor(first) {
    const names = t('nm').split(','), amts = [5, 10, 15, 20, 25, 50, 100];
    const a = amts[Math.floor(Math.random() * amts.length)];
    feed.unshift({ n: names[Math.floor(Math.random() * names.length)], a, s: first ? (feed.length + 1) * 180 : 0 }); feed = feed.slice(0, 4);
    goal.raised += a; goal.donors++; renderFeed(); renderGoal();
  }
  function renderCalc() {
    const a = +$('#u-rg').value;
    $('#u-rv').textContent = num(a) + ' ₼';
    $('#u-co').innerHTML = [[Math.floor(a / 2), 'c_m', 'bowl-food'], [Math.floor(a / 12), 'c_k', 'backpack'], [Math.floor(a / 30), 'c_h', 'chat-circle-dots']].map(([n, k, e]) => `<div><b>${ic(e)} ${num(n)}</b>${t(k)}</div>`).join('');
    $('#u-cy').textContent = `${t('c_y')}: ${num(a * 12)} ₼ = ${num(a * 12 / 2)} ${t('c_m')}`;
  }
  function renderBundles() {
    $('#u-bg').innerHTML = BUN.map(([k, e, ids], i) => `<div class="card u-bun"><b class="e">${ic(e)}</b><h3>${t(k)}</h3><ul>${ids.map(id => `<li>• ${t(id)}</li>`).join('')}</ul><p class="num text-24">${fm(ids.reduce((s, id) => s + price[id], 0))}</p><button class="btn" data-u-bun="${i}">${t('b_a')}</button></div>`).join('');
  }
  function renderEvents() {
    $('#u-eg').innerHTML = EV.map(([k, d, e, cap, tk], i) => {
      const on = reg.includes(k), left = cap - tk - (on ? 1 : 0), dd = new Date(d + 'T12:00:00'), dt = L === 'az' ? `${dd.getDate()} ${AZM[dd.getMonth()]} ${dd.getFullYear()}` : dd.toLocaleDateString(loc(), { day: 'numeric', month: 'long', year: 'numeric' });
      return `<div class="card u-ev"><b class="e">${ic(e)}</b><small class="mut">${dt}</small><h3>${t(k)}</h3><p class="mut">${left} ${t('e_l')}</p><button class="btn ${on ? 'o u-done' : ''}" data-u-ev="${k}" ${left <= 0 && !on ? 'disabled' : ''}>${on ? t('e_ok') : t('e_r')}</button></div>`
    }).join('');
  }
  function renderVoice() {
    const k = VO[vi];
    $('#u-tm').innerHTML = `<blockquote>“${t(k)}”</blockquote><cite>${t(k + 'a')}</cite><div class="u-dots"><button class="ic" data-u-vp aria-label="Previous">${ic('caret-left')}</button>${VO.map((_, i) => `<button data-u-vd="${i}" class="${i === vi ? 'on' : ''}" aria-label="${i + 1}"></button>`).join('')}<button class="ic" data-u-vn aria-label="Next">${ic('caret-right')}</button></div>`;
  }
  function startVoice() { clearInterval(vt); vt = setInterval(() => { vi = (vi + 1) % VO.length; renderVoice() }, 7000) }
  function renderFaq() {
    $('#u-fq').innerHTML = FQ.map(i => `<details><summary>${t('q' + i)}</summary><p>${t('a' + i)}</p></details>`).join('');
  }
  function render() {
    $$('[data-u]').forEach(e => e.textContent = t(e.dataset.u));
    $('#u-tr').innerHTML = [['shield-check', 'tr1'], ['medal', 'tr2'], ['chart-bar', 'tr3'], ['lock-simple', 'tr4']].map(([e, k]) => `<span>${ic(e)} ${t(k)}</span>`).join('');
    $('#u-tl').innerHTML = YR.map((y, i) => `<div><b>${y}</b><p class="mut">${t('y' + (i + 1))}</p></div>`).join('');
    renderGoal(); renderFeed(); renderCalc(); renderBundles(); renderEvents(); renderVoice(); renderFaq();
  }
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-a="lang"]');
    if (c) { L = ls.g('lg'); if (!U[L]) L = 'az'; render(); return }
    const b = e.target.closest('[data-u-bun]');
    if (b) { BUN[+b.dataset.uBun][2].forEach(id => { const x = $(`[data-a="buy"][data-id="${id}"]`); if (x) x.click() }); return }
    const v = e.target.closest('[data-u-ev]');
    if (v) { const k = v.dataset.uEv, i = reg.indexOf(k); i < 0 ? reg.push(k) : reg.splice(i, 1); ls.s('u_ev', JSON.stringify(reg)); toast(t(i < 0 ? 'e_d' : 'e_c')); renderEvents(); return }
    const d = e.target.closest('[data-u-vd]');
    if (d) { vi = +d.dataset.uVd; renderVoice(); startVoice(); return }
    if (e.target.closest('[data-u-vp]')) { vi = (vi + VO.length - 1) % VO.length; renderVoice(); startVoice(); return }
    if (e.target.closest('[data-u-vn]')) { vi = (vi + 1) % VO.length; renderVoice(); startVoice() }
  });
  $('#u-rg').oninput = renderCalc;
  $('#u-cb').onclick = () => {
    const ca = $('#ca'), a = $('#u-rg').value;
    ca.value = a; ca.dispatchEvent(new Event('input', { bubbles: true }));
    const x = $('[data-a="don"]'); if (x) x.click();
  };
  $('#u-fq').addEventListener('toggle', e => {
    if (e.target.open) $$('#u-fq details').forEach(o => { if (o !== e.target) o.open = false });
  }, true);
  $('#u-up').onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
  $('#u-sh').onclick = async () => {
    const data = { title: document.title, url: location.href };
    try { if (navigator.share) { await navigator.share(data); return } } catch (err) { if (err && err.name === 'AbortError') return }
    try { await navigator.clipboard.writeText(location.href); toast(t('sh_ok')) } catch (err) { toast(location.href) }
  };
  addEventListener('scroll', () => $('#u-up').classList.toggle('on', scrollY > 600), { passive: true });
  const ck = $('#u-ck'), closeCk = v => { ls.s('u_ck', v); ck.hidden = true; document.body.classList.remove('u-ckon') };
  if (!ls.g('u_ck')) { ck.hidden = false; document.body.classList.add('u-ckon') }
  $('#u-cky').onclick = () => closeCk('yes'); $('#u-ckn').onclick = () => closeCk('no');
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { seen = true; renderGoal(); io.disconnect() } }), { threshold: .3 });
  io.observe($('#u-impact'));
  render(); pushDonor(true); pushDonor(true); pushDonor(true); startVoice();
  setInterval(() => { if (!document.hidden) pushDonor(false) }, 6000);
})();
