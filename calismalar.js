// Yeni çalışmaları listenin başına ekleyin. Tarih, yazının yayın veya etkinliğin gerçekleşme tarihidir.
// Varsa harici haber ya da video adresini link alanına ekleyebilirsiniz.
const calismalar = [
  {
    title: 'Siyer-i Nebi Bilgi Yarışması Ödül Töreni Gerçekleştirildi',
    date: '27 Aralık 2026',
    organization: 'Sincik Gönüllüleri Derneği Gençlik Kolları',
    categories: ['Sunuculuk'],
    image: 'images/21.webp',
    alt: 'Mehmet Gazi Kurtuluş, Siyer-i Nebi Bilgi Yarışması 2026 Ödül Töreni’nde kürsüde sunum yaparken',
    position: '50% 42%',
    article: true,
    excerpt: 'Sincik Gönüllüleri Derneği Gençlik Kolları tarafından düzenlenen Siyer-i Nebi Bilgi Yarışması Ödül Töreni gerçekleştirildi.',
    paragraphs: [
      'Sincik Gönüllüleri Derneği Gençlik Kolları tarafından düzenlenen Siyer-i Nebi Bilgi Yarışması Ödül Töreni gerçekleştirildi.',
      'Gençlerin Peygamber Efendimiz Hz. Muhammed’in (s.a.v.) hayatını daha yakından tanımalarını, onun örnek ahlakını öğrenmelerini ve bu değerleri hayatlarına taşımalarını amaçlayan yarışmanın ardından dereceye giren katılımcılara ödülleri takdim edildi.',
      'Programa; İstanbul Büyükşehir Belediyesi Meclis Üyesi ve Sultangazi Belediye Meclis Başkan Vekili Sayın Cemil Keskin ile Adıyaman Dernekler Federasyonu Başkanı Sayın Hüseyin Sevinçtekin katılım sağladı. Protokol üyelerinin ve davetlilerin katılımıyla gerçekleşen törende, gençlerin gösterdiği ilgi ve başarı memnuniyetle karşılandı.',
      'Programın sunuculuğunu Mehmet Gazi Kurtuluş üstlendi. Kurtuluş, tören boyunca program akışını yönlendirerek protokol konuşmalarına ve ödül takdimlerine eşlik etti.',
      'Yarışmada başarı göstererek ödül almaya hak kazanan kıymetli kardeşlerimizi gönülden tebrik ediyor; programa katılım sağlayarak bizleri onurlandıran Sayın Cemil Keskin\'e ve Sayın Hüseyin Sevinçtekin\'e teşekkür ediyoruz.',
      'Bu anlamlı organizasyonun gerçekleştirilmesinde emeği bulunan Sincik Gönüllüleri Derneği yönetimine, Gençlik Kollarına, gönüllülerimize ve katkı sunan herkese şükranlarımızı sunuyoruz.',
      'Peygamber Efendimizin (s.a.v.) hayatını ve güzel ahlakını genç nesillere aktarmayı amaçlayan çalışmalarımızın artarak devam etmesini temenni ediyoruz.'
    ],
    photos: [
      {image: 'images/22.webp', alt: 'Siyer-i Nebi Bilgi Yarışması 2026 Ödül Töreni’nde kürsüden sunum'},
      {image: 'images/23.webp', alt: 'Siyer-i Nebi Bilgi Yarışması 2026 Ödül Töreni salon görünümü'},
      {image: 'images/24.webp', alt: 'Siyer-i Nebi Bilgi Yarışması 2026 Ödül Töreni sonrası sahnede toplu fotoğraf'}
    ]
  },
  {
    title: 'Aslı Topalan’ın “Susmak Kimin Tarafı?” Sergisinde Sunuculuk Yaptım',
    date: '20 Aralık 2026',
    eventDate: '17 Aralık 2026',
    organization: 'İGÜ SATMER',
    categories: ['Kültür ve Sanat', 'Sunuculuk'],
    image: 'images/asli-topalan-sunum.webp',
    alt: 'Mehmet Gazi Kurtuluş, Aslı Topalan’ın sergisinin açılışında konuşurken',
    position: '50% 35%',
    article: true,
    excerpt: 'İstanbul Gelişim Üniversitesi’nde Aslı Topalan’ın “Susmak Kimin Tarafı?” sergisinin açılışını sundum.',
    paragraphs: [
      'İstanbul Gelişim Üniversitesi SATMER Kültür ve Sanat Etkinlikleri kapsamında düzenlenen Aslı Topalan’ın “Susmak Kimin Tarafı?” adlı sergisinde sunucu olarak görev almaktan mutluluk duydum.',
      'Eserlerinde Filistin’e yönelik duyarlılığı, insanî değerleri ve maneviyatı ön plana çıkaran değerli sanatçımıza farkındalık oluşturduğu için teşekkür ediyorum.',
      'Bu anlamlı sergiye katılımlarıyla değer katan İstanbul Gelişim Üniversitesi Rektörü Sayın Prof. Dr. Fevzi Rıfat Ortaç’a, İİSBF Dekanı Sayın Prof. Dr. Kenan Aydın’a, dekan yardımcılarımıza, TVNET Ana Haber Sunucusu Sayın Cüneyt Özdemir’e, TVNET Bülten Şefi Erkan Kaymaz’a ve siyaset bilimci Hüsamettin Aslan’a teşekkürlerimi sunuyorum.'
    ],
    photos: [
      {image: 'images/asli-topalan-acilis.webp', alt: 'Sergi açılışına katılan konuklarla toplu fotoğraf'},
      {image: 'images/asli-topalan-grup.webp', alt: 'Sergi salonunda Aslı Topalan’ın eserleri önünde grup fotoğrafı'}
    ]
  },
  {
    title: 'İbrahim Halil Yaşar’a Ziyaret',
    date: '19 Aralık 2026',
    organization: 'İstanbul Gelişim Üniversitesi',
    categories: ['Buluşma'],
    image: 'images/ibrahim-halil-yasar.webp',
    alt: 'Mehmet Gazi Kurtuluş ve Dr. Öğr. Üyesi İbrahim Halil Yaşar, İstanbul Gelişim Üniversitesi’nde',
    position: '50% 50%',
    article: true,
    excerpt: 'İstanbul Gelişim Üniversitesi Genel Sekreteri Dr. Öğr. Üyesi İbrahim Halil Yaşar’ı makamında ziyaret ettim.',
    paragraphs: [
      'İstanbul Gelişim Üniversitesi Genel Sekreteri Dr. Öğr. Üyesi İbrahim Halil Yaşar’ı makamında ziyaret ettim.',
      'İstanbul Gelişim Üniversitesi’nde gerçekleşen ziyarette, İbrahim Halil Yaşar ile bir araya geldik.',
      'Nazik kabulleri dolayısıyla Dr. Öğr. Üyesi İbrahim Halil Yaşar’a teşekkür ederim.'
    ]
  },
  {
    title: 'Adıyamanlılar Vakfı’nda Bakan Yardımcısı Ahmet Aydın ile Bir Araya Geldik',
    date: '19 Aralık 2026',
    organization: 'Adıyamanlılar Vakfı',
    categories: ['Buluşma'],
    image: 'images/ahmet-aydin.webp',
    alt: 'Adıyamanlılar Vakfı’nda Ahmet Aydın ve Mehmet Gazi Kurtuluş',
    position: '50% 14%',
    article: true,
    excerpt: 'Adıyamanlılar Vakfı’nda Sayın Ahmet Aydın ile sohbet etme fırsatı bulduk.',
    paragraphs: [
      'T.C. Çalışma ve Sosyal Güvenlik Bakan Yardımcısı, Adıyamanlı hemşehrimiz Sayın Ahmet Aydın ile Adıyamanlılar Vakfı’nda bir araya gelerek sohbet etme fırsatı bulduk.',
      'Adıyamanlılar Vakfı’nda gerçekleşen buluşmada, hemşehrimiz Ahmet Aydın ile bir araya gelmekten memnuniyet duydum. Samimi bir ortamda gerçekleşen görüşmede kendisiyle sohbet ederek çeşitli konularda fikir alışverişinde bulunduk.',
      'Memleketimiz Adıyaman\'ın ortak değerleri etrafında bir araya gelmenin ve hemşehrilik bağlarını güçlendirmenin önemini bir kez daha hissettiğimiz bu buluşma dolayısıyla Sayın Ahmet Aydın\'a nazik sohbetleri için teşekkür ediyorum.',
      'Hemşehrimiz Sayın Ahmet Aydın\'a çalışmalarında başarılar diliyorum.'
    ]
  },
  {
    title: 'Future Scope Uluslararası Kısa Film Festivali',
    date: '10–11 Aralık 2026',
    organization: 'İstanbul Gelişim Üniversitesi',
    categories: ['Kültür ve Sanat', 'Sunuculuk', 'Medya'],
    image: 'images/11.webp',
    archive: true,
    alt: 'İstanbul Gelişim Üniversitesi’nde kürsüden sunum',
    excerpt: 'İstanbul Gelişim Üniversitesi’nde iki gün süren kısa film festivalinin sunuculuğunu üstlendim.',
    role: 'Festival sunucusu'
  },
  {
    title: 'Köklerden Göklere: Hayallerimin Hür Kanatları',
    date: '7 Aralık 2026',
    organization: 'İstanbul Atlas Üniversitesi',
    categories: ['Sunuculuk'],
    image: 'images/17.webp',
    archive: true,
    alt: 'Konferans kürsüsünde sunum',
    excerpt: 'İstanbul Atlas Üniversitesi’nde Pilot Murat Özpala’nın katıldığı etkinliği sundum.',
    role: 'Etkinlik sunucusu'
  }
];