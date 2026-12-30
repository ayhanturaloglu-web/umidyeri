/* Dillər, səbət, ianə, mağaza, ödəniş, axtarış */
(() => {
  const ls = { g: k => { try { return localStorage.getItem(k) } catch (e) { return null } }, s: (k, v) => { try { localStorage.setItem(k, v) } catch (e) { } } };
  const D = `tag|Hər uşağın gələcəyə açılan qapısı|Every child’s door to the future|Дверь в будущее для каждого ребёнка
lt|Heç bir uşaq tək qalmasın|No child left alone|Ни один ребёнок не одинок
n2|Haqqımızda|About|О нас
n3|Fəaliyyətimiz|Our work|Деятельность
n4|Layihələrimiz|Projects|Проекты
n5|Nəticələrimiz|Results|Результаты
n6|Tərəfdaşlarımız|Partners|Партнёры
n7|Media|Media|Медиа
n8|Əlaqə|Contact|Контакты
h1|Küçələrin damı yoxdur, amma “Ümid Yeri” var!|Streets have no roof, but “Ümid Yeri” does!|У улиц нет крыши, но есть «Ümid Yeri»!
hs|Ümid Yeri – hər bir uşağın təhlükəsizliyi, inkişafı və xoşbəxt gələcəyi üçün.|Ümid Yeri stands for every child’s safety, growth and a happy future.|Ümid Yeri — ради безопасности, развития и счастливого будущего каждого ребёнка.
d1|İndi ianə et|Donate now|Пожертвовать
d2|Daha çox oxu|Read more|Подробнее
s0|Dəstək olunan uşaqlar|Children supported|Детей под опекой
s1|Dəstək göstərilən uşaq|Children helped|Детей получили помощь
s2|İllik fəaliyyət təcrübəsi|Years of experience|Лет опыта
s3|Tərəfdaş|Partners|Партнёров
s4|Uğurlu layihə|Successful projects|Успешных проектов
ab_t|Haqqımızda|About us|О нас
ab_p|Ümid Yeri 30 ildir sığınacaq, təhsil, psixoloji dəstək və müstəqil həyata hazırlıqla uşaqların yanındadır.|For 30 years Ümid Yeri has stood by children with shelter, education, psychological support and preparation for independent life.|Уже 30 лет Ümid Yeri рядом с детьми: кров, образование, психологическая поддержка и подготовка к самостоятельной жизни.
mis|Missiya: hər uşaq təhlükəsiz böyüsün|Mission: every child grows up safe|Миссия: каждый ребёнок растёт в безопасности
fut|Gələcək rəqəmsal layihəmiz|Our upcoming digital project|Наш будущий цифровой проект
w_t|Fəaliyyətimiz|Our work|Деятельность
w1|Sosial müdafiə|Child protection|Защита детей
w2|Reabilitasiya və psixoloji dəstək|Rehabilitation & counselling|Реабилитация и поддержка
w3|Təhsil və fərdi inkişaf|Education & growth|Образование и развитие
w4|Sosial adaptasiya|Social integration|Социальная адаптация
w5|Ailə ilə iş və reinteqrasiya|Family work|Работа с семьёй
w6|Gündüz qayğı xidməti|Day care|Дневной уход
w7|Yaradıcılıq və idman|Arts & sport|Творчество и спорт
w8|Müstəqil həyata hazırlıq|Independent living|Самостоятельная жизнь
p_t|Uşağın inkişaf yolu|A child’s path|Путь ребёнка
p_s|Sosial müdafiədən müstəqil həyata qədər hər mərhələdə yanındayıq.|We stay beside every child from first protection to independent life.|Мы рядом на каждом этапе — от защиты до самостоятельной жизни.
p1|İlkin qəbul və sosial qiymətləndirmə|Intake & assessment|Приём и оценка
p2|Təhlükəsizlik və gündəlik qayğı|Safety & daily care|Безопасность и забота
p3|Psixoloji və sosial reabilitasiya|Psychological recovery|Реабилитация
p4|Təhsil və fərdi inkişaf|Education & growth|Образование
p5|Sosial adaptasiya və inteqrasiya|Integration|Интеграция
p6|Müstəqil həyata hazırlıq|Ready for independence|Готовность к жизни
pr_t|Layihələrimiz|Our projects|Проекты
pr1|Yaşıl gələcək üçün|For a green future|Ради зелёного будущего
pr2|Uşaqlar üçün yaradıcılıq|Creativity for kids|Творчество для детей
pr3|Ümid Məzunları|Ümid Alumni|Выпускники Ümid
don_t|Onlayn ianə|Donate online|Онлайн-пожертвование
don_s|Məbləği seçin, səbətə əlavə edin və kartla təhlükəsiz ödəyin.|Pick an amount, add it to your cart and pay by card.|Выберите сумму, добавьте в корзину и оплатите картой.
once|Birdəfəlik|One-time|Разово
mon|Aylıq|Monthly|Ежемесячно
amt|Məbləğ (AZN)|Amount (AZN)|Сумма (AZN)
add|Səbətə əlavə et|Add to cart|В корзину
shop_t|Onlayn mağaza|Online shop|Онлайн-магазин
shop_s|Uşaqların əl işləri və xeyriyyə məhsulları – hər alış bir uşağa dəstəkdir.|Handmade goods and charity items – every purchase supports a child.|Поделки детей и благотворительные товары — каждая покупка помогает.
g1|Əl işi bilərzik|Handmade bracelet|Браслет ручной работы
g2|Rəsm dəftəri|Sketchbook|Альбом для рисования
g3|Ümid ayıcığı|Ümid teddy|Мишка Ümid
g4|Suvenir maqnit|Souvenir magnet|Сувенирный магнит
g5|Xeyriyyə çantası|Charity tote|Сумка
g6|“Mən Ümid Yeri Dostuyam” kartı|“Friend of Ümid Yeri” card|Карта «Друг Ümid Yeri»
cart|Səbət|Cart|Корзина
empty|Səbətiniz boşdur|Your cart is empty|Корзина пуста
tot|Cəmi|Total|Итого
pay|Ödənişə davam edin|Continue to payment|Перейти к оплате
pm|Kartla ödəniş|Card payment|Оплата картой
cn|Kart nömrəsi|Card number|Номер карты
ch|Kart sahibinin adı|Cardholder name|Имя владельца
ex|Bitmə tarixi|Expiry date|Срок действия
bad|Yoxlayın|Check|Проверьте
tc|Nümunə kartlar (test):|Sample cards (test):|Тестовые карты:
go|Ödə|Pay|Оплатить
demo|Demo rejim: real ödəniş aparılmır.|Demo mode: no real payment is made.|Демо: реальная оплата не проводится.
ok|Təşəkkür edirik! Ödəniş qəbul edildi.|Thank you! Payment received.|Спасибо! Платёж принят.
ord|Sifariş №|Order no.|Заказ №
rep_t|Aylıq hesabatlar|Monthly reports|Ежемесячные отчёты
rep_s|Şəffaflıq üçün hər ay ianə və xərclərin hesabatı dərc olunur.|For transparency, income and spending are reported every month.|Для прозрачности ежемесячно публикуется отчёт о доходах и расходах.
inc|Daxilolma|Income|Доход
exp|Xərc|Spending|Расход
pa_t|Tərəfdaşlarımız|Our partners|Наши партнёры
me_t|Son xəbərlər|Latest news|Последние новости
m1|Uşaqlar üçün yaradıcılıq müsabiqəsi keçirildi|A creativity contest for children took place|Прошёл конкурс творчества для детей
m2|Yeni təhsil mərkəzi açıldı|A new education centre opened|Открыт новый учебный центр
m3|Ümid Yeri haqqında müsahibə|An interview about Ümid Yeri|Интервью об Ümid Yeri
ru_t|Sərbəst rubrikalar|Open columns|Свободные рубрики
r1|Ana sözü|Mother’s word|Слово матери
r2|Sosial işçi köşəsi|Social worker|Соцработник
r3|Psixoloq köşəsi|Psychologist|Психолог
r4|Pedaqoq köşəsi|Teacher|Педагог
r5|Uşaqların səsi|Children’s voice|Голос детей
r6|Həyat hekayələri|Life stories|Истории жизни
r7|Cəmiyyətə açıq söz|Open letter|Открытое слово
f_t|Bizimlə birlikdə olun|Get involved|Присоединяйтесь
ft1|Könüllü ol|Volunteer|Волонтёр
ft2|Tərəfdaş ol|Partner|Партнёр
ft3|Bizimlə əlaqə|Contact us|Связаться
nm|Ad, soyad|Full name|Имя и фамилия
em|E-poçt|Email|Email
ms|Mesajınız|Your message|Ваше сообщение
sd|Göndər|Send|Отправить
added|Səbətə əlavə olundu|Added to cart|Добавлено в корзину
sent|Müraciətiniz qəbul edildi.|Your request was received.|Заявка принята.
ad|Bakı, Azərbaycan|Baku, Azerbaijan|Баку, Азербайджан
sub|Yeniliklərdən xəbərdar olun|Stay up to date|Будьте в курсе
q|Axtarış…|Search…|Поиск…
fn|Hər uşağın gələcəyə açılan qapısı.|Every child’s door to the future.|Дверь в будущее для каждого ребёнка.`;
  const T = { az: {}, en: {}, ru: {} }; D.split('\n').forEach(l => { const [k, a, e, r] = l.split('|'); T.az[k] = a; T.en[k] = e; T.ru[k] = r });
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const ic = n => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const AZM = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avqust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr']; /* Chrome az-AZ ay adlarını tanımır */
  let lg = ls.g('lg'); if (!T[lg]) lg = 'az'; let cart = [], amt = 25, mon = false, ft = 'ft1'; try { cart = JSON.parse(ls.g('cart') || '[]') } catch (e) { }
  const t = k => T[lg][k] || k, fm = n => n.toFixed(2) + ' ₼';
  const A = ['shield-check', 'chat-circle-dots', 'books', 'handshake', 'users-three', 'sun-horizon', 'paint-brush', 'key'], P = [['g1', 'hand-heart', 15], ['g2', 'notebook', 9], ['g3', 'paw-print', 24], ['g4', 'magnet-straight', 5], ['g5', 'handbag', 18], ['g6', 'identification-card', 20]], PR = [['pr1', 72], ['pr2', 55], ['pr3', 38]], NW = [['m1', '12.11.2026', 'palette'], ['m2', '03.10.2026', 'chalkboard-teacher'], ['m3', '21.09.2026', 'microphone']];
  const toast = m => { const e = $('#ts'); e.textContent = m; e.classList.add('on'); clearTimeout(toast.i); toast.i = setTimeout(() => e.classList.remove('on'), 2800) };
  const total = () => cart.reduce((s, i) => s + i.q * i.p, 0);
  function rc() {
    const n = cart.reduce((s, i) => s + i.q, 0); $('#cc').textContent = n; $('#cc').hidden = !n;
    $('#ci').innerHTML = cart.length ? cart.map((i, x) => `<div class="ci"><span>${i.k === 'd' ? ic('heart') + ' ' + t('don_t') + ' · ' + t(i.m) : ic(P.find(p => p[0] === i.id)[1]) + ' ' + t(i.id)}</span><span class="q"><button data-a="dec" data-x="${x}" aria-label="−">−</button>${i.q}<button data-a="inc" data-x="${x}" aria-label="+">+</button></span><b>${fm(i.p * i.q)}</b></div>`).join('') : `<p class="mut">${t('empty')}</p>`;
    $('#ct').textContent = fm(total()); $('#cp').disabled = !cart.length; ls.s('cart', JSON.stringify(cart));
  }
  function render() {
    document.documentElement.lang = lg;
    $$('[data-i]').forEach(e => e.textContent = t(e.dataset.i));
    $$('[data-p]').forEach(e => e.placeholder = t(e.dataset.p));
    $$('.lang button').forEach(b => b.classList.toggle('on', b.dataset.l === lg));
    $('#wg').innerHTML = A.map((e, i) => `<div class="card"><b class="e">${ic(e)}</b><h3>${t('w' + (i + 1))}</h3></div>`).join('');
    $('#pl').innerHTML = [1, 2, 3, 4, 5, 6].map(i => `<li><span>${i}</span>${t('p' + i)}</li>`).join('');
    $('#prg').innerHTML = PR.map(([k, v]) => `<div class="card"><h3>${t(k)}</h3><div class="pb"><i data-w="${v}"></i></div><small class="mut">${v}%</small></div>`).join('');
    $$('#prg [data-w]').forEach(e => e.style.width = e.dataset.w + '%');
    $('#am').innerHTML = [10, 25, 50, 100, 250].map(v => `<button data-a="am" data-v="${v}" class="${v === amt ? 'on' : ''}">${v} ₼</button>`).join('');
    $$('#fq button').forEach(b => b.classList.toggle('on', (b.dataset.v === 'mon') === mon));
    $('#sg').innerHTML = P.map(([k, e, p]) => `<div class="card shop"><b class="e">${ic(e)}</b><h3>${t(k)}</h3><p class="num price-md">${fm(p)}</p><button class="btn" data-a="buy" data-id="${k}">${t('add')}</button></div>`).join('');
    $('#rp').innerHTML = [0, 1, 2, 3, 4, 5].map(i => { const d = new Date(2026, 10 - i, 1), a = 14000 + (i * 7919) % 5000, b = a - 1200 - (i * 313) % 900; return `<div class="rep"><b>${lg === 'az' ? AZM[d.getMonth()] + ' ' + d.getFullYear() : d.toLocaleDateString(lg, { month: 'long', year: 'numeric' })}</b><small>${t('inc')}: ${fm(a)} · ${t('exp')}: ${fm(b)}</small><button class="btn o" data-a="rep">PDF</button></div>` }).join('');
    $('#nw').innerHTML = NW.map(([k, d, e]) => `<div class="card"><b class="e">${ic(e)}</b><small class="mut">${d}</small><h3>${t(k)}</h3></div>`).join('');
    $('#rb').innerHTML = [1, 2, 3, 4, 5, 6, 7].map(i => `<button class="btn o">${t('r' + i)}</button>`).join('');
    $$('#ft button').forEach(b => b.classList.toggle('on', b.dataset.v === ft));
    $('#gb').textContent = t('go') + ' ' + fm(total()); rc();
  }
  const dg = s => s.replace(/\D/g, ''), brand = n => /^4/.test(n) ? 'VISA' : /^(5[1-5]|2[2-7])/.test(n) ? 'MASTERCARD' : /^3[47]/.test(n) ? 'AMEX' : 'CARD';
  const lu = n => { let s = 0; for (let i = n.length - 1, d = 0; i >= 0; i--, d++) { let x = +n[i]; if (d % 2) { x *= 2; if (x > 9) x -= 9 } s += x } return n.length >= 13 && s % 10 === 0 };
  function fN(v) { let n = dg(v), am = /^3[47]/.test(n); n = n.slice(0, am ? 15 : 16); return am ? [n.slice(0, 4), n.slice(4, 10), n.slice(10)].filter(Boolean).join(' ') : n.replace(/(.{4})/g, '$1 ').trim() }
  const fE = v => { let n = dg(v).slice(0, 4); return n.length > 2 ? n.slice(0, 2) + '/' + n.slice(2) : n };
  function live() { $('#cb').textContent = brand(dg($('#num').value)); $('#cv').textContent = $('#num').value || '•••• •••• •••• ••••'; $('#cn2').textContent = ($('#hn').value || 'NAME').toUpperCase(); $('#ce').textContent = $('#exp').value || 'MM/YY' }
  $('#num').oninput = e => { e.target.value = fN(e.target.value); live() }; $('#exp').oninput = e => { e.target.value = fE(e.target.value); live() }; $('#hn').oninput = live; $('#cvc').oninput = e => e.target.value = dg(e.target.value);
  const SC = [['Visa', '4242 4242 4242 4242', '123'], ['Mastercard', '5555 5555 5555 4444', '123'], ['Amex', '3782 822463 10005', '1234']];
  $('#sc').innerHTML = SC.map((c, i) => `<button type="button" data-a="sc" data-x="${i}">${c[0]} ${c[1]}</button>`).join('');
  $('#cf').onsubmit = e => {
    e.preventDefault();
    const n = dg($('#num').value), [m, y] = $('#exp').value.split('/').map(Number), d = new Date(), c = dg($('#cvc').value), ok = m >= 1 && m <= 12 && y && (2000 + y > d.getFullYear() || (2000 + y === d.getFullYear() && m >= d.getMonth() + 1));
    const er = !lu(n) ? ['num', 'cn'] : !$('#hn').value.trim() ? ['hn', 'ch'] : !ok ? ['exp', 'ex'] : c.length < 3 ? ['cvc', 'CVV'] : null;
    if (er) { toast(t('bad') + ': ' + t(er[1])); $('#' + er[0]).focus(); return }
    const b = $('#gb'); b.disabled = true; b.textContent = '…';
    setTimeout(() => { $('#pf').hidden = true; $('#ps').hidden = false; $('#on').textContent = t('ord') + ' UY-' + Date.now().toString(36).toUpperCase() + ' · ' + fm(total()); cart = []; render(); b.disabled = false }, 1600)
  };
  const shut = () => { $$('.md').forEach(m => m.classList.remove('open')); $('#dr').classList.remove('open') };
  const add = it => { const f = cart.find(c => c.id === it.id); f ? f.q++ : cart.push({ ...it, q: 1 }); render(); toast(t('added')) };
  const setTheme = m => { document.documentElement.dataset.theme = m; $('#th').innerHTML = ic(m === 'dark' ? 'sun' : 'moon'); ls.s('th', m) };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-a]'); if (!b) { if (e.target.classList.contains('md')) shut(); return }
    const a = b.dataset.a, x = +b.dataset.x, v = b.dataset.v;
    if (a === 'lang') { lg = b.dataset.l; ls.s('lg', lg); render() }
    else if (a === 'theme') setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
    else if (a === 'menu') $('#nv').classList.toggle('open');
    else if (a === 'cart') $('#dr').classList.add('open');
    else if (a === 'close') shut();
    else if (a === 'am') { amt = +v; $('#ca').value = v; render() }
    else if (a === 'fq') { mon = v === 'mon'; render() }
    else if (a === 'don') { const n = Math.max(1, Math.round(+$('#ca').value || 0)); add({ id: 'd' + n + (mon ? 'm' : 'o'), k: 'd', p: n, m: mon ? 'mon' : 'once' }); $('#dr').classList.add('open') }
    else if (a === 'buy') { const p = P.find(p => p[0] === b.dataset.id); add({ id: p[0], k: 'p', p: p[2] }) }
    else if (a === 'inc') { cart[x].q++; render() }
    else if (a === 'dec') { if (--cart[x].q < 1) cart.splice(x, 1); render() }
    else if (a === 'pay') { $('#dr').classList.remove('open'); $('#cf').reset(); live(); $('#pf').hidden = false; $('#ps').hidden = true; $('#pm').classList.add('open'); render() }
    else if (a === 'sc') { const c = SC[x]; $('#num').value = c[1]; $('#hn').value = 'TEST USER'; $('#exp').value = '12/29'; $('#cvc').value = c[2]; live() }
    else if (a === 'ft') { ft = v; render() }
    else if (a === 'rep') toast('PDF…');
    else if (a === 'search') { $('#sm').classList.add('open'); $('#sq').value = ''; $('#sr').innerHTML = ''; $('#sq').focus() }
    else if (a === 'go') { shut(); document.getElementById(b.dataset.id).scrollIntoView() }
  });
  $('#sq').oninput = e => { const q = e.target.value.toLowerCase().trim(); $('#sr').innerHTML = q ? $$('h2,h3').filter(h => h.textContent.toLowerCase().includes(q)).slice(0, 8).map((h, i) => { h.id = h.id || 'h' + i; return `<button data-a="go" data-id="${h.id}">${h.textContent}</button>` }).join('') : '' };
  $('#ca').oninput = e => { amt = +e.target.value; $$('#am button').forEach(b => b.classList.toggle('on', +b.dataset.v === amt)) };
  $('#fm').onsubmit = e => { e.preventDefault(); toast(t('sent')); e.target.reset() }; $('#nl').onsubmit = $('#fm').onsubmit;
  $('#nv').onclick = e => { if (e.target.tagName === 'A') $('#nv').classList.remove('open') };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') shut() });
  addEventListener('scroll', () => { const h = document.documentElement; $('#bar').style.setProperty('--p', (scrollY / (h.scrollHeight - innerHeight) * 100 || 0) + '%') }, { passive: true });
  const io = new IntersectionObserver((es, o) => es.forEach(en => { if (!en.isIntersecting) return; o.unobserve(en.target); const el = en.target, n = +el.dataset.n; let i = 0; const s = () => { i += n / 50; el.textContent = Math.min(n, Math.round(i)) + '+'; if (i < n) requestAnimationFrame(s) }; s() }), { threshold: .6 });
  $$('.num').forEach(n => io.observe(n));
  setTheme(ls.g('th') === 'light' ? 'light' : 'dark'); render();
})();
