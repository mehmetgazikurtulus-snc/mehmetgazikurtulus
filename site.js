const posts = [
      {
        id: 'medya-dogru-iletisim',
        category: 'MEDYA & İLETİŞİM',
        title: 'Medya dünyasında doğru iletişimin ve güvenilir haberciliğin önemi',
        excerpt: 'Haberin yalnızca bilgi aktarmak değil, aynı zamanda topluma karşı sorumluluk taşımak olduğuna inanıyorum. Bu yazıda medya dilini ve güven unsurunu ele alıyorum.',
        content: `
          <p>Haber ve medya araçları, toplumsal hafızayı şekillendiren en güçlü mekanizmalardan biridir. Günümüz dijital çağında bilgiye ulaşmak oldukça kolaylaşmış olsa da, doğru ve güvenilir bilgiye ulaşmak bir o kadar zor hale gelmiştir.</p>
          <h4>Güven Unsuru ve Etik Habercilik</h4>
          <p>Medya mensuplarının üzerine düşen en temel sorumluluk, tarafsızlık ilkelerine bağlı kalarak olayı tüm şeffaflığıyla aktarmaktır. Hızlı bilgi tüketimi kaygısıyla yapılan teyitsiz paylaşımlar, toplumda bilgi kirliliğine sebep olmaktadır.</p>
          <p>Geleceğin medya ortamında ayakta kalacak tek değer, izleyici ile kurulan karşılıklı güven bağı olacaktır.</p>
        `,
        image: 13,
        date: '30 Ekim 2026'
      },
      {
        id: 'universite-deneyim',
        category: 'ÜNİVERSİTE',
        title: 'Üniversite yıllarında deneyim kazanmanın değeri',
        excerpt: 'Üniversite hayatı, derslerin yanında sahada öğrenmek ve yeni sorumluluklar üstlenmek için de önemli bir fırsat.',
        content: `
          <p>Akademik eğitim, mesleki teorinin temel taşlarını oluşturur. Ancak sahada kazanılan tecrübeler, kriz yönetimi ve pratik düşünme becerisini geliştiren asıl unsurdur.</p>
          <p>Öğrencilik yıllarında yapılan stajlar, katılım sağlanan öğrenci kulüpleri ve üstlenilen organizasyon sorumlulukları, mezuniyet sonrası iş hayatına adapte olmayı oldukça kolaylaştırır.</p>
        `,
        image: 7,
        date: '28 Ekim 2026'
      },
      {
        id: 'sunuculuk-emegi',
        category: 'SUNUCULUK',
        title: 'Bir etkinliğin görünmeyen emeği: Sunuculuk',
        excerpt: 'Bir programın akışını doğru yönetmek, konuşmacılarla izleyici arasında güçlü bir bağ kurmayı gerektirir.',
        content: `
          <p>Kürsüde veya kamera karşısında sergilenen rahatlık, saatler süren ön hazırlığın ve disiplinli bir çalışmanın sonucudur.</p>
          <p>İyi bir sunucu yalnızca metni okuyan kişi değil; sahnedeki enerjiyi, zaman yönetimini ve izleyici ilgisini anlık olarak yönlendirebilen moderatördür.</p>
        `,
        image: 17,
        date: '24 Ekim 2026'
      },
      {
        id: 'yeni-medya-okuryazarligi',
        category: 'YENİ MEDYA',
        title: 'Değişen dünyada yeni medya okuryazarlığı',
        excerpt: 'Dijital içeriklerin hızla yayıldığı bir çağda bilgiyi sorgulamak ve kaynakları değerlendirmek her zamankinden önemli.',
        content: `
          <p>Sosyal medya algoritmalarının şekillendirdiği yeni medya düzeninde, bireylerin pasif birer alıcı olmaktan çıkıp eleştirel bir medya okuryazarı olmaları gerekmektedir.</p>
          <p>Yanıltıcı başlıklar (clickbait) ve dezenformasyon çağında kaynak doğrulaması yapmak temel bir dijital okuryazarlık becerisi haline gelmiştir.</p>
        `,
        image: 18,
        date: '18 Ekim 2026'
      }
    ];
const byId = id => document.getElementById(id);
const file = number => 'images/' + String(number).padStart(2, '0') + '.webp';
const captions = [
  '', 'Kitaplık önünde röportaj kareleri', 'Kamera karşısında röportaj',
  'Televizyon stüdyosunda', 'Etkinlikten bir hatıra', 'Kürsüde konuşma',
  'Sahne öncesi', 'Üniversitede konferans', 'Program öncesi hazırlık',
  'Toplantı salonunda sunum', 'Kürsüde sunum', 'İstanbul Gelişim Üniversitesi’nde sunum',
  'Etkinlik afişi önünde', 'Mikrofon başında', 'Etkinlik salonunda',
  'Sunum dosyasıyla sahne öncesi', 'CNN Türk', 'Konferans kürsüsünde',
  'Etkinlik sunumu', 'Adıyaman Tanıtım Günleri', 'İstanbul Gelişim Üniversitesi',
  'Siyer-i Nebi Bilgi Yarışması 2026 Ödül Töreni’nde sunum',
  'Siyer-i Nebi Bilgi Yarışması 2026 Ödül Töreni kürsüde',
  'Siyer-i Nebi Bilgi Yarışması 2026 Ödül Töreni salon görünümü',
  'Siyer-i Nebi Bilgi Yarışması 2026 Ödül Töreni sahne hatırası'
];
const order = [21,24,11,6,22,23,18,17,16,13,7,9,5,10,14,20,1,2,3,4,8,12,15,19];
const covers = [16,11,18,6];
let cover = 0;
function slide(step) {
  cover = (cover + step + covers.length) % covers.length;
  const number = covers[cover];
  byId('mainPhoto').src = file(number);
  byId('mainPhoto').alt = captions[number];
  byId('caption').textContent = captions[number];
}
byId('prev').onclick = () => slide(-1);
byId('next').onclick = () => slide(1);

const viewer = byId('viewer');
let selected = 0;
function showPhoto(index) {
  selected = (index + order.length) % order.length;
  const number = order[selected];
  byId('large').src = file(number);
  byId('large').alt = captions[number];
  byId('counter').textContent = (selected + 1) + ' / ' + order.length;
  if (!viewer.open) viewer.showModal();
}
byId('back').onclick = () => showPhoto(selected - 1);
byId('forward').onclick = () => showPhoto(selected + 1);
viewer.onkeydown = event => {
  if (event.key === 'ArrowLeft') showPhoto(selected - 1);
  if (event.key === 'ArrowRight') showPhoto(selected + 1);
};
order.forEach((number,index) => {
  const button = document.createElement('button');
  button.hidden = index >= 4;
  button.innerHTML = `<img loading="lazy" src="${file(number)}" alt="${captions[number]}">`;
  button.onclick = () => showPhoto(index);
  byId('photos').append(button);
});
byId('expand').onclick = event => {
  const button = event.currentTarget;
  const expanded = button.getAttribute('aria-expanded') === 'true';
  button.setAttribute('aria-expanded', String(!expanded));
  button.textContent = expanded ? 'Tümünü gör (24) ↓' : 'Daha az göster ↑';
  [...byId('photos').children].slice(4).forEach(item => item.hidden = expanded);
};

const reader = byId('reader');
function workPhoto(work) {
  const credit = work.archive ? '<span>Arşiv</span>' : '';
  const position = work.position ? 'style="object-position:' + work.position + '"' : '';
  return `<span class="work-photo"><img src="${work.image}" alt="${work.alt}" ${position}>${credit}</span>`;
}

function openWork(work) {
  const date = work.article ? 'Yayın tarihi · ' + work.date : work.date;
  const eventDate = work.eventDate ? 'Sergi açılışı · ' + work.eventDate + ' / ' : '';
  const photos = (work.photos || []).map(photo =>
    `<img class="meeting" loading="lazy" src="${photo.image}" alt="${photo.alt}">`
  ).join('');
  const photo = work.article
    ? `<img class="meeting" src="${work.image}" alt="${work.alt}">`
    : workPhoto(work);
  const body = (work.paragraphs || [work.excerpt]).map(text => `<p>${text}</p>`).join('');
  const role = work.role ? `<p><b>Görevim</b> · ${work.role}</p>` : '';
  const link = work.link ? `<a href="${work.link}" target="_blank" rel="noopener">Bağlantıyı aç ↗</a>` : '';
  reader.querySelector('article').innerHTML = `
    <small>${work.organization} · ${eventDate}${date}</small>
    <h2 id="headline">${work.title}</h2>
    ${photo}${role}${body}${photos}${link}`;
  reader.showModal();
  reader.scrollTop = 0;
}

const workFilters = byId('work-filters');
const showWorks = byId('show-works');
let workCategory = 'Tümü';
let expandedWorks = false;

function renderWorks() {
  const matches = calismalar.filter(work => workCategory === 'Tümü' || work.categories.includes(workCategory));
  const list = byId('works');
  list.replaceChildren();
  for (const work of expandedWorks ? matches : matches.slice(0, 3)) {
    const card = document.createElement('button');
    card.setAttribute('aria-haspopup', 'dialog');
    card.innerHTML = `${workPhoto(work)}
      <small>${work.date} · ${work.organization}</small>
      <strong>${work.title}</strong>
      <span class="work-description">${work.excerpt}</span>
      <span class="work-link">${work.article ? 'Yazıyı oku' : 'Detayları gör'} ↗</span>`;
    card.onclick = () => openWork(work);
    list.append(card);
  }
  showWorks.hidden = matches.length <= 3;
  showWorks.setAttribute('aria-expanded', String(expandedWorks));
  showWorks.textContent = expandedWorks ? 'Daha az göster ↑' : 'Tüm çalışmaları gör ↓';
}
for (const category of new Set(['Tümü', ...calismalar.flatMap(work => work.categories)])) {
  const button = document.createElement('button');
  button.textContent = category;
  button.setAttribute('aria-pressed', String(category === workCategory));
  button.onclick = () => {
    workCategory = category;
    expandedWorks = false;
    for (const option of workFilters.children) option.setAttribute('aria-pressed', String(option === button));
    renderWorks();
  };
  workFilters.append(button);
}
showWorks.onclick = () => {
  expandedWorks = !expandedWorks;
  renderWorks();
  if (!expandedWorks) byId('calismalar').scrollIntoView();
};
renderWorks();

for (const work of calismalar.filter(work => work.article).reverse()) {
  posts.unshift({...work, category: work.categories[0].toLocaleUpperCase('tr')});
}

function render(category) {
  byId('posts').replaceChildren();
  for (const post of posts) {
    const categories = post.categories?.map(name => name.toLocaleUpperCase('tr')) || [post.category];
    if (category && !categories.includes(category)) continue;
    const button = document.createElement('button');
    const picture = post.article
      ? `<img class="meeting" style="object-position:${post.position || 'center 14%'}" loading="lazy" src="${post.image}" alt="${post.alt}">`
      : `<img src="${file(post.image)}" alt="${captions[post.image]}" loading="lazy">`;
    const info = `<small>${post.category} · ${post.date}</small>`;
    button.innerHTML = picture + info + `<h3>${post.title}</h3><p>${post.excerpt}</p>Yazıyı oku ↗`;
    button.onclick = () => {
      if (post.article) return openWork(post);
      reader.querySelector('article').innerHTML = info + `<h2 id="headline">${post.title}</h2>` + picture + post.content;
      reader.showModal();
      reader.scrollTop = 0;
    };
    byId('posts').append(button);
  }
}
['Tümü','Buluşma','Kültür ve Sanat','Medya & İletişim','Üniversite','Sunuculuk','Yeni Medya'].forEach((name,index) => {
  const button = document.createElement('button');
  button.textContent = name;
  button.setAttribute('aria-pressed', String(index === 0));
  button.onclick = () => {
    byId('filters').querySelector('[aria-pressed=true]').setAttribute('aria-pressed','false');
    button.setAttribute('aria-pressed','true');
    render(index ? name.toLocaleUpperCase('tr') : '');
  };
  byId('filters').append(button);
});
render();
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.onclick = event => {
    if (event.target === dialog) dialog.close();
  };
});
function toggleMenu(open) {
  byId('links').classList.toggle('open',open);
  byId('menu').setAttribute('aria-expanded',String(open));
}
byId('menu').onclick = () => toggleMenu(!byId('links').classList.contains('open'));
byId('links').onclick = () => toggleMenu(false);
