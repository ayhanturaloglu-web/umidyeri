/* Qeydiyyat, giriş, admin paneli */
(() => {
  'use strict';
  /* Bu e-poçtlarla qeydiyyatdan keçən hesab ADMİN olur (öz e-poçtunuzu yazın) */
  const ADMIN_EMAILS = ['info@umidyeri.az'];

  const $ = s => document.querySelector(s);
  const ic = n => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const KU = 'ua_users', KS = 'ua_session';
  const ls = {
    g: k => { try { return localStorage.getItem(k) } catch (e) { return null } },
    s: (k, v) => { try { localStorage.setItem(k, v) } catch (e) { } },
    d: k => { try { localStorage.removeItem(k) } catch (e) { } }
  };
  const D = `acc|Hesab|Account|Аккаунт
li|Daxil ol|Log in|Войти
su|Qeydiyyat|Sign up|Регистрация
nm|Ad, soyad|Full name|Имя и фамилия
em|E-poçt|Email|Email
pw|Parol (min. 8 simvol)|Password (min. 8 characters)|Пароль (мин. 8 символов)
pw2|Parolu təkrarla|Repeat password|Повторите пароль
sh|Göstər / gizlət|Show / hide|Показать / скрыть
cr|Hesab yarat|Create account|Создать аккаунт
out|Çıxış|Log out|Выйти
adm|Admin paneli|Admin panel|Панель администратора
admin|Admin|Admin|Админ
user|İstifadəçi|User|Пользователь
joined|Qoşulub|Joined|Дата регистрации
st_u|hesab|accounts|аккаунтов
st_e|tədbir qeydiyyatı|event sign-ups|записей на события
st_v|könüllü müraciəti|volunteer applications|заявок волонтёров
rl|Rol|Role|Роль
dt|Tarix|Date|Дата
del|Sil|Delete|Удалить
sure|Əminsiniz?|Sure?|Точно?
csv|CSV yüklə|Download CSV|Скачать CSV
back|Geri|Back|Назад
e_fill|Zəhmət olmasa sahələri düzgün doldurun.|Please fill in the fields correctly.|Пожалуйста, заполните поля корректно.
e_pw|Parol ən azı 8 simvol olmalıdır.|Password must be at least 8 characters.|Пароль — не менее 8 символов.
e_m|Parollar eyni deyil.|Passwords do not match.|Пароли не совпадают.
e_ex|Bu e-poçt artıq qeydiyyatdadır.|This email is already registered.|Этот email уже зарегистрирован.
e_bad|E-poçt və ya parol səhvdir.|Wrong email or password.|Неверный email или пароль.
e_sec|Bu funksiya HTTPS (təhlükəsiz ünvan) tələb edir.|This feature needs HTTPS (a secure address).|Для этой функции нужен HTTPS.
ok_in|Xoş gəldiniz, {n}!|Welcome, {n}!|Добро пожаловать, {n}!
ok_out|Hesabdan çıxıldı|Logged out|Вы вышли
ok_del|İstifadəçi silindi|User deleted|Пользователь удалён
note|Demo: hesablar yalnız bu brauzerdə saxlanılır.|Demo: accounts are stored in this browser only.|Демо: аккаунты хранятся только в этом браузере.`;
  const T = { az: {}, en: {}, ru: {} };
  D.split('\n').forEach(l => { const [k, a, e, r] = l.split('|'); T.az[k] = a; T.en[k] = e; T.ru[k] = r });
  const lang = () => { const l = document.documentElement.lang; return T[l] ? l : 'az' };
  const t = (k, v) => (T[lang()][k] || k).replace('{n}', v);
  const loc = () => ({ az: 'az-AZ', ru: 'ru-RU', en: 'en-GB' })[lang()];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const toast = m => { const e = $('#ts'); if (!e) return; e.textContent = m; e.classList.add('on'); clearTimeout(toast.i); toast.i = setTimeout(() => e.classList.remove('on'), 2800) };

  /* ---------- Yaddaş ---------- */
  const users = () => { try { return JSON.parse(ls.g(KU) || '[]') } catch (e) { return [] } };
  const save = u => ls.s(KU, JSON.stringify(u));
  const me = () => { const id = ls.g(KS); return users().find(u => u.id === id) || null };

  /* ---------- Parol heşi (PBKDF2 + duz): parol açıq şəkildə saxlanmır ---------- */
  const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b)));
  const rnd = () => b64(crypto.getRandomValues(new Uint8Array(16)));
  const hash = async (pw, salt) => {
    if (!(window.crypto && crypto.subtle)) throw new Error('sec');
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']);
    return b64(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(salt), iterations: 150000 }, key, 256));
  };

  /* ---------- Görünüşlər ---------- */
  let view = 'in'; /* in | up | me | admin */
  const authHTML = () => {
    const up = view === 'up';
    return `<div class="ua-h" id="ua-t">${t('acc')}</div>
    <div class="chips"><button type="button" data-ua-v="in" class="${up ? '' : 'on'}">${t('li')}</button><button type="button" data-ua-v="up" class="${up ? 'on' : ''}">${t('su')}</button></div>
    <form id="ua-f" method="post" action="about:blank" target="ua-frame" autocomplete="on" novalidate>
      ${up ? `<input id="ua-n" name="name" autocomplete="name" placeholder="${t('nm')}" aria-label="${t('nm')}">` : ''}
      <input id="ua-e" name="email" type="email" autocomplete="username" placeholder="${t('em')}" aria-label="${t('em')}">
      <div class="ua-pw"><input id="ua-p" name="password" type="password" autocomplete="${up ? 'new-password' : 'current-password'}" placeholder="${t('pw')}" aria-label="${t('pw')}"><button type="button" class="ua-eye" data-ua-eye aria-label="${t('sh')}">${ic('eye')}</button></div>
      ${up ? `<input id="ua-p2" name="password2" type="password" autocomplete="new-password" placeholder="${t('pw2')}" aria-label="${t('pw2')}">` : ''}
      <p class="ua-err" id="ua-er" role="alert"></p>
      <button class="btn w-full" id="ua-s">${up ? t('cr') : t('li')}</button>
      <p class="mut note-sm">${t('note')}</p>
    </form>`;
  };
  const meHTML = u => `<div class="ua-h" id="ua-t">${ic('user')} ${esc(u.name)}</div>
    <p class="mut">${esc(u.email)}</p>
    <p class="mt-8"><span class="ua-role ${u.role}">${t(u.role)}</span> <small class="mut">${t('joined')}: ${new Date(u.created).toLocaleDateString(loc())}</small></p>
    <div class="row">${u.role === 'admin' ? `<button class="btn" data-ua-v="admin">${ic('gear-six')} ${t('adm')}</button>` : ''}<button class="btn o" data-ua-out>${t('out')}</button></div>`;
  const adminHTML = cur => {
    const us = users(), n = k => { try { return JSON.parse(ls.g(k) || '[]').length } catch (e) { return 0 } };
    return `<div class="ua-h" id="ua-t">${ic('gear-six')} ${t('adm')}</div>
    <div class="u-st"><div><b>${us.length}</b><small>${t('st_u')}</small></div><div><b>${n('u_ev')}</b><small>${t('st_e')}</small></div><div><b>${ls.g('u_vol') ? 1 : 0}</b><small>${t('st_v')}</small></div></div>
    <div class="ua-tb"><table><thead><tr><th>${t('nm')}</th><th>${t('em')}</th><th>${t('rl')}</th><th>${t('dt')}</th><th></th></tr></thead><tbody>
      ${us.map(x => `<tr><td>${esc(x.name)}</td><td>${esc(x.email)}</td><td><span class="ua-role ${x.role}">${t(x.role)}</span></td><td>${new Date(x.created).toLocaleDateString(loc())}</td><td><button type="button" data-ua-del="${esc(x.id)}" ${x.id === cur.id ? 'disabled' : ''}>${t('del')}</button></td></tr>`).join('')}
    </tbody></table></div>
    <div class="row mt-none"><button class="btn o" data-ua-v="me">${ic('arrow-left')} ${t('back')}</button><button class="btn" data-ua-csv>${ic('download-simple')} ${t('csv')}</button></div>`;
  };

  function badge() {
    const u = me(), b = $('#ua-btn'), a = $('#ua-nvl');
    if (u) b.textContent = u.name.trim().charAt(0).toUpperCase(); else b.innerHTML = ic('user');
    b.classList.toggle('on', !!u);
    b.setAttribute('aria-label', u ? u.name : t('acc'));
    a.innerHTML = ic('user') + ' ' + esc(u ? u.name : t('acc'));
  }
  function paint() {
    const u = me(), box = $('#ua-v');
    if (u && view === 'admin' && u.role === 'admin') box.innerHTML = adminHTML(u);
    else if (u) { view = 'me'; box.innerHTML = meHTML(u) }
    else { if (view !== 'up') view = 'in'; box.innerHTML = authHTML() }
    badge();
  }
  const md = $('#ua-md');
  const focus1 = () => setTimeout(() => { const i = md.querySelector('input'); if (i) i.focus() }, 60);
  const open = () => { view = me() ? 'me' : 'in'; paint(); md.classList.add('open'); focus1() };
  const close = () => md.classList.remove('open');

  /* ---------- Başlıqda düymə (mövcud kodu dəyişmədən JS ilə əlavə olunur) ---------- */
  const hb = document.createElement('button');
  hb.type = 'button'; hb.id = 'ua-btn'; hb.className = 'ic ua-btn'; hb.onclick = open;
  const w = $('header .w'); w.insertBefore(hb, w.querySelector('[data-a="cart"]'));
  /* Kiçik telefonlarda başlıq sıxlaşır: menyuya link kimi əlavə olunur */
  const nl = document.createElement('a');
  nl.id = 'ua-nvl'; nl.href = '#'; nl.onclick = e => { e.preventDefault(); open() };
  $('#nv').appendChild(nl);

  /* ---------- Qeydiyyat / giriş ---------- */
  async function submit() {
    const up = view === 'up', er = m => { $('#ua-er').textContent = m };
    const email = $('#ua-e').value.trim().toLowerCase(), pw = $('#ua-p').value, name = up ? $('#ua-n').value.trim() : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || (up && name.length < 2) || !pw) return er(t('e_fill'));
    if (up && pw.length < 8) return er(t('e_pw'));
    if (up && pw !== $('#ua-p2').value) return er(t('e_m'));
    const btn = $('#ua-s'); btn.disabled = true; er('');
    try {
      const all = users(); let u;
      if (up) {
        if (all.some(x => x.email === email)) return er(t('e_ex'));
        const salt = rnd();
        u = { id: 'u' + Date.now().toString(36) + salt.replace(/[^a-z0-9]/gi, '').slice(0, 5), name, email, salt, hash: await hash(pw, salt), role: ADMIN_EMAILS.includes(email) ? 'admin' : 'user', created: Date.now() };
        all.push(u); save(all);
      } else {
        u = all.find(x => x.email === email);
        if (!u || u.hash !== await hash(pw, u.salt)) return er(t('e_bad'));
      }
      ls.s(KS, u.id);
      /* Chrome/Google parol meneceri: "Parol saxlanılsın?" təklifi */
      try { if (window.PasswordCredential && navigator.credentials) await navigator.credentials.store(new PasswordCredential({ id: email, password: pw, name: u.name })) } catch (x) { }
      try { HTMLFormElement.prototype.submit.call($('#ua-f')) } catch (x) { }
      toast(t('ok_in', u.name.split(' ')[0]));
      view = 'me'; badge(); close(); setTimeout(paint, 500);
    } catch (x) {
      er(x && x.message === 'sec' ? t('e_sec') : t('e_fill'));
    } finally { btn.disabled = false }
  }
  md.addEventListener('submit', e => { if (e.target.id === 'ua-f') { e.preventDefault(); submit() } });

  const csv = () => {
    const q = s => '"' + (/^[=+\-@]/.test(s) ? "'" : '') + String(s).replace(/"/g, '""') + '"';
    const rows = [['name', 'email', 'role', 'created'], ...users().map(x => [x.name, x.email, x.role, new Date(x.created).toISOString()])];
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['\ufeff' + rows.map(r => r.map(q).join(',')).join('\n')], { type: 'text/csv;charset=utf-8' }));
    a.download = 'umid-yeri-users.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  md.addEventListener('click', e => {
    const g = s => e.target.closest(s); let b;
    if ((b = g('[data-ua-v]'))) { view = b.dataset.uaV; paint(); focus1() }
    else if (g('[data-ua-eye]')) { const p = [$('#ua-p'), $('#ua-p2')].filter(Boolean), show = p[0].type === 'password'; p.forEach(i => i.type = show ? 'text' : 'password') }
    else if (g('[data-ua-out]')) { ls.d(KS); view = 'in'; paint(); close(); toast(t('ok_out')) }
    else if ((b = g('[data-ua-del]'))) {
      if (!b.classList.contains('sure')) { b.classList.add('sure'); b.textContent = t('sure'); return }
      save(users().filter(x => x.id !== b.dataset.uaDel)); toast(t('ok_del')); paint();
    }
    else if (g('[data-ua-csv]')) csv();
  });

  /* Dil dəyişəndə yenilə (yalnız həqiqətən dəyişəndə) */
  let last = lang();
  new MutationObserver(() => { if (lang() !== last) { last = lang(); paint() } }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  paint();
})();
