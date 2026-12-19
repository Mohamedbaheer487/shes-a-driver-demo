/* She's a driver - road map: pick where you start; see your driving path as a road with stops, then book your first lesson (time + meeting point). Lands in the academy's dashboard. */
window.FEATURE = (() => {
 const STOPS = [
  { id: 's1', ar: 'أساسيات العربية', en: 'Car basics', dAr: 'المرايات والكرسي والفرامل والدركسيون.', dEn: 'Mirrors, seat, brakes and steering.' },
  { id: 's2', ar: 'شوارع هادية', en: 'Quiet streets', dAr: 'تحكم ودوران وإشارات من غير زحمة.', dEn: 'Control, turns and signals with no traffic.' },
  { id: 's3', ar: 'الركن', en: 'Parking', dAr: 'موازي وعمودي وريفيرس.', dEn: 'Parallel, bay and reversing.' },
  { id: 's4', ar: 'الزحمة', en: 'City traffic', dAr: 'ميادين وتقاطعات ومشاويرك الحقيقية.', dEn: 'Roundabouts, junctions and your real routes.' },
  { id: 's5', ar: 'الدائري والمحور', en: 'Ring road', dAr: 'الدخول والخروج والحارات والسرعة.', dEn: 'Merging, exits, lanes and speed.' },
  { id: 'go', ar: 'بتسوقي لوحدك', en: 'Driving solo', dAr: 'مبروك! العربية بقت بتاعتك.', dEn: 'Congratulations! The road is yours.' }
 ];
 const START = [
  { id: 'zero', from: 0, svc: 'begin', ar: 'عمري ما سقت', en: 'Never driven', n: '8–12' },
  { id: 'little', from: 1, svc: 'begin', ar: 'سقت شوية قبل كده', en: 'Driven a little', n: '6–8' },
  { id: 'scared', from: 2, svc: 'conf', ar: 'معايا رخصة بس خايفة', en: 'Licensed but nervous', n: '4–6' },
  { id: 'skill', from: 2, svc: 'park', ar: 'محتاجة ركن ودائري بس', en: 'Just parking & ring road', n: '2–4' }
 ];
 const st = { start: 'zero', gear: 'auto', day: 1, time: '10:00', pick: 'academy' };
 const L = {
  ar: { kick: 'طريقك', title: 'إنتي فين دلوقتي؟ <em>وده طريقك للسواقة.</em>', sub: 'اختاري نقطة البداية وشوفي المحطات اللي هنمشيها مع بعض، وبعدها احجزي أول حصة.', here: 'هنا تبدئي', sugg: 'عدد حصص تقريبي', note: 'الكوتش بتحدد العدد النهائي بعد أول حصة.', gear: 'العربية', auto: 'أوتوماتيك', man: 'مانيوال', day: 'اليوم', time: 'الساعة', pick: 'نتقابل فين', academy: 'في المقر (أمام مول العرب)', home: 'قريب من بيتي في أكتوبر / زايد', name: 'اسمك', phone: 'واتساب', book: 'احجزي أول حصة', need: 'اكتبي اسمك ورقمك', ok: 'اتحجزت! رقم الحجز', wa: 'تأكيد على واتساب', days: ['بكرة', 'بعد بكرة', 'بعد 3 أيام'], done: 'تمام' },
  en: { kick: 'Your path', title: 'Where are you now? <em>Here is your road to driving.</em>', sub: 'Pick your starting point and see the stops we will drive through together, then book your first lesson.', here: 'You start here', sugg: 'Suggested lessons', note: 'Your coach sets the final number after the first lesson.', gear: 'Car', auto: 'Automatic', man: 'Manual', day: 'Day', time: 'Time', pick: 'Meet where', academy: 'At our place (opposite Mall of Arabia)', home: 'Near my home in October / Zayed', name: 'Your name', phone: 'WhatsApp', book: 'Book my first lesson', need: 'Add your name and number', ok: 'Booked! Ref.', wa: 'Confirm on WhatsApp', days: ['Tomorrow', 'Day after', 'In 3 days'], done: 'Done' }
 };
 function draw(ctx) {
  const l = L[ctx.lang], s = START.find(x => x.id === st.start);
  ctx.$('#rmRoad').innerHTML = STOPS.map((p, i) => { const skip = i < s.from, here = i === s.from; return `<li class="${skip ? 'skip' : ''} ${here ? 'here' : ''}"><span class="pin">${skip ? '✓' : i + 1}</span><div><b>${ctx.nm(p)}</b><small>${skip ? l.done : ctx.lang === 'ar' ? p.dAr : p.dEn}</small>${here ? `<em>${l.here}</em>` : ''}</div></li>`; }).join('');
  ctx.$('#rmN').innerHTML = `<b dir="ltr">${s.n}</b><span>${l.sugg}</span>`;
  ctx.$('#rmCar').style.setProperty('--p', (s.from / (STOPS.length - 1)));
 }
 return {
  render(ctx) {
   const l = L[ctx.lang];
   return `<div class="feat rm-w"><div class="head"><p class="kick">${l.kick}</p><h2>${l.title}</h2><p class="lead">${l.sub}</p></div>
   <div class="rm"><div class="rm-left"><div class="rm-start">${START.map(s => `<button type="button" data-st="${s.id}" class="${s.id === st.start ? 'on' : ''}">${ctx.nm(s)}</button>`).join('')}</div>
    <div class="rm-mapw"><div class="rm-car" id="rmCar"><svg viewBox="0 0 40 24" width="40" height="24"><rect x="2" y="7" width="36" height="11" rx="5" fill="#e83e8c"/><path d="M9 8l4-6h14l4 6z" fill="#e83e8c"/><circle cx="11" cy="19" r="4" fill="#2a2230"/><circle cx="29" cy="19" r="4" fill="#2a2230"/></svg></div><ol class="rm-road" id="rmRoad"></ol></div>
    <div class="rm-n" id="rmN"></div><p class="mut rm-note">${l.note}</p></div>
   <div class="rm-book"><div class="rm-tg">${[['auto', l.auto], ['manual', l.man]].map(([v, t]) => `<button type="button" data-gear="${v}" class="${st.gear === v ? 'on' : ''}">${t}</button>`).join('')}</div>
    <div class="rm-2"><label><span>${l.day}</span><select id="rmDay">${l.days.map((d, i) => `<option value="${i + 1}">${d}</option>`).join('')}</select></label><label><span>${l.time}</span><select id="rmTime">${['08:00', '10:00', '12:00', '14:00', '16:00', '18:00'].map(t => `<option ${t === st.time ? 'selected' : ''}>${t}</option>`).join('')}</select></label></div>
    <label><span>${l.pick}</span><select id="rmPick"><option value="academy">${l.academy}</option><option value="home">${l.home}</option></select></label>
    <div class="rm-2"><label><span>${l.name}</span><input id="rmName" autocomplete="name"></label><label><span>${l.phone}</span><input id="rmPhone" dir="ltr" inputmode="tel"></label></div>
    <button type="button" class="btn pri wide" id="rmBook">${l.book}</button><p class="err" id="rmErr" hidden>${l.need}</p><div class="rm-ok" id="rmOk" hidden></div></div></div></div>`;
  },
  after(ctx) {
   const $ = ctx.$; draw(ctx);
   ctx.$$('[data-st]').forEach(b => b.onclick = () => { st.start = b.dataset.st; ctx.$$('[data-st]').forEach(x => x.classList.toggle('on', x === b)); draw(ctx); });
   ctx.$$('[data-gear]').forEach(b => b.onclick = () => { st.gear = b.dataset.gear; ctx.$$('[data-gear]').forEach(x => x.classList.toggle('on', x === b)); });
   $('#rmBook').onclick = () => {
    const l = L[ctx.lang], n = $('#rmName').value.trim(), ph = $('#rmPhone').value.replace(/\D/g, '');
    if (n.length < 2 || ph.length < 8) { $('#rmErr').hidden = false; return; }
    $('#rmErr').hidden = true;
    const s = START.find(x => x.id === st.start), pick = L.en[$('#rmPick').value];
    const it = ctx.DB.add({ name: n, phone: ph, services: [s.svc], date: ctx.DB.off(+$('#rmDay').value), time: $('#rmTime').value, lesson: 1, stage: STOPS[Math.min(s.from, 4)].id, gear: st.gear, pick, status: 'booked', source: 'website', notes: `Start: ${s.en}` });
    $('#rmOk').hidden = false; $('#rmOk').innerHTML = `<b>✓ ${l.ok} ${it.id}</b><a class="btn ghost sm" target="_blank" rel="noopener" href="${ctx.wa(`She's a driver - first lesson ${it.id}: ${s.en}, ${st.gear}, ${it.date} ${it.time}, ${pick}. ${n}`)}">${l.wa}</a>`;
   };
  }
 };
})();
