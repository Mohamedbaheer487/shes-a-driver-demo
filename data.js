/* She's a driver (6th of October) - demo content. English opens first.
   Photos: She's a driver's Google Maps profile (enhanced). Videos: free Pexels stock clips (display only). Reviews: Google. No prices shown. */
const C = {
 key: 'dr', lang: 'en',
 name: { ar: 'She\'s a driver', en: 'She\'s a driver' }, sub: { ar: 'تعليم قيادة للسيدات · 6 أكتوبر', en: 'Driving lessons for women · 6th of October' },
 title: { ar: 'She\'s a driver | تعليم قيادة السيارات للسيدات في 6 أكتوبر', en: 'She\'s a driver | Driving lessons for women, 6th of October' },
 phone: '01027784198', phoneShow: '010 2778 4198', wa: '201027784198',
 soc: [['Google Maps', 'https://www.google.com/maps/search/?api=1&query=She%27s+a+driver+6th+of+October']],
 rating: '5.0', ratingTxt: { ar: '279 تقييمًا على جوجل', en: '279 Google reviews' },
 stats: [{ v: '5.0', ar: 'تقييم جوجل', en: 'Google rating' }, { v: '279', ar: 'تقييمًا', en: 'reviews' }, { v: '1:1', ar: 'كوتش ستات', en: 'female coach' }, { v: '0', ar: 'ضغط أو عصبية', en: 'pressure' }],
 marquee: { ar: ['كوتش ستات', 'هدوء وصبر', 'مبتدئين', 'ركن', 'زحمة', 'دائري', 'ثقة', '6 أكتوبر'], en: ['Female coach', 'Calm & patient', 'Beginners', 'Parking', 'City traffic', 'Ring road', 'Confidence', '6th of October'] },
 hero: { v: ['hands', 'drive', 'wheel'], cap: [{ ar: 'إيدك على الدركسيون', en: 'Hands on the wheel' }, { ar: 'بهدوء', en: 'Calmly' }, { ar: 'بثقة', en: 'Confidently' }] },
 cats: [{ id: 'learn', ar: 'تعلّمي', en: 'Learn' }, { id: 'skill', ar: 'طوّري مهارتك', en: 'Build skills' }],
 services: [
  { id: 'begin', cat: 'learn', v: 'drive', ar: 'كورس المبتدئين', en: 'Beginner course', dAr: 'من أول ما تقعدي ورا الدركسيون لحد ما تسوقي لوحدك في الشارع، خطوة بخطوة.', dEn: 'From your first time behind the wheel to driving on your own, step by step.', meta: [{ ar: 'من الصفر', en: 'From zero' }], incAr: ['أساسيات العربية', 'تحكم ودركسيون', 'شوارع هادية ثم زحمة'], incEn: ['Car basics', 'Control and steering', 'Quiet streets, then traffic'] },
  { id: 'conf', cat: 'learn', v: 'drive2', ar: 'معاكي رخصة وخايفة', en: 'Licensed but nervous', dAr: 'لو معاكي رخصة بس مش بتسوقي، نرجعلك الثقة بهدوء ومن غير ضغط.', dEn: 'Have a licence but do not drive? We rebuild your confidence calmly, with no pressure.', meta: [{ ar: 'ثقة', en: 'Confidence' }], incAr: ['تقييم أول حصة', 'مشاويرك الحقيقية', 'تعامل مع الزحمة'], incEn: ['First-lesson check', 'Your real routes', 'Handling traffic'] },
  { id: 'park', cat: 'skill', v: 'car', ar: 'الركن والريفيرس', en: 'Parking & reversing', dAr: 'ركن جنب الرصيف وفي الجراج وبالريفيرس، لحد ما يبقى سهل.', dEn: 'Parallel, garage and reverse parking until it feels easy.', meta: [{ ar: 'مهارة', en: 'Skill' }], incAr: ['ركن موازي', 'ركن عمودي', 'ريفيرس'], incEn: ['Parallel parking', 'Bay parking', 'Reversing'] },
  { id: 'hwy', cat: 'skill', v: 'highway', ar: 'الدائري والطرق السريعة', en: 'Ring road & highways', dAr: 'الدخول والخروج والحارات والسرعة على الدائري والمحور.', dEn: 'Merging, exits, lanes and speed on the Ring Road and the Mehwar.', meta: [{ ar: 'متقدم', en: 'Advanced' }], incAr: ['الدخول والخروج', 'تغيير الحارة', 'مسافة الأمان'], incEn: ['Merging and exits', 'Changing lanes', 'Safe distance'] },
  { id: 'auto', cat: 'learn', v: 'driver', ar: 'أوتوماتيك أو مانيوال', en: 'Automatic or manual', dAr: 'اتعلمي على النوع اللي هتسوقيه فعلًا.', dEn: 'Learn on the type of car you will actually drive.', meta: [{ ar: 'حسب اختيارك', en: 'Your choice' }], incAr: ['عربية تعليم', 'أو عربيتك', 'متابعة'], incEn: ['Training car', 'Or your own car', 'Follow-up'] },
  { id: 'test', cat: 'skill', v: 'wheel', ar: 'تجهيز لاختبار الرخصة', en: 'Licence test prep', dAr: 'نجهزك لاختبار المرور بالمهارات اللي بيطلبوها.', dEn: 'Get ready for the traffic licence test with the skills it asks for.', meta: [{ ar: 'قبل الاختبار', en: 'Before the test' }], incAr: ['الإشارات', 'الركن', 'محاكاة الاختبار'], incEn: ['Signals', 'Parking', 'Mock test'] }
 ],
 works: [
  { v: 'hands', ar: 'البداية', en: 'The start', sAr: 'إيد ثابتة', sEn: 'Steady hands' },
  { v: 'drive', ar: 'في الشارع', en: 'On the road', sAr: 'بهدوء', sEn: 'Calmly' },
  { v: 'drive3', ar: 'التركيز', en: 'Focus', sAr: 'عين على الطريق', sEn: 'Eyes on the road' },
  { v: 'highway', ar: 'الدائري', en: 'Ring road', sAr: 'من غير خوف', sEn: 'Without fear' },
  { v: 'car', ar: 'الركن', en: 'Parking', sAr: 'سهل', sEn: 'Made easy' },
  { v: 'driver', ar: 'لوحدك', en: 'On your own', sAr: 'الحرية', sEn: 'Freedom' }
 ],
 wall: [{ img: 'media/g1.jpg', ar: 'التدريب', en: 'Training' }, { img: 'media/g6.jpg' }, { img: 'media/g7.jpg', ar: 'ورا الدركسيون', en: 'Behind the wheel' }, { img: 'media/g2.jpg' }, { img: 'media/g9.jpg' }, { img: 'media/g4.jpg' }, { img: 'media/g3.jpg', ar: 'المقر', en: 'Our place' }, { img: 'media/g5.jpg' }],
 why: [
  { ar: 'كوتش ستات', en: 'A female coach', dAr: 'كابتن حُسن بتعلمك بنفسها، فتتعلمي براحتك تمامًا.', dEn: 'Coach Hosn teaches you herself, so you learn completely at ease.' },
  { ar: 'هدوء وصبر', en: 'Calm and patience', dAr: 'كل التقييمات بتقول نفس الكلمة: هادية وصبورة ومن غير ضغط.', dEn: 'Every review says the same: calm, patient and without pressure.' },
  { ar: 'شرح واضح', en: 'Clear explanations', dAr: 'كل خطوة بتتشرح ببساطة، ومافيش انتقال قبل ما تفهمي.', dEn: 'Every step is explained simply, and you never move on before you understand.' },
  { ar: 'ثقة حقيقية', en: 'Real confidence', dAr: 'طالباتنا بيخلصوا وهما مرتاحين ورا الدركسيون، مش بس معاهم رخصة.', dEn: 'Our students finish comfortable behind the wheel, not just holding a licence.' }
 ],
 reviews: [
  { n: 'Leena Ossama', native: true, en: 'Coach Husn is very calm, patient and professional throughout the lessons. She explained everything clearly and thoroughly, making sure I understood each step before moving on.', ar: 'كوتش حُسن هادية وصبورة ومحترفة جدًا طول الحصص. شرحت كل حاجة بوضوح واتأكدت إني فاهمة كل خطوة قبل ما نكمل.' },
  { n: 'Nayera', native: true, en: 'Captain Hossn is an amazing instructor who made my driving lessons stress-free. She\'s very encouraging and supportive, which helped me feel more confident each time I drove.', ar: 'كابتن حُسن مدربة رائعة خلت حصص السواقة من غير توتر. بتشجع وبتدعم جدًا، وده خلاني أثق في نفسي أكتر كل مرة.' },
  { n: 'Radwa Shalaby', native: true, en: 'Hussn is a wonderful driving coach. She is patient, encouraging, and always calm. She explains everything clearly and makes you feel confident behind the wheel.', ar: 'حُسن كوتش سواقة رائعة. صبورة وبتشجع ودايمًا هادية. بتشرح كل حاجة بوضوح وبتخليكي واثقة ورا الدركسيون.' },
  { n: 'Valeria Abdel', native: true, en: 'I completed a course with Captain Hosn: very experienced and educated, and an amazing, kind person. The lessons were calm and friendly, explained clearly and without pressure.', ar: 'خلصت كورس مع كابتن حُسن: خبرة كبيرة ومتعلمة وإنسانة جميلة جدًا. الحصص كانت هادية وودودة ومشروحة بوضوح ومن غير ضغط.' }
 ],
 visit: { addr: { ar: 'الحي السياحي الرابع، أمام مول العرب، خلف مسجد سياج، 44 ميجا مول، 6 أكتوبر', en: '4th Tourist District, opposite Mall of Arabia, behind Seyag Mosque, 44 Mega Mall, 6th of October' }, hours: { ar: 'الحصص بالحجز، اتصلي أو ابعتي واتساب', en: 'Lessons by appointment; call or WhatsApp' }, map: 'https://www.google.com/maps/search/?api=1&query=She%27s+a+driver+6th+of+October', q: '29.9953166,30.9848922' },
 form: {
  svcLabel: { ar: 'عايزة تتعلمي إيه؟', en: 'What would you like to learn?' },
  fields: [
   { k: 'date', type: 'date', def: 1, ar: 'يوم أول حصة', en: 'First lesson day' },
   { k: 'time', type: 'times', opts: ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00'], ar: 'الساعة', en: 'Time' },
   { k: 'gear', type: 'select', ar: 'نوع العربية', en: 'Car type', opts: [{ v: 'auto', ar: 'أوتوماتيك', en: 'Automatic' }, { v: 'manual', ar: 'مانيوال', en: 'Manual' }] },
   { k: 'pick', ar: 'مكان التقابل', en: 'Meeting point', ph: { ar: 'المقر أو منطقتك في أكتوبر/زايد', en: 'Our place, or your area in October/Zayed' } }
  ]
 },
 T: {
  ar: {
   slogan: 'تعليم قيادة السيارات للسيدات في 6 أكتوبر', navFeat: 'طريقك', navBook: 'احجزي حصة',
   heroKick: 'تعليم قيادة للسيدات · 6 أكتوبر', heroTitle: 'سوقي بثقة. <em>بهدوء وبراحتك.</em>', heroSub: 'حصص قيادة مع كوتش ستات هادية وصبورة، من الصفر لحد الدائري. شوفي طريقك للسواقة واحجزي أول حصة من موبايلك.',
   heroCta: 'شوفي طريقك', heroCta2: 'الكورسات',
   svKick: 'الكورسات', svTitle: 'من أول دوران للمفتاح، <em>لحد الدائري.</em>', svSub: 'الفيديوهات لقطات توضيحية للعرض.',
   wkKick: 'في الحصص', wkTitle: 'كل حصة <em>خطوة لقدام.</em>',
   glKick: 'من الأكاديمية', glTitle: 'صور حقيقية <em>من التدريب.</em>',
   whyKick: 'ليه She\'s a driver', whyTitle: '5.0 من 279 <em>سيدة بقت بتسوق.</em>',
   rvKick: 'آراء الطالبات', rvTitle: '5.0 على <em>جوجل.</em>',
   bkKick: 'احجزي', bkTitle: 'أول حصة، <em>وأول خطوة.</em>', bkSub: 'ابعتي الطلب ونأكدلك الميعاد على واتساب.',
   st1: 'اختاري الكورس والميعاد', st2: 'يوصلك تأكيد على واتساب', st3: 'أول حصة مع الكوتش',
   fNotesPh: 'سبق واتعلمتي؟ أو أي حاجة تحبي الكوتش تعرفها',
   viKick: 'العنوان', viTitle: 'أمام <em>مول العرب.</em>',
   demoNote: 'نموذج تجريبي من Nova Digital Foundry. الصور من صفحة She\'s a driver على خرائط جوجل (محسّنة)، والفيديوهات لقطات مجانية من Pexels للعرض فقط، والتقييمات من جوجل.'
  },
  en: {
   slogan: 'Driving lessons for women in 6th of October', navFeat: 'Your path', navBook: 'Book a lesson',
   heroKick: 'Driving lessons for women · 6th of October', heroTitle: 'Drive with confidence. <em>Calmly, at your pace.</em>', heroSub: 'Driving lessons with a calm, patient female coach, from zero to the Ring Road. See your path to driving and book your first lesson from your phone.',
   heroCta: 'See your path', heroCta2: 'Courses',
   svKick: 'Courses', svTitle: 'From the first turn of the key <em>to the Ring Road.</em>', svSub: 'Videos are illustrative clips for display.',
   wkKick: 'In lessons', wkTitle: 'Every lesson <em>a step forward.</em>',
   glKick: 'From the academy', glTitle: 'Real photos <em>from training.</em>',
   whyKick: 'Why She\'s a driver', whyTitle: '5.0 from 279 <em>women who now drive.</em>',
   rvKick: 'Reviews', rvTitle: '5.0 on <em>Google.</em>',
   bkKick: 'Book', bkTitle: 'Your first lesson, <em>your first step.</em>', bkSub: 'Send your request and we confirm the time on WhatsApp.',
   st1: 'Pick the course and time', st2: 'Get a WhatsApp confirmation', st3: 'First lesson with your coach',
   fNotesPh: 'Have you driven before? Anything your coach should know',
   viKick: 'Address', viTitle: 'Opposite <em>Mall of Arabia.</em>',
   demoNote: 'A demo by Nova Digital Foundry. Photos are from She\'s a driver\'s Google Maps page (enhanced), videos are free Pexels stock clips for display only, and reviews are from Google.'
  }
 },
 crm: {
  prefix: 'SD', start: 200, money: false,
  item: { ar: 'طالبة', en: 'student' },
  flow: [{ id: 'new', ar: 'طلب جديد', en: 'Request' }, { id: 'booked', ar: 'أول حصة محجوزة', en: 'First lesson booked' }, { id: 'learning', ar: 'بتتعلم', en: 'Learning' }, { id: 'done', ar: 'خلصت الكورس', en: 'Course done' }],
  doneId: 'done', lostId: 'lost', lost: { ar: 'ما كملتش', en: 'Stopped' },
  kpi: ['new', 'booked', 'learning'],
  kpiExtra: (I, h) => [[h.lang === 'ar' ? 'حصص النهارده' : 'Lessons today', I.filter(j => j.date === DB.off(0) && j.status !== 'lost').length]],
  sources: ['website', 'facebook', 'instagram', 'whatsapp', 'google', 'referral', 'tiktok'],
  fields: [
   { k: 'lesson', type: 'number', ar: 'الحصة رقم', en: 'Lesson no.', card: true },
   { k: 'stage', type: 'select', ar: 'المرحلة', en: 'Stage', card: true, opts: [{ v: 's1', ar: 'أساسيات', en: 'Basics' }, { v: 's2', ar: 'شوارع هادية', en: 'Quiet streets' }, { v: 's3', ar: 'ركن', en: 'Parking' }, { v: 's4', ar: 'زحمة', en: 'Traffic' }, { v: 's5', ar: 'دائري', en: 'Ring road' }] },
   { k: 'gear', type: 'select', ar: 'العربية', en: 'Car', opts: [{ v: 'auto', ar: 'أوتوماتيك', en: 'Automatic' }, { v: 'manual', ar: 'مانيوال', en: 'Manual' }] },
   { k: 'pick', ar: 'مكان التقابل', en: 'Meeting point' },
   { k: 'area', grp: 'cust', ar: 'المنطقة', en: 'Area' }
  ],
  blank: { lesson: 1, stage: 's1', gear: 'auto', source: 'facebook' },
  custCol: 'area',
  line: (j, h) => h.svN(j) + ' · ' + (h.lang === 'ar' ? 'حصة ' : 'L') + (j.lesson || 1) + ' · ' + h.fv(j, 'stage'),
  msgs: (j, h) => h.lang === 'ar' ? [
   { ar: 'تأكيد الحصة', en: 'Confirm', text: `أهلًا ${j.name}، حصتك ${h.fmtD(j.date)} الساعة ${j.time || ''} مع كابتن حُسن. مكان التقابل: ${j.pick || 'المقر أمام مول العرب'}. هاتي البطاقة أو الرخصة.` },
   { ar: 'بعد الحصة', en: 'After lesson', text: `برافو ${j.name}! حصة النهارده كانت ممتازة. الحصة الجاية هنشتغل على ${h.fv(j, 'stage')}.` }
  ] : [
   { ar: 'تأكيد', en: 'Confirm', text: `Hi ${j.name}, your lesson is ${h.fmtD(j.date)} at ${j.time || ''} with Coach Hosn. Meeting point: ${j.pick || 'our place opposite Mall of Arabia'}. Please bring your ID or licence.` },
   { ar: 'بعد الحصة', en: 'After lesson', text: `Well done ${j.name}! Great lesson today. Next time we work on ${h.fv(j, 'stage')}.` }
  ],
  follow: { days: 14, ar: 'متابعة بعد الكورس', en: 'After-course check-in', msg: (j, h) => h.lang === 'en' ? `Hi ${j.name}, how is driving on your own going? If you would like a refresher on parking or the Ring Road, we are here. A Google review would mean a lot too.` : `أهلًا ${j.name}، السواقة لوحدك عاملة إيه؟ لو حابة حصة مراجعة على الركن أو الدائري إحنا موجودين. وتقييم على جوجل هيفرق معانا جدًا.` },
  print: { ar: 'كارت الطالبة', en: 'Student card' },
  T: {
   ar: { newItem: '+ طالبة جديدة', v_board: 'الطالبات', s_board: 'من الطلب لحد ما تسوق لوحدها', v_agenda: 'جدول الحصص', s_agenda: 'الحصص بالساعة', v_cust: 'كل الطالبات', bySvc: 'الكورسات الأكثر طلبًا', d_info: 'الحصص' },
   en: { newItem: '+ New student', v_board: 'Students', s_board: 'From request to driving solo', v_agenda: 'Lesson plan', s_agenda: 'Lessons by time', v_cust: 'All students', bySvc: 'Most requested courses', d_info: 'Lessons' }
  },
  seed: [
   { name: 'Yasmin Adel', phone: '01011223344', services: ['begin'], d: 0, time: '10:00', status: 'learning', lesson: 4, stage: 's2', gear: 'auto', pick: 'Sheikh Zayed, 16th district', area: 'Sheikh Zayed', source: 'facebook' },
   { name: 'Dina Mohsen', phone: '01122334455', services: ['conf'], d: 0, time: '14:00', status: 'learning', lesson: 2, stage: 's4', gear: 'auto', pick: 'Our place', area: '6th of October', source: 'referral' },
   { name: 'Heba Nasser', phone: '01233445566', services: ['park'], d: 0, time: '18:00', status: 'booked', lesson: 1, stage: 's3', gear: 'manual', source: 'website' },
   { name: 'Reem Saad', phone: '01544556677', services: ['begin', 'auto'], d: 1, time: '08:00', status: 'booked', lesson: 1, stage: 's1', gear: 'auto', area: 'Hadayek October', source: 'instagram' },
   { name: 'Olga Petrova', phone: '01066778899', services: ['conf', 'hwy'], d: 1, time: '12:00', status: 'learning', lesson: 5, stage: 's5', gear: 'auto', area: 'Beverly Hills', source: 'google' },
   { name: 'Nourhan Ali', phone: '01277889900', services: ['test'], d: 0, status: 'new', stage: 's1', gear: 'manual', source: 'tiktok' },
   { name: 'Sara Kamal', phone: '01188990011', services: ['begin'], d: 2, time: '16:00', status: 'new', stage: 's1', gear: 'auto', source: 'whatsapp' },
   { name: 'Amira Fawzy', phone: '01099001122', services: ['begin'], d: -16, status: 'done', lesson: 10, stage: 's5', gear: 'auto', area: '6th of October', source: 'referral' },
   { name: 'Laila Hamdy', phone: '01200112233', services: ['conf'], d: -15, status: 'done', lesson: 6, stage: 's5', gear: 'auto', area: 'Sheikh Zayed', source: 'facebook' },
   { name: 'Mona Gaber', phone: '01511223344', services: ['park'], d: -3, status: 'lost', stage: 's3', source: 'website' }
  ]
 }
};
