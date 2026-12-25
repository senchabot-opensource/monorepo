import type { en } from './en';

export const tr: typeof en = {
  common: {
    setup: {
      widgetUrlTip:
        "Daha önce bir widget oluşturduysan URL'sini buraya yapıştır. Ayarların geri yüklenir, istediğini değiştirebilirsin.",
      widgetUrlPlaceholder: "Düzenlemek için widget URL'sini yapıştır",
      widgetUrlInvalid: "Bu bir {name} URL'si değil.",
      sizeHint: ' (önerilen boyut: {width}×{height}).',
      guideTitle: 'Yayın Yazılımı Kurulumu (OBS, Streamlabs, XSplit vb.)',
      guideAddSource:
        'Yayın yazılımında (OBS Studio, Streamlabs Desktop, XSplit, vMix, Lightstream, PRISM Live Studio vb.) bir Tarayıcı Kaynağı ekle.',
      guidePaste: "Kopyaladığın URL'yi yapıştır.",
      testTitle: 'Dene:',
      color: 'Renk',
      titleLabel: 'Başlık',
    },
    freeBadge: '%100 Ücretsiz · Giriş Gerektirmez',
    freeOnlyBadge: '%100 Ücretsiz',
    copy: 'Kopyala',
    copied: 'Kopyalandı!',
    home: 'Anasayfa',
    watchTutorial: 'Kurulum Videosunu İzle',
    widgetUrl: 'Widget URL',
    toolUrl: 'Araç URL',
    channelPlaceholder: 'örn. kanalın',
    previewNoChannel: 'Önizleme oluşturmak için en az bir kanal gir.',
    browserSourceHint:
      "Bu URL'yi OBS Studio, Streamlabs Desktop, XSplit, vMix, Lightstream, PRISM Live Studio veya tarayıcı kaynağı destekleyen herhangi bir yazılımda Tarayıcı Kaynağı olarak yapıştır",
    themeToggle: 'Tema değiştir',
    languageToggle: 'Dil değiştir',
    moreInfo: 'Daha fazla bilgi',
    sectionChannel: 'Kanal',
    sectionAppearance: 'Görünüm',
    platforms: 'Platformlar',
    platformsTip:
      "Hangi platformu dinleyeceğini seç. Twitch ve Kick'te aynı anda yayın yapıyorsan ikisini birden seç.",
    platformBoth: 'İkisi',
    platformAll: 'Hepsi',
    twitchChannel: 'Twitch Kanalı',
    kickChannel: 'Kick Kanalı',
    channelTip: 'Kanal adını yaz ya da linkini yapıştır: twitch.tv/senchabot, senchabot olur.',
    kickDashName: 'Kick bu kanalın linkinde _ yerine - kullanıyor: {link}.',
    previewLoading: 'Önizleme yükleniyor…',
    previewZoom: 'Önizleme yakınlaştırma',
    previewDrag: 'Etrafa bakmak için sürükle',
    scrollMore: 'Devamı için aşağı kaydır',
    settingsSections: 'Ayar bölümleri',
    scrollTop: 'Başa dön',
    setupGuideTitle: 'Nasıl kurulur?',
    faqTitle: 'Sık sorulan sorular',
    moreWidgets: "Diğer widget'lar",
    filterWidgets: 'Widgetları kategoriye göre filtrele',
    filterShowing: '{total} widgettan {count} tanesi gösteriliyor',
    nextSteps: {
      title: 'Şimdi yayın programına ekle',
      addSource:
        "OBS Studio'da ya da tarayıcı kaynağı destekleyen başka bir programda yeni bir Tarayıcı Kaynağı ekle.",
      paste: 'Kopyaladığın adresi URL alanına yapıştır.',
      size: 'Genişliği {width}, yüksekliği {height} yap.',
      test: 'Çalıştığını görmek için adresi yeni sekmede aç',
      dismiss: 'Gizle',
    },
    siteName: 'Senchabot Extensions',
    homeLink: 'Senchabot Extensions ana sayfası',
    skipToContent: 'İçeriğe geç',
    newTab: '(yeni sekmede açılır)',
    nav: {
      label: 'Ana menü',
      menu: 'Menü',
      openMenu: 'Menüyü aç',
      closeMenu: 'Menüyü kapat',
      widgets: "Widget'lar",
      guides: 'Rehberler',
      presets: "Preset'ler",
      faq: 'SSS',
      senchabot: 'Senchabot',
      github: "GitHub'daki kaynak kodu",
      switchWidget: "Başka bir widget'a geç",
      breadcrumb: 'Sayfa yolu',
    },
    notFound: {
      title: 'Sayfa bulunamadı',
      text: 'Aradığın sayfa yok ya da taşınmış. Aşağıdan bir widget seç ya da ana sayfaya dön.',
      home: 'Ana sayfaya dön',
    },
    footer: {
      about:
        "Senchabot Extensions'ın açık kaynak Community Edition sürümü: Twitch ve Kick için ücretsiz overlay'ler ve yayın araçları. Giriş yok, indirme yok.",
      license: "GPL-3.0 lisanslı, kaynak kodu GitHub'da",
      social: 'Sosyal medyada Senchabot',
      guides: 'Rehberler',
      setupGuides: 'Kurulum rehberleri',
      presets: "Oyun preset'leri",
      faq: 'Sık sorulan sorular',
      changelog: 'Yenilikler',
      senchabotBot: 'Senchabot botu',
      docs: 'Dokümantasyon',
      discussions: 'GitHub Tartışmaları',
      reportBug: 'Hata bildir ya da widget iste',
      notAffiliated: 'Twitch veya Kick ile resmi bir bağlantımız yok.',
    },
  },
  cloud: {
    name: 'Bulut sürümü',
    notice: "Bu, Senchabot Extensions'ın Community Edition sürümü.",
    openPage: 'Bu sayfayı bulut sürümünde aç',
    openHome: 'Bulut sürümünü aç',
    widgets: {
      banHammer: {
        name: 'Ban Çekici',
        tagline: 'Bir mod birini banladığında ya da susturduğunda yayında bir çekiç iner.',
      },
      firstChatter: {
        name: 'İlk Mesaj Karşılama',
        tagline: 'Sohbete ilk kez yazan her izleyiciyi yayında adıyla karşılar.',
      },
      giftMenu: {
        name: 'Hediye Menüsü',
        tagline:
          'Hediye aboneliklerin karşılığında ne yapacağını gösteren menün; hediye geldikçe hediye edenin adıyla yanar.',
      },
      hypeMeter: {
        name: 'Hype Ölçer',
        tagline:
          "Abonelikler, hediyeler, cheer'lar ve raid'ler, hype sürdükçe seviye atlayan bir barı doldurur.",
      },
      tugOfWar: {
        name: 'Halat Çekme',
        tagline:
          'İki sohbet, abonelerin ve diğerleri ya da iki izleyici takımı birbirine karşı halat çeker.',
      },
      parachuteJump: {
        name: 'Paraşüt Atlayışı',
        tagline:
          'İzleyiciler !atla ya da !jump komutuyla paraşütle sahneye iner, hareketli platforma konmaya çalışır.',
      },
      supportGoal: {
        name: 'Destek Hedefi',
        tagline:
          "Aboneliklerin, Bits'in ve Kicks'in birlikte doldurduğu tek bir hedef barı. Neyin ne kadar sayılacağını sen belirlersin.",
      },
      commandRotator: {
        name: 'Komut Döngüsü',
        tagline: 'Sohbet komutlarını (!discord gibi) şık bir animasyonla ekranda sırayla göster.',
      },
      snowfall: {
        name: 'Kar Yağışı',
        tagline: 'Yağan, biriken, eriyen ve buza dönüşen kar, yanında bir yılbaşı ağacıyla.',
      },
      goalList: {
        name: 'Hedef Listesi',
        tagline:
          'Modlarının sohbetten tamamlandı diye işaretlediği abone, Bits, Kicks ve takipçi hedefleri.',
      },
      pomodoro: {
        name: 'Pomodoro Sayacı',
        tagline:
          'Ders ve co-working yayınları için kendiliğinden sırayla gelen odak turları ve molalar.',
      },
      clipReplay: {
        name: 'Klip Tekrarı',
        tagline: 'En iyi kliplerin döngüde: sohbet üç klipten sıradakini seçer.',
      },
    },
    guides: {
      multistream: {
        title: 'OBS, Streamlabs ve fazlası için ücretsiz multistream araçları',
        summary:
          "Çoklu yayın kurulumunda neler gerektiği, overlay'lerin hangi yayın programlarında çalıştığı, Twitch, Kick ve TikTok LIVE sohbetinin nasıl bir araya geldiği ve her aracın platformları.",
      },
      tiktok: {
        title: "TikTok LIVE chati, hediyeler ve takipler OBS overlay'lerinde nasıl gösterilir?",
        summary:
          "TikTok kanalını biyografine eklediğin bir kodla bağlamak, TikTok LIVE'ı okuyan overlay ve araçlar, hediye ve coin'lerin nasıl sayıldığı ve hiçbir şey görünmezse nelere bakacağın.",
      },
    },
  },
  widgets: {
    overlays: "Overlay'ler",
    tools: 'Araçlar',
    categories: {
      all: 'Tümü',
      chat: 'Sohbet',
      alerts: 'Uyarılar',
      goals: 'Hedefler ve zamanlayıcılar',
      interactive: 'Etkileşim',
      scene: 'Sahne',
      irl: 'IRL',
    },
    chatBox: {
      name: 'Sohbet Kutusu',
      tagline: "Twitch ve Kick sohbeti tek bir overlay'de, 7TV, BTTV ve FFZ emote'larıyla birlikte.",
    },
    emoteWall: {
      name: 'Emote Duvarı',
      tagline: "Sadece emote'tan oluşan sohbet mesajları ekranında uçuşur.",
    },
    subSprout: {
      name: 'Sub Sprout',
      tagline: 'Her yeni abonelikle biraz daha büyüyen bir yayın bitkisi.',
    },
    goal: {
      name: 'Abone Hedefi',
      tagline: 'Her abonelik ve hediye abonelikle dolan bir bar, hedefe ulaşınca üstüne kupa iner.',
    },
    followerGoal: {
      name: 'Takipçi Hedefi',
      tagline: 'Her yeni takipçiyle gerçek zamanlı dolan bir bar, hedefe ulaşınca üstüne kupa iner.',
    },
    frames: {
      name: 'Yayın Çerçeveleri',
      tagline: "Kameran, sohbetin ve yayın ekranın için preset'e göre çizilmiş hazır çerçeveler.",
    },
    countdown: {
      name: 'Yayın Geri Sayımı',
      tagline: 'Başlangıç, mola ve bitiş sahnelerin için süreye ya da saate göre bir geri sayım.',
    },
    subathon: {
      name: 'Subathon Timer',
      tagline:
        'Abonelik, hediye abonelik, Bits ve Kicks geldikçe uzayan bir geri sayım. Can barı, saat ya da halka.',
    },
    poll: {
      name: 'Sohbet Anketi',
      tagline: 'Sohbet numara yazarak oy verir, barlar canlı dolar, sonunda kazanan çıkar.',
    },
    streamAlerts: {
      name: 'Yayın Uyarıları',
      tagline:
        'Her abonelik, hediye abonelik, Bits, Kicks ve raid için sesli, animasyonlu bir uyarı.',
    },
    irlHud: {
      name: 'IRL HUD Overlay',
      tagline: "IRL yayınlar için oyun tarzı HUD: abonelik, hediye, cheer ve raid'ler para ekler, mini haritayla.",
    },
    counter: {
      name: 'Sayaç',
      tagline:
        'Yayınında galibiyetler, mağlubiyetler ya da istediğin her sayı. Modların sohbetten değiştirir.',
    },
    weather: {
      name: 'Hava Durumu',
      tagline: 'Seçtiğin her yerin canlı hava durumu: simge, sıcaklık ve tahmin.',
    },
    eventList: {
      name: 'Etkinlik Listesi',
      tagline:
        "İki sohbetten gelen son abonelikler, hediye abonelikler, Bits, Kicks ve raid'ler tek bir listede.",
    },
    credits: {
      name: 'Kapanış Jeneriği',
      tagline:
        "Twitch ve Kick'te abone olan, Bits ya da Kicks gönderen, raid atan ve sohbet eden herkes için film tarzı bir jenerik.",
    },
    queue: {
      name: 'İzleyici Sırası',
      tagline:
        'İzleyiciler seninle oynamak için !join yazarak sıraya girer, modların da onları !next ile oyuna çağırır.',
    },
    leaderboard: {
      name: 'Destekçi Sıralaması',
      tagline:
        "Twitch ve Kick'te en çok hediye ve cheer gönderenler ya da son gelen abonelik, hediye, cheer ve raid.",
    },
    lowerThird: {
      name: 'Alt Bant',
      tagline:
        'Yayınının köşesinde adını ve konuyu gösteren, satırları sırayla değişen animasyonlu bir bant.',
    },
    tasks: {
      name: 'Görev Listesi',
      tagline:
        'Co-working yayınları için görev listesi: sohbetin !task ile ekler, !done ile tamamlar.',
    },
    nowPlaying: {
      name: 'Şimdi Çalıyor',
      tagline: 'Dinlediğin şarkı, kapak görseliyle; Last.fm üzerinden.',
    },
    emoteCombo: {
      name: 'Emote Kombosu',
      tagline:
        "Sohbet aynı emote'u art arda atınca, büyük bir kombo sayacı kaç kişinin katıldığını gösterir.",
    },
    featured: {
      name: 'Öne Çıkan Mesaj',
      tagline: 'Twitch veya Kick sohbetinden bir izleyicinin mesajını ya da sorusunu ekrana çıkar.',
    },
    bitsGoal: {
      name: 'Bits & Kicks Hedefi',
      tagline: "Her Bits cheer'ı ve Kicks hediyesiyle dolan, sonunda kupa inen hedef barı.",
    },
    raffle: {
      name: 'Çekiliş',
      tagline: 'İzleyiciler !join gibi bir komutla katılır, kazananı sen çekersin.',
    },
    obsBridge: {
      name: 'OBS Bridge',
      tagline: "Sohbet komutlarıyla OBS'te sahne değiştir, yayını ve kaydı yönet.",
    },
    socials: {
      name: 'Sosyal Medya',
      tagline: 'Sosyal medya hesaplarını şık bir animasyonla ekranda sırayla göster.',
    },
    spinWheel: {
      name: 'Çark',
      tagline: 'İzleyiciler çarkı sohbetten !spin ile çevirir. Giriş gerekmez.',
    },
  },
  home: {
    queueFeatureJoin: 'İzleyiciler !join yazar',
    queueFeatureNext: 'Modlar !next ile sıradakini çağırır',
    queueFeatureBoth: 'Twitch ve Kick tek sırada',
    heroTitle: "Twitch ve Kick için ücretsiz yayın overlay'leri",
    heroLead:
      "Widget'ını canlı önizlemeyle ayarla, çıkan tek URL'yi OBS'e yapıştır. Hesap yok, filigran yok, kodu da açık kaynak.",
    browseWidgets: "Widget'lara göz at",
    viewOnGithub: "GitHub'da incele",
    trustLabel: 'Öne çıkanlar',
    trustFree: 'Ücretsiz',
    trustNoLogin: 'Giriş yok',
    trustOpenSource: 'Açık kaynak',
    trustPlatforms: 'Twitch + Kick',
    sceneLive: 'Canlı',
    sceneCaption: 'Örnek sohbetle çalışan canlı demo',
    demoTitle: '{name} demosu',
    worksWithTitle: 'Nerelerde çalışır',
    worksWithApps: 'Yayın programları',
    worksWithAppsText: 'OBS Studio ve tarayıcı kaynağı destekleyen diğer programlar',
    galleryTitle: 'Bir widget seç',
    galleryLead:
      'Her birinin canlı önizlemeli kendi ayar sayfası var. İndirmen gereken hiçbir şey yok.',
    overlaysLead: 'Sahneye ekledikten sonra kendi kendine çalışan tarayıcı kaynakları.',
    toolsLead: 'Yayın boyunca sayfadan ya da sohbetten senin yönettiğin araçlar.',
    presetPicks: {
      label: "Önizlemeleri bir preset'le göster",
      more: 'Daha fazla preset gör',
    },
    setUp: 'Ayarla',
    toolFeatures: 'Özellikler',
    raffleFeatureKeyword: '!join gibi katılım komutu',
    raffleFeatureSubs: 'Sadece aboneler, minimum ay şartıyla',
    raffleFeatureDuration: 'Çekilişten önce minimum süre',
    obsFeatureScenes: 'Sohbetten sahne değiştir',
    obsFeatureCommands: 'Komut adlarını sen belirle',
    obsFeatureLocal: 'Yerel obs-websocket bağlantısı',
    subathonFeatureChat: 'Sohbetten !subathon ile yönet',
    subathonFeaturePlatforms: 'Twitch ve Kick için ayrı süreler',
    subathonFeatureSaved: 'OBS kapansa da kalan süre korunur',
    pollFeatureVote: 'İzleyiciler numara yazarak oy verir',
    pollFeatureBoth: 'Twitch ve Kick oyları tek ankette',
    pollFeatureLate: 'Son saniye oyları gecikmeye rağmen sayılır',
    spinWheelFeatureOptions: 'Her satıra bir seçenek',
    spinWheelFeatureLocal: '!spin ile sohbetten çevirme',
    spinWheelFeatureHistory: 'Bekleme ekranda sayılır',
    pollSpotlight: {
      eyebrow: 'Yeni: Sohbet Anketi',
      title: 'Kararı sohbetin versin',
      lead: "Sohbetten !poll ile bir anket başlat, Twitch ve Kick'teki izleyiciler numara yazarak oy versin. Barlar yayında canlı dolar, süre bitince kazanan ekrana gelir.",
      pointVote:
        'İzleyiciler 2, !vote 2 ya da seçeneğin kendisini yazar. Her izleyici bir kez sayılır.',
      pointBoth: "Twitch ve Kick'ten gelen oylar aynı ankette toplanır.",
      pointLate:
        'İzleyiciler yayını biraz geriden izlese de son saniyelerde yazılan oylar sayılır.',
      pointMods: 'Anketi sen ve modların sohbetten yönetirsiniz. Bot yok, giriş yok.',
      setup: "Sohbet Anketi'ni kur",
      guide: 'Rehberi oku',
      chat: 'Sohbet',
      caption: 'Sahte izleyicilerin oy verdiği canlı demo',
    },
    visualScenes: 'Sahneler',
    howTitle: 'Nasıl çalışır?',
    howLead: 'Üç adım, hiçbirinde hesap açmak yok.',
    howStep1: 'Bir widget seç ve ayarlarını yap. Canlı önizleme her değişikliği anında gösterir.',
    howStep2: "Kanal adını yaz ve widget URL'sini kopyala.",
    howStep3:
      "OBS Studio'da bir Tarayıcı Kaynağı ekle, URL'yi yapıştır ve önerilen boyutu gir.",
    comboTitle: 'Birlikte daha iyi',
    comboLead:
      'Her widget ayrı bir tarayıcı kaynağı, yani bir sahneye istediğin kadarını koyabilirsin. Bazıları birbiri için yapıldı.',
    comboHudWeather:
      "Hava durumunun Tek Satır düzenine Modern HUD ya da Retro HUD stilini ver; HUD'la aynı görünür, kenarlardan da aynı uzaklıkta durur.",
    comboCountdownCredits:
      'Yayının sonunu geri sayımla say, sonra jenerik sahnesine geç: sahne yayına girer girmez jenerik akmaya başlar.',
    comboCountdownTasks:
      'Co-working yayınında herkesin görevlerinin yanında geri sayımla Pomodoro turları yap.',
    comboSizes: 'Her widget için Tarayıcı Kaynağı boyutları',
    trustTitle: 'Hesap yok, sürpriz yok',
    noLoginTitle: 'Giriş yok',
    noLoginText:
      "Widget'lar kanalının herkese açık sohbetini, giriş yapmamış bir izleyici gibi okur. Twitch ya da Kick hesabını hiçbir yere bağlamazsın.",
    noWatermarkTitle: 'Filigran yok',
    noWatermarkText:
      "Overlay'lerine logo ya da yazı eklenmez. Önizlemede ne görüyorsan yayında da o çıkar.",
    openSourceTitle: 'Açık kaynak',
    openSourceText:
      "Kodun tamamı GPL-3.0 lisansıyla GitHub'da. İnceleyebilir, fork'layabilir ya da düzeltme gönderebilirsin.",
    urlSettingsTitle: "Ayarların URL'de saklı",
    urlSettingsText:
      "Widget ayarları doğrudan URL'nin içine yazılır, bu yüzden onları tutacak bir hesaba gerek yok. URL'yi sakla, widget'ın hep elinde olsun.",
    senchabotTitle: "Senchabot'la tanış: her platformda yanında",
    senchabotText:
      "Bu widget'ları yapan ekip Senchabot'u da geliştiriyor. Twitch, Kick, YouTube, TikTok ve Discord'u tek bir Dashboard'dan yönetirsin: chat komutları, zamanlayıcılar ve coin ekonomisi, Discord sunucunda yayın duyuruları ve bütün chat'lerini bir araya getiren Yayın Yöneticisi. Bu anlattığımız bulut sürümü; Community Edition'da yalnızca Twitch ve Discord botları var.",
    senchabotCta: "senchabot.com'a git",
    communityTitle: 'Sen de dahil ol',
    communityLead: 'Proje açık kaynak ve destek olmanın birkaç kolay yolu var.',
    starTitle: "GitHub'da yıldız ver",
    starText: 'Yıldızlar, projenin daha fazla yayıncıya ulaşmasını sağlıyor.',
    starCount: '{count} yıldız',
    requestTitle: 'Widget iste',
    requestText: 'Yayının için bir şey mi eksik? Bir issue aç, neye ihtiyacın olduğunu yaz.',
    discordTitle: "Discord'a katıl",
    discordText: 'Soru sor, kurulumunu diğer yayıncılarla paylaş.',
    faqMore: 'Cevabını bulamadın mı?',
    faq1Q: 'Gerçekten ücretsiz mi?',
    faq1A:
      "Evet. Tüm widget'lar ve araçlar ücretsiz. Ücretli bir paket yok, overlay'lerine filigran da eklenmez. Proje açık kaynak ve Senchabot ekibi tarafından geliştiriliyor.",
    faq2Q: '"Giriş yok" tam olarak ne demek?',
    faq2A:
      "Hiçbir yere giriş yapmaz, Twitch ya da Kick hesabını bağlamazsın. Sadece kanal adını yazarsın, widget da o kanalın herkese açık sohbetini giriş yapmamış bir izleyici gibi anonim olarak okur. Yani sohbette herkesin görebildiğini görür, fazlasını değil. İstisna birkaç ekstra: takip uyarıları ve hedefleri, YouTube sohbeti ve Twitch klipleri Senchabot bağlantınla çalışır; o kurulum sayfalarını Senchabot Dashboard'dan açarsın.",
    faq3Q: 'Hangi yayın programlarıyla çalışır?',
    faq3A:
      "OBS Studio ve tarayıcı kaynağı destekleyen diğer programlarla. Widget URL'sini Tarayıcı Kaynağı olarak ekle ve kurulum sayfasında yazan boyutu kullan.",
    faq4Q: "Twitch ve Kick'i birlikte kullanabilir miyim?",
    faq4A:
      "Evet. Sohbet Kutusu, Emote Duvarı, Sub Sprout, Subathon Timer, Yayın Uyarıları, Abone Hedefi, Takipçi Hedefi, Sayaç, Etkinlik Listesi, Kapanış Jeneriği, İzleyici Sırası, Destekçi Sıralaması, Alt Bant, Görev Listesi, Hedef Listesi, Emote Kombosu, Ban Çekici, İlk Mesaj Karşılama, Hediye Menüsü, Hype Ölçer, Halat Çekme, Paraşüt Atlayışı, Öne Çıkan Mesaj, Bits & Kicks Hedefi, Destek Hedefi, Hava Durumu, Kar Yağışı, Sohbet Anketi, Yayın Geri Sayımı, Pomodoro Sayacı, IRL HUD Overlay, Klip Tekrarı ve Çark tek bir URL'de hem Twitch hem Kick kanalını alır. OBS Bridge da iki sohbeti aynı anda dinleyebilir. Çekiliş ise her seferinde tek bir platformda çalışır.",
    faq5Q: "Bir widget'ı sonradan nasıl değiştiririm?",
    faq5A:
      "Kurulum sayfasını aç, widget'ı istediğin gibi ayarla ve Tarayıcı Kaynağı'ndaki URL'yi yenisiyle değiştir. Sohbet Kutusu, Emote Duvarı, Sub Sprout, Subathon Timer, Yayın Uyarıları, Abone Hedefi, Takipçi Hedefi, Sayaç, Etkinlik Listesi, Kapanış Jeneriği, İzleyici Sırası, Destekçi Sıralaması, Alt Bant, Görev Listesi, Hedef Listesi, Emote Kombosu, Ban Çekici, İlk Mesaj Karşılama, Hediye Menüsü, Hype Ölçer, Halat Çekme, Paraşüt Atlayışı, Öne Çıkan Mesaj, Bits & Kicks Hedefi, Destek Hedefi, Şimdi Çalıyor, Sohbet Anketi, Yayın Çerçeveleri, Sosyal Medya, Komut Döngüsü, Yayın Geri Sayımı, Pomodoro Sayacı, IRL HUD Overlay, Hava Durumu, Kar Yağışı, Klip Tekrarı ve Çark mevcut bir URL'yi de açabilir: URL'yi kurulum sayfasına yapıştır, eski ayarların geri gelsin, sadece istediğini değiştir.",
    faq6Q: "Güncellemelerden sonra widget URL'm çalışmaya devam eder mi?",
    faq6A:
      'Evet. Güncellemelerde mevcut URL ayarları ve değerleri korunur, yani sahnendeki widget için yeni bir URL almana gerek kalmaz.',
  },
  chatWidget: {
    breadcrumb: 'Sohbet Kutusu Kurulumu',
    title: 'Sohbet Kutusu Kurulumu',
    intro:
      "Twitch ve Kick sohbetini tek bir overlay'de birleştiren çoklu sohbet widget'ı. 7TV emote'ları iki platformda da, BTTV ve FFZ emote'ları Twitch'te görünür, rozetler de gösterilir. Düzeni, yazı tipini ve animasyonu sen seçersin.",
    platformIndicator: 'Platform Göstergesi',
    platformName: 'Platform Adı',
    platformIcon: 'Platform Simgesi',
    platformHidden: 'Platformu Gizle',
    sectionMessages: 'Mesajlar',
    platformsTip:
      'Sohbeti hangi platformlardan alacağını seç. Hepsini seçersen Twitch, Kick ve YouTube mesajları tek akışta birleşir, tek platform seçersen sadece onun sohbeti gelir.',
    platformIndicatorTip:
      'İki platform birlikteyken her mesajın yanında nereden geldiğini gösterir: platform adı, simgesi ya da hiçbir şey.',
    orientationTip:
      'Dikeyde mesajlar alt alta dizilir, klasik sohbet kutusu gibi. Yatayda yan yana akar, ekranın altına şerit olarak koymak için ideal.',
    darkBackgroundTip:
      "Widget'ın arkasına yarı saydam siyah bir zemin koyar. Açık renkli sahnelerde yazıları okumayı kolaylaştırır.",
    emotesTip:
      "Seçtiğin sağlayıcıların emote'ları resim olarak görünür, seçmediklerin düz yazı kalır. 7TV hem Twitch hem Kick'te çalışır, BTTV ve FFZ sadece Twitch'te.",
    messageDurationTip:
      'Mesajlar bu süre dolunca kaybolur. "Süresiz" seçersen ekranda kalırlar, yeni gelenler eskileri yukarı iter.',
    hideBotsTip:
      'Nightbot, StreamElements, Fossabot, BotRix ve KickBot gibi bilinen botların, bir de Twitch\'te "Chat Bot", Kick\'te "Bot" rozeti olan hesapların mesajlarını gizler.',
    hideCommandsTip: '!discord veya !uptime gibi "!" ile başlayan mesajları gizler.',
    badgesTip: 'Kullanıcı adının yanında yayıncı, moderatör, VIP ve abone rozetlerini gösterir.',
    animationTip:
      'Yeni mesajın ekrana nasıl gireceğini belirler. Sohbet hızlandıkça animasyonlar otomatik olarak kısalır.',
    usernameFont: 'Kullanıcı Adı Fontu',
    messageFont: 'Mesaj Fontu',
    fontSystem: 'Sistem Varsayılanı',
    textShadow: 'Yazı Gölgesi',
    textShadowTip:
      "Kullanıcı adlarının ve mesajların arkasındaki koyu kenar. Güçlü, her harfin çevresine kontur çizer, açık renkli oyunlarda da sohbet okunur; Kapalı gölgeyi, preset'in kendi gölgesi dahil, kaldırır.",
    shadowNone: 'Kapalı',
    shadowNormal: 'Normal',
    shadowStrong: 'Güçlü',
    messageLayout: 'Mesaj Düzeni',
    layoutInline: 'Satır içi (Kullanıcı adı: mesaj)',
    layoutStacked: 'Üst üste (kullanıcı adı üstte)',
    layoutCard: 'Kart / Balon',
    layoutCompact: 'Kompakt (Twitch benzeri)',
    layoutPlain: 'Sade (Kullanıcı adı mesaj)',
    newMessageAnimation: 'Yeni Mesaj Animasyonu',
    animSlide: 'Sağdan kayarak gir + solma',
    animSlideLeft: 'Soldan kayarak gir + solma',
    animSmoothSlide: 'Sağdan yumuşakça kayarak gir',
    animSmoothSlideLeft: 'Soldan yumuşakça kayarak gir',
    animPop: 'Sağdan belirerek büyü / ölçeklen',
    animPopLeft: 'Soldan belirerek büyü / ölçeklen',
    animBounce: 'Sağdan zıplayarak gir',
    animBounceLeft: 'Soldan zıplayarak gir',
    animStagger: 'Sıralı (önce bilgi, sonra mesaj)',
    animFade: 'Solarak belir',
    animTyping: 'Daktilo gibi yaz',
    animNone: 'Animasyon yok',
    orientation: 'Yön',
    vertical: 'Dikey',
    horizontal: 'Yatay',
    fontSize: 'Yazı Boyutu (px)',
    darkBackground: 'Koyu Arka Plan',
    emotes: "Emote'lar",
    emotesNone: 'Kapalı',
    messageDuration: 'Mesaj Süresi',
    durationSeconds: '{count} sn',
    durationMinutes: '{count} dk',
    durationKeep: 'Süresiz',
    hideBots: 'Botları Gizle',
    hideCommands: 'Komutları Gizle',
    showBadges: 'Rozetleri Göster',
    showMessageTime: 'Mesaj Saatini Göster',
    backgroundOpacity: 'Arka Plan Saydamlığı',
    messageBackgroundBox: 'Mesaj Arka Plan Kutusu',
    messageBackgroundHint: 'Her mesaj kendi çerçeveli arka plan kutusunu alır.',
    chatBackground: 'Sohbet Arka Planı',
    chatBackgroundHint: 'Her mesajda ayrı kutu yerine tüm mesajların arkasında tek bir zemin.',
    platformAccent: 'Platform Renk Şeridi',
    platformAccentHint:
      'Her mesajın solundaki Twitch moru ya da Kick yeşili şerit, mesajın nereden geldiğini gösterir.',
    boldUsernames: 'Kalın Kullanıcı Adları',
    boldMessages: 'Kalın Mesajlar',
    highlights: 'Vurgular',
    highlightsTip:
      "Yayında ince renkli bir şeritle işaretlenecek mesajları seç. Yanıtların üstünde kime cevap verildiği görünür, Twitch etiketliler sadece Twitch'te var.",
    highlightMention: 'Seni etiketleyenler',
    highlightReply: 'Yanıtlanan mesaj',
    highlightFirstMessage: 'Sohbete ilk katılanlar',
    highlightAnnouncement: 'Duyurular',
    highlightHighlighted: 'Mesajımı Vurgula',
    highlightsAll: 'Hepsi',
    highlightsNone: 'Kapalı',
    announcement: 'Duyuru',
    firstMessage: 'Sohbete İlk Katılan',
    previewTitle: 'Widget Önizleme (Sohbet Kutusu)',
    previewIframeTitle: 'Sohbet Widget Önizleme',
    previewSpeed: 'Önizleme Sohbet Hızı',
    previewSpeedValue: '{rate} mesaj/sn',
    previewSpeedHint: "Sadece önizlemeyi etkiler, widget URL'si değişmez.",
    previewHint: 'Animasyonlu mesaj akışıyla canlı sohbet önizlemesi.',
    guideTitle: 'Yayın Yazılımı Sohbet Kutusu Kurulumu (OBS, Streamlabs, XSplit vb.)',
    guideStep1:
      'Yayın yazılımında (OBS Studio, Streamlabs Desktop, XSplit, vMix, Lightstream, PRISM Live Studio vb.) bir Tarayıcı Kaynağı ekle.',
    guideStep2: "Kopyaladığın çoklu sohbet widget URL'sini yapıştır.",
    guideStep3:
      "Genişlik ve yüksekliği sohbet kutusu overlay'inin istediğin boyutuna ayarla (örn. dikey için 400×600).",
    browserSourceHintSize: ' (önerilen boyut: sohbet kutusu için 400×600).',
    widgetUrlTip:
      "Daha önce bir widget oluşturduysan URL'sini buraya yapıştır. Ayarların geri yüklenir, istediğini değiştirebilirsin.",
    widgetUrlPlaceholder: "Düzenlemek için widget URL'sini yapıştır",
    widgetUrlInvalid: "Bu bir Sohbet Kutusu widget URL'si değil.",
    openReader: "Sohbet Okuyucu'yu Aç",
    openReaderHint:
      "Kendi sohbetini bir tarayıcı sekmesinde ya da OBS dock'unda oku. Bağlantı koparsa kendi kendine yeniden bağlanır, her kopmayı sohbete not düşer. Sayfayı yenilesen de geçmişin kaybolmaz.",
    youtubeChannel: 'YouTube Kanalı',
    youtubeConnectedTip: 'Senchabot Panelinden bağlı YouTube kanalı',
    youtubeMissingTip: 'Senchabot Paneli Araçlar bölümünden bağlı YouTube kanalı gerekli',
    youtubeConnectedPlaceholder: 'Senchabot ile bağlı',
    youtubeMissingPlaceholder: 'Etkinleştirmek için Panelde YouTube bağla',
    youtubeRequiredTitle: 'YouTube da istiyorsan YouTube kanalı gerekli',
    youtubeRequiredText:
      'YouTube canlı sohbeti için bağlı bir YouTube kanalı gerekir. Senchabot Panelinde YouTube hesabını bağla ve bu kurulumu Araçlar sayfasından açarak YouTube sohbetini etkinleştir.',
    youtubeConnectCta: 'Senchabot Panelinde YouTube bağla',
    youtubeIgnoreHint: 'Yalnızca Twitch ve Kick istiyorsan bunu görmezden gelebilirsin.',
    faq1Q: "Sohbet kutusunu kullanmak için Twitch veya Kick'e giriş yapmam gerekiyor mu?",
    faq1A:
      'Giriş gerekmez. Sohbet Kutusu, her iki platformun herkese açık sohbet akışlarını anonim olarak dinler.',
    faq2Q: "Bu çoklu sohbet widget'ı 7TV emote'larıyla çalışıyor mu?",
    faq2A:
      "Evet. 7TV kanal ve global emote'ları hem Twitch hem Kick mesajlarında görünür, BTTV ve FFZ emote'ları ise sadece Twitch mesajlarında. Üçü de varsayılan olarak açık, istediğini Emote'lar menüsünden kapatabilirsin.",
  },
  chatReader: {
    title: 'Sohbet Okuyucu',
    listLabel: 'Sohbet mesajları',
    noChannel: "Bu linkte kanal yok. Sohbet Okuyucu'yu Sohbet Kutusu kurulum sayfasından aç.",
    empty: '{channels} sohbetinde mesaj bekleniyor…',
    statusConnecting: 'Bağlanıyor',
    statusConnected: 'Bağlı',
    statusReconnecting: 'Yeniden bağlanıyor',
    notFound: 'Kanal bulunamadı',
    networkOffline: 'İnternetin kesik. Bağlantı gelir gelmez sohbet kendi kendine yeniden bağlanır.',
    retryIn: '{platform} sohbet bağlantısı koptu. {seconds} sn sonra tekrar denenecek.',
    retrying: '{platform} sohbet bağlantısı koptu. Şimdi tekrar deneniyor…',
    retryNow: 'Şimdi dene',
    fontSmaller: 'Yazıyı küçült',
    fontLarger: 'Yazıyı büyüt',
    timestamps: 'Mesaj saatlerini göster',
    clear: 'Geçmişi temizle',
    clearConfirm: 'Temizlemek için tekrar tıkla',
    deleted: '(silindi)',
    backToLive: 'Canlı sohbete dön',
    newMessage: '{count} yeni mesaj',
    newMessages: '{count} yeni mesaj',
    eventConnected: '{platform} sohbetine bağlanıldı: {channel}',
    eventDisconnected: '{platform} sohbet bağlantısı koptu',
    eventReconnected: '{duration} sonra {platform} sohbetine tekrar bağlanıldı',
    eventNetworkLost: 'İnternet bağlantısı koptu',
    eventNetworkBack: 'İnternet bağlantısı geri geldi',
    eventChatCleared: 'Bir moderatör {platform} sohbetini temizledi',
    eventResumed: 'Son ziyaretinden kalan mesajlar, son kayıt: {time}',
    durationSeconds: '{seconds} sn',
    durationMinutes: '{minutes} dk {seconds} sn',
    durationHours: '{hours} sa {minutes} dk',
  },
  obsBridge: {
    breadcrumb: 'OBS Bridge Kurulumu',
    title: 'OBS Bridge Kurulumu',
    intro:
      "Güvendiğin kişiler Twitch ya da Kick sohbetinden OBS sahneni değiştirsin, yayını ve kaydı başlatıp durdursun. Köprü bir tarayıcı sekmesinde ya da OBS dock'unda çalışır ve OBS'e doğrudan bağlanır.",
    sectionChannels: 'Kanallar',
    sectionUsers: 'Yetkili Kullanıcılar',
    usersLabel: 'Sohbetteki Kullanıcı Adları',
    usersTip:
      "Komutları sadece bu listedekiler çalıştırabilir. Liste boşsa kimse çalıştıramaz, sen bile. Twitch'te kanal URL'sinde geçen kullanıcı adıyla eşleştirilir.",
    usersEmpty: 'Henüz kimse yok, yani şu an kimse komut çalıştıramaz.',
    userPlatform: 'Platform',
    addUser: 'Ekle',
    userPlaceholder: 'kullanıcı adı',
    removeUser: 'Çıkar: {name}',
    assignUser: '{name} için {platform} seç',
    pickPlatformWarning:
      'Twitch ve Kick ikisi de bağlı, sarı görünen her isim için bir platform seç. Seçene kadar komut çalıştıramazlar.',
    sectionCommands: 'Komutlar',
    commandsHint:
      'Mesajın tamamı komutla aynı olmalı, büyük küçük harf fark etmez. Boş bıraktığın alan varsayılanı kullanır.',
    label: {
      cmdScene: 'Sahne Değiştir',
      cmdBrb: 'BRB Sahnesi',
      cmdBack: 'Ana Sahneye Dön',
      cmdStartStream: 'Yayını Başlat',
      cmdStopStream: 'Yayını Durdur',
      cmdStartRecord: 'Kaydı Başlat',
      cmdStopRecord: 'Kaydı Durdur',
    },
    action: {
      cmdScene: 'Adını yazdığın sahneye geçer, örneğin {example}',
      cmdBrb: 'BRB sahnene geçer',
      cmdBack: 'Ana sahnene geri döner',
      cmdStartStream: 'Yayını başlatır',
      cmdStopStream: 'Yayını bitirir',
      cmdStartRecord: 'Kaydı başlatır',
      cmdStopRecord: 'Kaydı durdurur',
    },
    sceneArg: '<ad>',
    sceneTip:
      'Komutu, bir boşluk ve sahne adını yaz, örneğin !scene Gaming. Adı birebir tutan sahne önce gelir, yoksa adında bu yazı geçen ilk sahneye geçer.',
    brbTip:
      'Araç sayfasında seçtiğin BRB sahnesine geçer. Varsayılanında ! yok, yani listedeki biri sadece brb yazsa bile sahne değişir.',
    backTip: 'Araç sayfasında seçtiğin Ana sahneye döner. brb gibi bunda da varsayılan olarak ! yok.',
    sectionConnection: 'OBS Bağlantısı',
    wsUrl: 'WebSocket URL',
    wsUrlTip:
      'Sadece OBS başka bir bilgisayardaysa ya da portu değiştirdiysen gerekir. Boş bırakırsan ws://127.0.0.1:4455 kullanılır.',
    wsUrlPlaceholder: 'ws://127.0.0.1:4455 (varsayılan)',
    wsPassword: 'WebSocket Şifresi',
    wsPasswordTip:
      "OBS'te Araçlar → WebSocket Sunucu Ayarları → Bağlanma Bilgilerini Göster yolunda bulursun. Şifre araç URL'sine yazılır, o linki de şifre gibi sakla.",
    wsPasswordPlaceholder: 'Şifre yoksa boş bırak',
    previewTitle: 'Araç Önizleme',
    previewIframeTitle: 'OBS Bridge Önizleme',
    summaryNotListening: '{platform} kanalı girilmediği için {names} şimdilik komut çalıştıramaz.',
    summaryNoChannel: 'Henüz kanal yok. Önce bir Twitch ya da Kick kanalı gir.',
    openTool: 'Aracı Aç',
    openToolHint: "Canlı köprüyü yeni sekmede açar. Açılır açılmaz OBS'e ve sohbetine bağlanır.",
    toolUrlTip: 'İçinde OBS şifren var, onu da şifre gibi sakla. Kimseyle paylaşma, yayında gösterme.',
    toolUrlHint:
      "Bir tarayıcı sekmesinde ya da OBS'teki bir Özel Tarayıcı Yuvası'nda aç, yayın boyunca açık kalsın.",
    nextOpen: "Bir tarayıcı sekmesinde aç ya da OBS'te bir Özel Tarayıcı Yuvası'na yapıştır.",
    nextKeepOpen: 'Orada Ana ve BRB sahneni seç, yayın boyunca sayfayı açık tut.',
    guideStep1:
      "OBS'te Araçlar → WebSocket Sunucu Ayarları'nı aç, WebSocket sunucusunu etkinleştir ve Bağlanma Bilgilerini Göster'den şifreyi kopyala.",
    guideStep2:
      "Kanalını, komut çalıştırabilecek kişileri ve şifreyi gir, sonra araç URL'sini kopyala.",
    guideStep3:
      "URL'yi bir tarayıcı sekmesinde ya da OBS'teki bir Özel Tarayıcı Yuvası'nda aç, Ana ve BRB sahneni seç.",
    guideStep4:
      "Dock kullanıyorsan sahneleri seçtikten sonra Güncel URL'yi Kopyala'ya bas ve dock'a yapıştır. Dock, ilk eklendiği URL'yi açmaya devam eder.",
    faq1Q: '!scene sohbet komutu nasıl çalışır?',
    faq1A:
      'Listendeki biri komutu, bir boşluk ve sahne adını yazar, örneğin !scene Gaming. OBS Bridge önce adı birebir tutan sahneyi arar, büyük küçük harfe bakmaz. Bulamazsa adında o yazı geçen ilk sahneye geçer.',
    faq2Q: 'OBS WebSocket şifrem güvende mi?',
    faq2A:
      "OBS bağlantısı doğrudan tarayıcından OBS'e gider. Ama şifre araç URL'sinde kayıtlı, bu URL'yi açtığında sayfa extensions.senchabot.com'dan yüklenir ve şifre de adresle birlikte oraya gider. O yüzden linki şifre gibi sakla. Kimseyle paylaşma, yayında gösterme.",
    faq3Q: "Seçtiğim sahneler OBS dock'unda neden kayboldu?",
    faq3A:
      "Sahne seçimleri ve kullanıcı değişiklikleri araç sayfasının URL'sine kaydedilir. Tarayıcı sekmesinde sayfayı yer imlerine eklersen kalırlar, ama OBS dock'u her zaman ilk eklendiği URL'yi açar. Araç sayfasındaki Güncel URL'yi Kopyala'ya bas ve yeni URL'yi dock'a yapıştır.",
    tool: {
      title: 'OBS Bridge',
      connectionsTitle: 'Bağlantılar',
      status: {
        connecting: 'Bağlanıyor',
        connected: 'Bağlı',
        failed: 'Bağlanamadı',
        disconnected: 'Bağlantı koptu',
      },
      obsConnecting: '{url} adresine bağlanılıyor…',
      obsConnected: '{url} · {time} itibarıyla bağlı',
      obsUnreachable:
        "{url} adresinden cevap gelmedi. OBS açık mı, Araçlar → WebSocket Sunucu Ayarları'nda sunucu etkin mi?",
      obsWrongPassword:
        "OBS şifreyi kabul etmedi. URL'deki şifre, OBS'in WebSocket şifresiyle aynı olmalı.",
      obsNeedsPassword:
        "OBS bir şifre istiyor ama bu URL'de şifre yok. Kurulum sayfasında WebSocket şifresini girip yeni URL'yi kullan.",
      obsRefused: 'OBS bağlantıyı kabul etmedi: {reason}',
      obsClosed: 'OBS ile bağlantı koptu. OBS kapanmış ya da WebSocket sunucusu durmuş olabilir.',
      retryIn: '{seconds} sn sonra {attempt}. kez denenecek',
      retrying: 'Tekrar deneniyor…',
      retryNow: 'Şimdi dene',
      chat: {
        connecting: 'Bağlanıyor',
        connected: 'Dinleniyor',
        reconnecting: 'Bağlantı koptu',
      },
      chatRetryIn: '{seconds} sn sonra tekrar bağlanacak',
      chatNotFound: 'Bulunamadı',
      kickNotFound: 'Kick\'te "{channel}" adında bir kanal bulunamadı. Kanal adını kontrol et.',
      activityTitle: 'Son Komutlar',
      activityEmpty: 'Henüz komut gelmedi. Yetkili biri sohbete bir komut yazınca burada görünür.',
      activityScene: '{scene} sahnesine geçildi',
      activityStartStream: 'Yayın başlatıldı',
      activityStopStream: 'Yayın durduruldu',
      activityStartRecord: 'Kayıt başlatıldı',
      activityStopRecord: 'Kayıt durduruldu',
      activityNoScene: '"{query}" ile eşleşen bir sahne yok',
      activityOffline: 'OBS bağlı olmadığı için çalışmadı',
      activityFailed: 'OBS hata verdi: {message}',
      scenesTitle: 'Sahneler',
      scenes: 'Sahneler ({count})',
      fetchingScenes: 'Sahne listesi alınıyor…',
      scenesOffline: 'Sahne listesi OBS bağlanınca görünür.',
      mainScene: 'Ana Sahne',
      brbScene: 'BRB Sahnesi',
      notSelected: 'Seçilmedi',
      main: 'Ana',
      brb: 'BRB',
      setMain: '{scene} Ana sahne olsun',
      setBrb: '{scene} BRB sahnesi olsun',
      assignMainBrbWarning:
        'Aşağıdan bir Ana ve bir BRB sahnesi seç, yoksa {brb} ve {back} nereye geçeceğini bilemez.',
      assignMainWarning: 'Aşağıdan bir Ana sahne seç, yoksa {back} nereye döneceğini bilemez.',
      assignBrbWarning: 'Aşağıdan bir BRB sahnesi seç, yoksa {brb} nereye geçeceğini bilemez.',
      sceneHint:
        'Atamak için sahnenin yanındaki Ana ya da BRB düğmesine bas. Diğer sahnelere {command} ile geçilir.',
      usersCount: 'Yetkili Kullanıcılar ({count})',
      copyUrl: "Güncel URL'yi Kopyala",
      copyUrlHint:
        "Sahne seçimleri ve kullanıcı değişiklikleri bu sayfanın URL'sine kaydedilir. OBS dock'u ilk eklendiği URL'yi açmaya devam eder, kopyaladığın yeni URL'yi dock ayarlarına yapıştır.",
      copyUrlManual: "Kopyalanamadı. Aşağıdaki URL'yi seçip kendin kopyala.",
      commands: 'Sohbet Komutları',
      footer: 'Yayın boyunca bu sayfayı açık tut. Kapanınca köprü de durur.',
    },
  },
  subSprout: {
    breadcrumb: 'Sub Sprout Kurulumu',
    title: 'Sub Sprout Kurulumu',
    intro:
      "Twitch veya Kick'te her yeni abonelikle seviye atlayan özelleştirilebilir abone hedefi bitkisi overlay'i.",
    sectionPlant: 'Bitki',
    plantVariety: 'Bitki Çeşidi',
    plantVarietyTip:
      'Her abonelik bitkiyi bir aşama büyütür. Aşama sayısı arttıkça bitkinin tamamen büyümesi için daha çok abone gerekir.',
    stagesSuffix: '{stages} aşama',
    selectionMode: 'Bitki Değişimi',
    selectionModeTip:
      "Son aşamadan sonra bitki baştan başlar: aynı bitki, listedeki sıradaki ya da rastgele başka bir bitki. Sırayla ve Rastgele, Sarmaşık'ı hiç seçmez.",
    fixed: 'Aynı Bitki',
    cycle: 'Sırayla',
    random: 'Rastgele',
    wateringEffect: 'Sulama Efekti',
    wateringEffectTip:
      "Bitki her büyüdüğünde kısa bir yağmur ya da parıltı animasyonu oynar. Sarmaşık'ta görünmez.",
    showSubCountEffect: 'Abone Sayısını Göster',
    subCountTip: "Aynı anda kaç abonelik geldiğini gösterir, örneğin 5'li hediye paketinde x5.",
    showPotLabel: 'Aşamayı Saksıda Göster',
    potLabelTip: "Saksının üstüne aşamayı yazar, örneğin 3/10. Sarmaşık'ta görünmez.",
    previewTitle: 'Abone Hedefi Bitkisi Önizleme',
    previewIframeTitle: 'Sub Sprout Önizleme',
    previewSpeed: 'Önizleme Büyüme Hızı',
    previewSpeedValue: '{rate}×',
    previewHint:
      'Önizleme sahte aboneliklerle büyür. Yayında ise bitkin kanalına gelen abonelik, yenileme ve hediye aboneliklerle büyür. Twitch Prime abonelikleri de sayılır.',
    widgetUrlTip:
      "Daha önce bir widget oluşturduysan URL'sini buraya yapıştır. Ayarların geri yüklenir, istediğini değiştirebilirsin.",
    widgetUrlPlaceholder: "Düzenlemek için widget URL'sini yapıştır",
    widgetUrlInvalid: "Bu bir Sub Sprout widget URL'si değil.",
    browserSourceHintSize: ' (önerilen boyut: 800×600).',
    guideTitle: 'Yayın Yazılımı Kurulumu (OBS, Streamlabs, XSplit vb.)',
    guideStep1:
      'Yayın yazılımında (OBS Studio, Streamlabs Desktop, XSplit, vMix, Lightstream, PRISM Live Studio vb.) bir Tarayıcı Kaynağı ekle.',
    guideStep2: "Kopyaladığın abone hedefi bitkisi URL'sini yapıştır.",
    guideStep3: 'Genişliği 800 ve yüksekliği 600 olarak ayarla.',
    guideStep4:
      'Yayıncılar ve moderatörler büyümeyi elle tetiklemek için sohbette !grow, bitkiyi baştan başlatmak için !grow reset yazabilir.',
    faq1Q: 'Abone hedefi bitkisini kullanmak için giriş yapmam gerekiyor mu?',
    faq1A:
      'Kayıt veya OAuth girişi gerekmez. Sub Sprout, herkese açık sohbet olay dinleyicileri aracılığıyla anonim olarak bağlanır.',
    faq2Q: 'Abone hedefi bitkisi tam büyüklüğe ulaştığında ne olur?',
    faq2A:
      'Bitki tamamen büyüdükten sonra gelen ilk abonelik, Bitki Değişimi ayarına göre bitkiyi baştan başlatır: aynı bitki, sıradaki çeşit ya da rastgele biri.',
    faq3Q: 'Tarayıcı Kaynağı yenilenince bitki baştan mı başlıyor?',
    faq3A:
      "Hayır. Bitki OBS'in içinde kayıtlı, yenilemede, sahne değişiminde ve sonraki yayında kaldığı aşamadan devam ediyor. Baştan başlatmak için bir modun sohbete !grow reset yazması yeterli.",
  },
  subathon: {
    breadcrumb: 'Subathon Timer Kurulumu',
    title: 'Subathon Timer Kurulumu',
    intro:
      "Twitch ve Kick için subathon sayacı. Geriye doğru sayar, gelen her abonelik, hediye abonelik, Bits cheer'ı ya da Kicks hediyesi süreyi uzatır. Sayacı sıfıra doğru eriyen oyun tarzı bir can barı, büyük bir saat ya da halka olarak göster, hangisinin ne kadar süre ekleyeceğine de sen karar ver.",
    style: 'Stil',
    styleTip:
      "Can Barı, oyundaki bir karakterin canı gibi %100'den sıfıra iner. İnce Bar, başlığı ve saati daha ince bir barın içine yerleştirir. Saat süreyi büyük rakamlarla gösterir. Halka ise giderek boşalan bir çemberdir.",
    styleBar: 'Can Barı',
    styleThin: 'İnce Bar',
    styleClock: 'Saat',
    styleRing: 'Halka',
    color: 'Renk',
    colorTip:
      'Can, süre azaldıkça yeşilden sarıya, sonra kırmızıya döner. Diğer renkler hep aynı kalır.',
    colors: {
      hp: 'Can (yeşilden kırmızıya)',
      green: 'Yeşil',
      purple: 'Mor',
      red: 'Kırmızı',
      gold: 'Altın',
      cyan: 'Turkuaz',
      pink: 'Pembe',
    },
    titleLabel: 'Başlık',
    titleTip: 'Sayacın yanında görünür. Başlık istemiyorsan boş bırak.',
    titlePlaceholder: 'Başlık yok',
    iconLabel: 'Sayaç İkonu',
    iconTip: 'Kalp yerine sayaç için bir emoji, örneğin ❤️. Boş bırakırsan kalp kullanılır.',
    iconPlaceholder: 'Kalp',
    emoteLabel: 'Kanal Emote',
    emoteTip:
      "Sayaç, yukarıdaki ikon kutusu yerine bu emote'u gösterir. Her kanalın abone emoteları ile kendi 7TV, BTTV ve FFZ setleri listelenir, genel ya da paylaşılan havuzlar listelenmez.",
    showPercent: 'Yüzdeyi Göster',
    showPercentTip:
      "Sayacın ne kadar dolu olduğunu gösterir. %100, sayacın şimdiye kadar ulaştığı en uzun süre demek, yani yüzde hiçbir zaman 100'ü geçmez.",
    showPops: 'Eklenen Süreyi Göster',
    showPopsTip:
      'Her süre eklendiğinde izleyicinin adıyla birlikte +1:00 gibi bir yazı yukarı süzülür.',
    addedFormat: 'Eklenen Süre Yazımı',
    addedFormatTip:
      'Zamanlayıcının eklenen süreyi, yükselen sayılarda ve her etkinliğin eklediği sürelerin listesinde nasıl yazdığı. Saniye seçiliyken de tam dakikalar ve saatler +5 dk ve +1 sa olarak yazılır.',
    addedSeconds: '+71 sn',
    sectionTimer: 'Sayaç',
    startTime: 'Başlangıç Süresi',
    startTimeTip:
      "Sayacın başladığı süre. Sadece yeni bir subathon'da geçerli olur: yeni değerle baştan başlamak için sohbete !subathon reset yaz.",
    maxTime: 'Süre Sınırı',
    maxTimeTip: 'Sayaç bundan fazla süre tutmaz. Sınırı aşacak kısım eklenmez.',
    maxTimeOff: 'Sınırsız',
    startMode: 'Başlatma',
    startModeTip:
      "Komutla başlatırsan sayaç, sen ya da bir mod sohbete komutu yazana kadar duraklatılmış bekler. Hemen seçeneği sayacı overlay OBS'te yüklenir yüklenmez başlatır.",
    startCommand: '{command} ile',
    startAuto: 'Hemen',
    sectionValues: 'Eklenen Süre',
    valuesHint: 'Birini kapatmak için 0 yap. Twitch Prime aboneliği Tier 1 abonelik sayılır.',
    dynamicRates: 'Oranları kalan süreye göre ayarla',
    dynamicRatesTip: 'Saatte yeterli süre kaldığında ikinci bir oran seti kullanır.',
    shiftAt: 'Eşik',
    shiftAtTip: 'Kalan süre bu değerde ya da üzerindeyken ikinci oran seti kullanılır.',
    tier2Rates: 'Süre eşiğin üzerinde olduğunda',
    perSub: 'Abonelik Başına',
    perSubTip: "Her yeni abonelik ve yenileme. Twitch'te bu Tier 1 ya da Prime abonelik demek.",
    perSubKickTip: 'Her yeni abonelik ve yenileme.',
    perGift: 'Hediye Abonelik Başına',
    perGiftTip:
      "Hediyedeki her abonelik ayrı sayılır, yani 5'li bir hediye bu süreyi beş kez ekler.",
    perBits: '500 Bits Başına',
    perBitsTip:
      'Yaklaşık bir abonelik fiyatı. Diğer miktarlar oranına göre ekler, yani 100 Bits bu sürenin beşte birini ekler.',
    perKicks: '500 Kicks Başına',
    perKicksTip: 'Diğer miktarlar oranına göre ekler, yani 100 Kicks bu sürenin beşte birini ekler.',
    showRates: 'Sayaçta Göster',
    showRatesTip:
      "Bir aboneliğin, hediye aboneliğin ve 500 Bits ya da Kicks'in ne kadar süre eklediğini sayaçta listeler, böylece izleyiciler aboneliklerinin kaç dakika eklediğini bilir. 0 yaptıkların gösterilmez. Twitch ve Kick değerleri farklıysa sırayla gösterilir.",
    ratesLanguage: 'Sayaç Dili',
    ratesLanguageTip:
      "Listedeki kelimelerin dili, örneğin \"Hediye Sub\" ve \"dk\". Bu seçim URL'de saklanır, OBS hangi dilde açılırsa açılsın değişmez.",
    rateSub: 'Sub',
    rateGift: 'Hediye Sub',
    rateBits: '{amount} Bits',
    rateKicks: '{amount} Kicks',
    rateBitsKicks: '{amount} Bits/Kicks',
    tiers: 'Tier 2 ve 3 Daha Çok Sayılır',
    tiersTip:
      "Twitch'te Tier 2 abonelik 2, Tier 3 abonelik 5 abonelik kadar süre ekler, fiyatlarıyla orantılı.",
    unitHours: 'sa',
    unitMinutes: 'dk',
    unitSeconds: 'sn',
    sectionCommands: 'Sohbet Komutları',
    commandsIntro: 'Sayacı sen ve modların Twitch ya da Kick sohbetinden yönetirsiniz.',
    cmdStart: 'Sayacı başlatır ya da devam ettirir',
    cmdPause: 'Sayacı duraklatır',
    cmdAdd: 'Süre ekler',
    cmdRemove: 'Süreden düşer',
    cmdSet: 'Kalan süreyi ayarlar',
    cmdReset: 'Başlangıç süresiyle baştan başlatır',
    commandsDurations:
      'Her süre olur: 57m, 2h15m, 45s ya da 1:30:00 gibi. Sadece sayı yazarsan dakika sayılır.',
    previewTitle: 'Subathon Timer Önizleme',
    previewIframeTitle: 'Subathon Timer Önizleme',
    previewHint:
      "Önizlemede sahte abonelikler, hediyeler ve cheer'lar gelir. Yayında sayaç gerçek zamanlı işler, süreyi sadece kendi sohbetin ekler.",
    previewSpeed: 'Önizleme Hızı',
    previewSpeedTip: "1× gerçek zaman. 60×'te bir saatlik sayaç yaklaşık bir dakikada biter.",
    previewSpeedValue: '{rate}×',
    testTitle: 'Dene:',
    testViewer: 'Sen',
    testSub: '+1 Abone',
    testGift: '+5 Hediye',
    testBits: '+500 Bits/Kicks',
    testRemove: '−10 dk',
    testPause: 'Duraklat / Devam',
    testReset: 'Sıfırla',
    widgetUrlTip:
      "Daha önce bir widget oluşturduysan URL'sini buraya yapıştır. Ayarların geri yüklenir, istediğini değiştirebilirsin.",
    widgetUrlPlaceholder: "Düzenlemek için widget URL'sini yapıştır",
    widgetUrlInvalid: "Bu bir Subathon Timer URL'si değil.",
    browserSourceHintSize: ' (önerilen boyut: 800×300).',
    guideTitle: 'Yayın Yazılımı Kurulumu (OBS, Streamlabs, XSplit vb.)',
    guideStep1:
      'Yayın yazılımında (OBS Studio, Streamlabs Desktop, XSplit, vMix, Lightstream, PRISM Live Studio vb.) bir Tarayıcı Kaynağı ekle.',
    guideStep2: "Kopyaladığın subathon sayacı URL'sini yapıştır.",
    guideStep3: 'Genişliği 800 ve yüksekliği 300 olarak ayarla.',
    guideStep4:
      'Yayına geçince sohbete !subathon start yaz. Modlar da süre ekleyip çıkarabilir ya da sayacı duraklatabilir.',
    faq1Q: 'OBS kapanırsa ya da Tarayıcı Kaynağı yenilenirse ne olur?',
    faq1A:
      "Sayaç OBS'in içinde kayıtlı, bu yüzden kaldığı yerden geri gelir. OBS kapalıyken de geri sayım durmaz, gerçek bir saat gibi işlemeye devam eder. Kapalıyken gelen abonelikleri göremez, onları bir mod !subathon add ile ekleyebilir.",
    faq2Q: 'Sayaç sıfıra ulaşınca ne olur?',
    faq2A:
      'Sayaç sıfırda durur, can barında K.O. yazar. Yeni abonelikler artık süre eklemez. Bir mod !subathon add ya da !subathon set ile sayacı geri getirebilir, !subathon reset ile de yenisini başlatabilir.',
    faq3Q: "Yeni subathon'u nasıl başlatırım, başlangıç süresini nasıl değiştiririm?",
    faq3A:
      "Sohbete !subathon reset yaz. Sayaç, URL'sindeki başlangıç süresine döner. Sayaç henüz hiç başlamadıysa URL'deki yeni başlangıç süresi kendiliğinden uygulanır.",
    faq4Q: 'Giriş yapmam ya da hesabımı bağlamam gerekiyor mu?',
    faq4A:
      'Hayır. Sayaç abonelik, hediye, Bits, Kicks ve mod komutlarını herkese açık Twitch ve Kick sohbetinden okur, tıpkı giriş yapmamış bir izleyicinin gördüğü gibi.',
    faq5Q: 'Twitch Prime abonelikleri süre ekler mi?',
    faq5A:
      "Evet. Prime aboneliği Tier 1 abonelik sayılır ve Abonelik Başına süreyi ekler. Twitch'te yenileme, Prime da olsa ücretli de olsa, izleyici bunu sohbette paylaştığında sayılır.",
  },
  goal: {
    breadcrumb: 'Abone Hedefi Kurulumu',
    title: 'Abone Hedefi Kurulumu',
    intro:
      'Twitch ve Kick için abone hedefi barı. İki sohbetten gelen her yeni abonelik, yenileme ve hediye abonelik bara 1 ekler, hedefe ulaşınca barın üstüne bir kupa iner. Sayının nereden başlayacağını ve hedefi sen belirle, modların da sayıyı sohbetten düzeltebilir.',
    sectionGoal: 'Hedef',
    start: 'Başlangıç Sayısı',
    startTip:
      'Sayının başlayacağı yer: yayıncı panelindeki abone sayın ya da sadece bu yayını saymak için 0. Sonradan değiştirirsen sayı yeni değerden baştan başlar.',
    target: 'Hedef',
    targetTip: 'Bar bu sayıda dolar. Sayı hedefi geçince de artmaya devam eder.',
    countsHint:
      'Prime ya da hangi tier olursa olsun, her abonelik ve yenileme 1 ekler. Hediyede içindeki her abonelik için 1 eklenir.',
    end: 'Tamamlanınca',
    ends: {
      stay: 'Ekranda kalsın',
      hide: 'Gizlensin',
    },
    endTip: 'Hedefe ulaşıldığında ekranda ne kalacağı.',
    endHold: 'Gizlenme Süresi',
    endHoldTip: 'Tamamlanan hedefin ekranda ne kadar kalacağı. Sıfır olursa ulaşılır ulaşılmaz gizlenir.',
    endHoldOff: 'Hedefe ulaşılır ulaşılmaz gizlenir.',
    unitMinutes: 'dk',
    unitSeconds: 'sn',
    style: 'Stil',
    styleTip:
      'Bar hedef başlığını ve sayıyı barın üstünde gösterir. İnce Bar başlığı ve sayıyı doğrudan daha ince bir barın içine yerleştirir.',
    styleBar: 'Bar',
    styleThin: 'İnce Bar',
    color: 'Renk',
    titleLabel: 'Başlık',
    titleTip: 'Barın üstünde görünür. Başlık istemiyorsan boş bırak.',
    titlePlaceholder: 'Başlık yok',
    iconLabel: 'Hedef İkonu',
    iconTip:
      'Yıldız yerine hedef için bir emoji, örneğin ⭐. Boş bırakırsan yıldız kullanılır.',
    iconPlaceholder: 'Yıldız',
    emoteLabel: 'Kanal Emote',
    emoteTip:
      "Hedef, yukarıdaki ikon kutusu yerine bu emote'u gösterir. Her kanalın abone emoteları ile kendi 7TV, BTTV ve FFZ setleri listelenir, genel ya da paylaşılan havuzlar listelenmez.",
    showPops: 'Yeni Aboneleri Göster',
    showPopsTip:
      "Her abonelikte izleyicinin adıyla birlikte +1, 5'li bir hediyede +5 yazısı yukarı süzülür.",
    sectionCommands: 'Sohbet Komutları',
    commandsIntro:
      'Sayıyı sen ve modların Twitch ya da Kick sohbetinden düzeltebilirsiniz, örneğin OBS kapalıyken gelen abonelikleri eklemek için.',
    cmdAdd: 'Sayıya abone ekler, miktarı yazmazsan 1 ekler',
    cmdRemove: 'Sayıdan abone düşer, miktarı yazmazsan 1 düşer',
    cmdSet: 'Sayıyı ayarlar',
    cmdReset: 'Başlangıç sayısına geri döner',
    previewTitle: 'Abone Hedefi Önizleme',
    previewIframeTitle: 'Abone Hedefi Önizleme',
    previewHint:
      'Önizlemede hedefe ulaşana kadar sahte abonelikler ve hediyeler gelir, sonra baştan başlar. Yayında sayıyı sadece kendi sohbetin artırır.',
    testTitle: 'Dene:',
    testViewer: 'Sen',
    testSub: '+1 Abone',
    testGift: '+5 Hediye',
    testReach: 'Hedefi Tamamla',
    testReset: 'Sıfırla',
    widgetUrlTip:
      "Daha önce bir widget oluşturduysan URL'sini buraya yapıştır. Ayarların geri yüklenir, istediğini değiştirebilirsin.",
    widgetUrlPlaceholder: "Düzenlemek için widget URL'sini yapıştır",
    widgetUrlInvalid: "Bu bir Abone Hedefi URL'si değil.",
    browserSourceHintSize: ' (önerilen boyut: 800×260).',
    guideTitle: 'Yayın Yazılımı Kurulumu (OBS, Streamlabs, XSplit vb.)',
    guideStep1:
      'Yayın yazılımında (OBS Studio, Streamlabs Desktop, XSplit, vMix, Lightstream, PRISM Live Studio vb.) bir Tarayıcı Kaynağı ekle.',
    guideStep2: "Kopyaladığın abone hedefi URL'sini yapıştır.",
    guideStep3: 'Genişliği 800 ve yüksekliği 260 olarak ayarla.',
    guideStep4: 'Sayı tutmazsa sen ya da bir mod sohbete !goal set yazarak düzeltebilirsiniz.',
    faq1Q: "Neden abone sayımı Twitch'ten ya da Kick'ten okumuyor?",
    faq1A:
      'İki platform da giriş yapılmamış bir sayfaya kanalın abone sayısını göstermiyor, bu hedef de senden hiç giriş yapmanı istemiyor. Bu yüzden başlangıç sayını bir kere yazıyorsun, sonrasında gelen her abonelik ve hediye bunun üstüne ekleniyor.',
    faq2Q: 'OBS kapanırsa ya da Tarayıcı Kaynağı yenilenirse ne olur?',
    faq2A:
      "Sayı OBS'in içinde kayıtlı, bu yüzden bir sonraki yayında bile kaldığı yerden geri gelir. OBS kapalıyken gelen abonelikleri göremez, onları bir mod !goal add ile ekleyebilir.",
    faq3Q: 'Prime abonelikler, yenilemeler ve hediye abonelikler sayılıyor mu?',
    faq3A:
      "Evet. Twitch Prime abonelikleri dahil her yeni abonelik ve yenileme 1 ekler, hediyede ise içindeki her abonelik için 1 eklenir, yani 5'li bir hediye 5 ekler. Twitch'te yenileme, izleyici bunu sohbette paylaştığında sayılır, Kick'te ise abonelik yenilendiğinde.",
    faq4Q: 'Takipçi hedefi yapabilir miyim?',
    faq4A:
      'Evet! Twitch ve Kick’teki yeni takipçileri yayında canlı olarak takip etmek için Takipçi Hedefi overlay’imizi kullanabilirsiniz.',
  },
  followerGoal: {
    breadcrumb: 'Takipçi Hedefi Kurulumu',
    title: 'Takipçi Hedefi Kurulumu',
    intro:
      'Twitch ve Kick için takipçi hedefi çubuğu. Her yeni takipçi yayında canlı olarak çubuğu 1 doldurur ve hedefe ulaştığınızda çubuğa bir kupa iner. Başlangıç sayısını ve hedefi belirleyin; modlarınız sayıyı sohbetten düzeltebilir.',
    sectionGoal: 'Hedef',
    start: 'Başlangıç Sayısı',
    startTip:
      'Sayımın başladığı yer: kontrol panelinizdeki takipçi sayısı veya sadece bu yayını saymak için 0. Daha sonra değiştirmek sayımı yeni sayıdan yeniden başlatır.',
    target: 'Hedef',
    targetTip: 'Çubuk bu sayıda dolar. Sayım hedefin ötesinde de devam eder.',
    countsHint: 'Twitch veya Kick’teki her yeni takipçi yayında canlı olarak sayıya 1 ekler.',
    end: 'Tamamlandığında',
    ends: {
      stay: 'Göstermeye devam et',
      hide: 'Gizle',
    },
    endTip: 'Hedefe ulaşıldıktan sonra ekranda ne kalacağı.',
    endHold: 'Şu Süre Sonra Gizle',
    endHoldTip: 'Tamamlanan hedefin ekranda ne kadar kalacağı. Sıfır hemen gizler.',
    endHoldOff: 'Hedefe ulaşılır ulaşılmaz gizlenir.',
    unitMinutes: 'dk',
    unitSeconds: 'sn',
    style: 'Stil',
    styleTip:
      'Çubuk, başlığı ve sayımı çubuğun üzerine yerleştirir. İnce Çubuk ise başlığı ve sayımı daha ince bir çubuğun içine gömer.',
    styleBar: 'Çubuk',
    styleThin: 'İnce Çubuk',
    color: 'Renk',
    titleLabel: 'Başlık',
    titleTip: 'Çubuğun üzerinde gösterilir. Başlık göstermemek için boş bırakın.',
    titlePlaceholder: 'Başlık yok',
    iconLabel: 'Hedef İkonu',
    iconTip: 'Yıldız yerine hedef için bir emoji, örn. ⭐. Yıldızı kullanmak için boş bırakın.',
    iconPlaceholder: 'Yıldız',
    emoteLabel: 'Kanal İfadesi',
    emoteTip:
      'Hedef yukarıdaki ikon kutusu yerine bu kanal ifadesini gösterir. Abone ifadeleri ile 7TV, BTTV ve FFZ setlerini listeler.',
    showPops: 'Yeni Takipçileri Göster',
    showPopsTip: 'Her yeni takipçi için izleyicinin adıyla birlikte +1 animasyonu yükselir.',
    sectionCommands: 'Sohbet Komutları',
    commandsIntro:
      'OBS kapalıyken gelen takipçileri eklemek gibi durumlar için siz ve modlarınız sayıyı Twitch veya Kick sohbetinden düzeltebilirsiniz.',
    cmdAdd: 'Sayıya takipçi ekler, sayı yazılmazsa 1',
    cmdRemove: 'Sayıdan takipçi çıkarır, sayı yazılmazsa 1',
    cmdSet: 'Sayımı ayarlar',
    cmdReset: 'Başlangıç sayısına döner',
    previewTitle: 'Takipçi Hedefi Önizlemesi',
    previewIframeTitle: 'Takipçi Hedefi Önizlemesi',
    previewHint:
      'Önizleme hedefe ulaşana kadar simüle edilmiş takipçileri oynatır ve baştan başlar. Yayında gerçek takipçiler sayıya eklenir.',
    testTitle: 'Dene:',
    testViewer: 'Sen',
    testFollow: '+1 Takip',
    testReach: 'Hedefe Ulaş',
    testReset: 'Sıfırla',
    tokenNoticeTitle: 'Senchabot Bağlantısı Gerekli',
    tokenNoticeDesc:
      'Takipçi Hedefi, Senchabot’a bağlı bir Twitch veya Kick kanalı gerektirir. Overlay’inizi yapılandırmak için kanalınızı Senchabot Kontrol Panelinde bağlayın ve bu kurulumu Araçlar sayfasından başlatın.',
    tokenNoticeButton: 'Senchabot Dashboard Araçlarını Aç →',
    widgetUrlTip:
      'Zaten bir widget oluşturdunuz mu? Ayarlarınızı yüklemek ve düzenlemek için URL’sini buraya yapıştırın.',
    widgetUrlPlaceholder: 'Düzenlemek için mevcut bir widget URL’si yapıştırın',
    widgetUrlInvalid: 'Bu bir Takipçi Hedefi URL’si değil.',
    browserSourceHintSize: ' (önerilen boyut: 800×260).',
    guideTitle: 'Yayın Yazılımı Kurulumu (OBS, Streamlabs, XSplit vb.)',
    guideStep1:
      'Yayın yazılımınıza (OBS Studio, Streamlabs Desktop, XSplit, vMix, Lightstream, PRISM Live Studio vb.) bir Tarayıcı Kaynağı ekleyin.',
    guideStep2: 'Kopyaladığınız takipçi hedefi URL’sini yapıştırın.',
    guideStep3: 'Genişliği 800, yüksekliği 260 olarak ayarlayın.',
    guideStep4: 'Sayıda bir hata olursa siz veya bir mod sohbette !fgoal set komutuyla düzeltebilirsiniz.',
    faq1Q: 'Biri takip ettiğinde nasıl güncellenir?',
    faq1A:
      'Twitch ve Kick, takip etkinliklerini almak için bağlı bir hesap gerektirir. Senchabot üzerinden bağlandığında, yeni takipçiler anında algılanır ve gerçek zamanlı olarak doğrudan OBS overlay’inize gönderilir.',
    faq2Q: 'OBS kapanırsa veya tarayıcı kaynağı yenilenirse ne olur?',
    faq2A:
      'Sayı OBS içinde saklanır ve tam kaldığı yerden devam eder. OBS kapalıyken gelen takipçiler modlar tarafından !fgoal add ile eklenebilir.',
    faq3Q: 'Aynı anda hem Abone Hedefi hem de Takipçi Hedefi çalıştırabilir miyim?',
    faq3A:
      'Evet! Abone Hedefi ve Takipçi Hedefi OBS depolamasında bağımsız sayımlar tutar ve ayrı URL uç noktaları kullanır.',
  },
  followConnection: {
    title: 'Takipler için Senchabot gerekli',
    text:
      "Sohbet kimin takip ettiğini söylemez, Senchabot söyler. Kanalını Senchabot Kontrol Panelinde bağla, Araçlar sayfasından Takipçi Hedefi'ni aç, sonra o widget'ın URL'sini ya da token'ını buraya yapıştır.",
    dashboard: 'Senchabot Dashboard Araçlarını Aç →',
    paste: "Takipçi Hedefi URL'si ya da Token",
    placeholder: 'https://extensions.senchabot.com/widgets/follower-goal?token=…',
    connect: 'Bağla',
    invalid:
      "Bunda token yok. Kontrol Panelinden açtığın Takipçi Hedefi kurulum sayfasındaki URL'yi yapıştır.",
    connected: "Senchabot'a bağlı: yeni takipçiler geliyor.",
    disconnect: 'Bağlantıyı Kes',
  },
  irlHud: {
    breadcrumb: 'IRL HUD Overlay Kurulumu',
    title: 'IRL HUD Overlay Kurulumu',
    intro:
      "Twitch ve Kick için, IRL yayınlara göre yapılmış oyun tarzı bir HUD. Her abonelik, hediye abonelik, Bits cheer'ı, Kicks hediyesi ve raid, belirlediğin miktarda parayı sayaca ekler; üstünde senin saat dilimindeki saat, yanında da bir okun şehir sokaklarında, park yollarında ya da seçtiğin bir yerin gerçek sokaklarında yürüdüğü bir mini harita durur.",
    style: 'Stil',
    styleTip:
      'Retro, gri saatin altında kalın çerçeveli yeşil $00000350 parayı ve yuvarlak bir mini haritayı gösterir. Modern, yumuşak gölgeli beyaz $1,250 parayı, yeşil kazançları ve köşeleri yuvarlatılmış kare bir mini haritayı gösterir. Orta Çağ ve MMORPG dolar yerine altın sikke sayar: Orta Çağ ahşap çerçeveli parşömen bir mini haritayla, MMORPG yeşil kazançlar ve altın çerçeveli yuvarlak bir mini haritayla.',
    styleRetro: 'Retro',
    styleModern: 'Modern',
    styleMedieval: 'Orta Çağ',
    styleMmorpg: 'MMORPG',
    corner: 'Para Konumu',
    cornerTip: 'Paranın ve saatin sahnenin hangi köşesinde duracağı.',
    corners: {
      tr: 'Sağ Üst',
      tl: 'Sol Üst',
      br: 'Sağ Alt',
      bl: 'Sol Alt',
    },
    size: 'Boyut',
    sizeTip:
      "Paranın, saatin ve mini haritanın büyüklüğü. %100'de 1080p bir sahneye oturur, Tarayıcı Kaynağı'nın boyutuyla birlikte ölçeklenir.",
    sizeValue: '%{size}',
    showClock: 'Saati Göster',
    showClockTip: 'Paranın üstünde günün saati.',
    clock12: '12 Saatlik Saat',
    clock12Tip: '14:30 yerine 2:30 PM gösterir.',
    timeZone: 'Saat Dilimi',
    timeZoneTip:
      'IRL yayında OBS çoğu zaman başka bir yerde çalışır, örneğin bir bulut sunucusunda ya da evdeki bilgisayarda. Bulunduğun yeri seç, saat senin yerel saatini göstersin.',
    timeZoneLocal: 'OBS bilgisayarının saati',
    showRadar: 'Mini Harita',
    showRadarTip:
      'Sahnenin bir köşesinde, okun sokaklarda ya da yollarda yürüyüp köşelerde döndüğü bir radar. Harita okla birlikte döner, bu yüzden ok hep ileriyi gösterir.',
    radarCorner: 'Mini Harita Konumu',
    radarCornerTip: 'Mini haritanın sahnenin hangi köşesinde duracağı. Paradan farklı bir köşe seç.',
    radarSameCorner: 'Mini harita ve para aynı köşede, bu yüzden üst üste biner.',
    map: 'Mini Harita Türü',
    mapTip:
      "Şehir, bloklar arasındaki sokakları çizer. Park, çimenler, ağaçlar ve göletler arasında kıvrılan yolları çizer. Gerçek Yer, kaydettiğin ilk yerin etrafındaki sokakları OpenStreetMap'ten çizer.",
    maps: {
      urban: 'Şehir',
      park: 'Park',
      real: 'Gerçek Yer',
    },
    place:
      'Yer Bul',
    placeTip:
      "Bir sokak, meydan, park ya da semt ara, ya da 41.0256, 28.9744 gibi koordinat yapıştır, sonra kaydetmek için seç. Mini harita etrafındaki yaklaşık 350 m'lik sokak ve yolları çizer.",
    placePlaceholder: 'Yer ara ya da koordinat yapıştır',
    placeSearch: 'Ara',
    placeSearching: 'Aranıyor…',
    placeResults: 'Bulunan yerler',
    placeNone: 'Yer bulunamadı. Başka bir isim dene ya da koordinat yapıştır.',
    placeError: 'Arama cevap vermedi. Biraz sonra tekrar dene ya da koordinat yapıştır.',
    placeNeeded:
      'Sokaklarını çizmek için aşağıdan bir yer kaydet. O zamana kadar mini harita hayali şehri çizer.',
    placePrivacy: 'İzleyiciler bu yerin etrafındaki sokakları görür, bu yüzden evini değil genel bir bölgeyi seç.',
    placeCredit: 'Yer arama ve harita verisi © OpenStreetMap katkıcıları',
    places: 'Kayıtlı Yerler',
    placesTip:
      "Mini haritanın gösterebileceği, her biri tek kelimelik bir adı olan yerler. Modlar sohbetten !hud map ve adıyla aralarında geçiş yapar. Gerçek Yer'de mini harita ilk yerden başlar.",
    placesEmpty: 'Henüz kayıtlı yer yok. Sohbetten geçiş yapmak için aşağıdan bir tane ekle.',
    placesFull: 'En çok {count} yer kaydedebilirsin.',
    placeName: 'Ad',
    placeNameTip:
      "Modların !hud map'ten sonra yazacağı kelime: harf, rakam, - ya da _, en çok 20 karakter. Boş bırakırsan yer, seçtiğin yerin adını alır.",
    placeNamePlaceholder: 'park1',
    placeNameInvalid:
      'En çok 20 harf, rakam, - ya da _ içeren tek bir kelime kullan. urban, park ve reset komutta kullanılıyor.',
    placeNameTaken: 'Bu adla kayıtlı başka bir yer var.',
    placeStartsHere: 'Buradan başlar',
    placeStartHere: 'Buradan başlat',
    placeStartHereLabel: 'Mini haritayı {name} yerinden başlat',
    placePreview: 'Önizle',
    placePreviewLabel: '{name} yerini önizlemede göster',
    placeRemove: 'Kaldır',
    placeRemoveLabel: '{name} yerini kaldır',
    placesCommand:
      'Modlar mini haritayı sohbetten değiştirir: kayıtlı bir yer için !hud map park1, hayali haritalar için !hud map urban ya da !hud map park, geri dönmek için !hud map reset.',
    move: 'Ok',
    moveTip:
      'Overlay açıldığında mini haritadaki okun nasıl hareket ettiği. Sen ve modların sohbetten !hud walk, !hud run ve !hud stay ile değiştirirsiniz.',
    moves: {
      walk: 'Yürüyor',
      run: 'Koşuyor',
      stay: 'Duruyor',
    },
    showPops: 'Kazancı Göster',
    showPopsTip: 'Para her arttığında paranın yanında izleyicinin adıyla +$100 belirir.',
    sectionMoney: 'Para',
    start: 'Başlangıç Parası',
    startTip:
      "HUD'un başladığı para. Burada yeni bir miktar girersen sayaç bu miktardan baştan başlar; o zamana kadar yayında kazanılan para saklanır.",
    valuesHint: 'Her birinin eklediği dolar. Birini kapatmak için 0 yap.',
    perSub: 'Abonelik Başına',
    perSubTip: "Her yeni abonelik ve yenileme. Twitch'te bu Tier 1 ya da Prime abonelik demek.",
    perSubKickTip: 'Her yeni abonelik ve yenileme.',
    perGift: 'Hediye Abonelik Başına',
    perGiftTip:
      "Hediyedeki her abonelik ayrı sayılır, yani 5'li bir hediye bu miktarı beş kez ekler.",
    perBits: '100 Bits Başına',
    perBitsTip: 'Diğer miktarlar oranına göre ekler, yani 500 Bits bu miktarı beş kez ekler.',
    perKicks: '100 Kicks Başına',
    perKicksTip: 'Diğer miktarlar oranına göre ekler, yani 500 Kicks bu miktarı beş kez ekler.',
    perRaider: 'Raid İzleyicisi Başına',
    perRaiderTip:
      "Raid'in getirdiği her izleyici için sayılır, yani 50 kişilik bir raid bu miktarı elli kez ekler. Kick'te raid'e host denir.",
    perFollow: 'Takip Başına',
    perFollowTip: "Twitch'te ve Kick'te her yeni takipçi. Takipleri kapatmak için 0 yap.",
    tiers: 'Tier 2 ve 3 Daha Çok Sayılır',
    tiersTip:
      "Twitch'te Tier 2 abonelik 2, Tier 3 abonelik 5 abonelik kadar para ekler, fiyatlarıyla orantılı.",
    sectionMap: 'Mini Harita',
    sectionMarket: 'Market',
    sectionIntegrations: 'Entegrasyonlar',
    integrationsHint:
      'Entegrasyonlar sohbetin göstermediğini getirir. Yeni takipçiler Senchabot üzerinden gelir ve aşağıdaki parayı ekler.',
    marketHint:
      'Sen ve modlarının sohbetten !hud buy ve ürünün adıyla satın aldığı ürünler. Fiyatı paradan düşer; para yetmezse hiçbir şey alınmaz.',
    items: 'Ürünler',
    itemsTip:
      "Marketin sattıkları. Sohbet adı !hud buy'dan sonra yazar, büyük küçük harf fark etmez; sonuna bir sayı yazılırsa o kadar alınır.",
    itemsEmpty: "Henüz ürün yok. Aşağıdan bir tane ekle, örneğin $100'a su.",
    itemsFull: 'En çok {count} ürün ekleyebilirsin.',
    itemName: 'Ürün',
    itemNameTip:
      "Sohbetin !hud buy'dan sonra yazacağı ad: harf, rakam, boşluk, - ve _, en çok 24 karakter.",
    itemNamePlaceholder: 'su',
    itemPrice: 'Fiyat',
    itemAdd: 'Ekle',
    itemNameInvalid: 'En az bir harf içeren, en çok 24 harf, rakam, boşluk, - ya da _ kullan.',
    itemNameTaken: 'Bu adla başka bir ürün var.',
    itemTry: 'Satın al',
    itemTryLabel: '{name} ürününü önizlemede satın al',
    itemRemoveLabel: '{name} ürününü kaldır',
    sectionCommands: 'Sohbet Komutları',
    commandsIntro: "HUD'u sen ve modların Twitch ya da Kick sohbetinden !hud ile yönetirsiniz.",
    cmdAdd: 'Para ekler',
    cmdRemove: "Para düşer, $0'ın altına da inebilir",
    cmdSet: 'Parayı ayarlar',
    cmdReset: 'Başlangıç parasına döner',
    cmdMapPlace: 'Mini haritayı kayıtlı bir yere geçirir',
    cmdMapMadeUp: 'Hayali şehre geçirir; hayali park için !hud map park',
    cmdMapReset: "URL'de ayarlı mini haritaya döner",
    cmdWalk: 'Oku yürütür; !hud run koşturur',
    cmdStay: 'Oku olduğu yerde durdurur',
    cmdIndoor:
      'Şehir ve Park mini haritalarında oku en yakın binanın içine sokar, duvarlarının içinde dolaşır',
    cmdOutdoor: 'Oku yeniden sokağa çıkarır',
    cmdBuy: 'Bir ürün satın alır: fiyatı paradan düşer',
    cmdBuyMany: 'Ondan üç tane alır',
    commandsAmounts:
      'Miktarları 500, 1,500, 2.5k ya da 1m gibi yaz. !hud cash add 500 ve !hud cash remove 500 da çalışır.',
    commandsShort: 'Her komut !hud yerine !h ile de çalışır, örneğin !h cash +500.',
    cmdToggleMap: 'Mini haritayı gizler ya da yeniden gösterir',
    cmdToggleCash: 'Parayı gizler ya da yeniden gösterir',
    cmdToggleTime: 'Saati gizler ya da yeniden gösterir',
    cmdToggleWeather: "Kanalın ekliyse Hava Durumu overlay'ini gizler ya da yeniden gösterir",
    testToggleMap: 'Harita aç/kapat',
    testToggleCash: 'Para aç/kapat',
    testToggleTime: 'Saat aç/kapat',
    previewTitle: 'IRL HUD Overlay Önizleme',
    previewIframeTitle: 'IRL HUD Overlay Önizleme',
    previewHint:
      "Önizlemede sahte abonelikler, hediyeler, cheer'lar ve raid'ler gelir, Senchabot bağlıysa takipler de. Yayında parayı sadece kendi sohbetin ve yeni takipçilerin ekler.",
    testTitle: 'Dene:',
    testViewer: 'Sen',
    testSub: '+1 Abone',
    testGift: '+5 Hediye',
    testBits: '+500 Bits/Kicks',
    testRaid: '25 Kişilik Raid',
    testFollow: '+1 Takip',
    testAdd: '+$1,000',
    testRemove: '−$500',
    testMove:
      'Dur / Yürü',
    testIndoor: 'İçeri / Dışarı',
    testReset: 'Sıfırla',
    widgetUrlTip:
      "Daha önce bir widget oluşturduysan URL'sini buraya yapıştır. Ayarların geri yüklenir, istediğini değiştirebilirsin.",
    widgetUrlPlaceholder: "Düzenlemek için widget URL'sini yapıştır",
    widgetUrlInvalid: "Bu bir IRL HUD Overlay URL'si değil.",
    browserSourceHintSize: ' (önerilen boyut: 1920×1080, sahnenin tamamı).',
    guideTitle: 'Yayın Yazılımı Kurulumu (OBS, Streamlabs, XSplit vb.)',
    guideStep1:
      'Yayın yazılımında (OBS Studio, Streamlabs Desktop, XSplit, vMix, Lightstream, PRISM Live Studio vb.) bir Tarayıcı Kaynağı ekle.',
    guideStep2: "Kopyaladığın HUD URL'sini yapıştır.",
    guideStep3:
      'Genişliği 1920 ve yüksekliği 1080 olarak ayarla, yani sahnenin boyutu. Para ve mini harita seçtiğin köşelerde durur.',
    guideStep4:
      "Yayına geç. Abonelikler, hediyeler, cheer'lar ve raid'ler parayı kendiliğinden ekler, modlar da !hud cash ile düzeltebilir.",
    faq1Q: 'OBS kapanırsa ya da Tarayıcı Kaynağı yenilenirse ne olur?',
    faq1A:
      "Para OBS'in içinde kayıtlı, bu yüzden kaldığı yerden geri gelir. OBS kapalıyken gelen abonelikleri göremez, onları bir mod !hud cash +500 ile ekleyebilir.",
    faq2Q: 'IRL yayınlarda çalışır mı?',
    faq2A:
      'Evet, zaten bunun için yapıldı. IRL görüntünün aktığı sahneye ekle. OBS bir bulut sunucusunda ya da evdeki bilgisayarda çalışıyorsa saat dilimini seç, saat bulunduğun yerin saatini göstersin. HUD dikey olanlar dahil her tuvale sığar.',
    faq3Q: 'Mini harita nerede olduğumu gösteriyor mu?',
    faq3A:
      "Sadece sen istersen. Şehir ve Park, kanal adına göre seçilen hayali haritalardır. Gerçek Yer, seçtiğin yerin etrafındaki sokakları OpenStreetMap'ten çizer; o noktada kalır, seni takip etmez, bu yüzden evini değil genel bir bölgeyi seç.",
    faq4Q: 'Nasıl baştan başlarım ya da parayı nasıl değiştiririm?',
    faq4A:
      "Başlangıç parasına dönmek için sohbete !hud cash reset, istediğin bir miktar için !hud cash 5000, biraz eklemek ya da düşmek için !hud cash +100 ve !hud cash -100 yaz. URL'de yeni bir başlangıç parası da sayacı baştan başlatır.",
    faq5Q: 'Giriş yapmam ya da hesabımı bağlamam gerekiyor mu?',
    faq5A:
      "Hayır. HUD abonelikleri, hediyeleri, Bits'i, Kicks'i, raid'leri ve mod komutlarını herkese açık Twitch ve Kick sohbetinden, giriş yapmamış bir izleyicinin gördüğü gibi okur.",
    faq6Q: 'Yayın sırasında yerler arasında geçiş yapabilir miyim?',
    faq6A:
      "Evet. Her yeri park1 ve park2 gibi kısa bir adla kaydet. Sen ve modların geçiş yapmak için Twitch ya da Kick sohbetine !hud map park1, hayali haritalar için !hud map urban ya da !hud map park, URL'deki mini haritaya dönmek için !hud map reset yazarsınız. Seçim OBS'te kaydedilir.",
    faq7Q: 'Market nasıl çalışıyor?',
    faq7A:
      "Kurulum sayfasında fiyatıyla ürünler ekle, örneğin $100'a su. Sen ve modların Twitch ya da Kick sohbetine !hud buy su, üç tane için !hud buy su 3 yazarsınız; fiyat paradan düşer ve yanında ürünün adı görünür. Para yetmezse hiçbir şey alınmaz ve fiyat çarpıyla görünür.",
  },
  counter: {
    breadcrumb: 'Sayaç Kurulumu',
    title: 'Sayaç Kurulumu',
    intro:
      "Twitch ve Kick için galibiyet, mağlubiyet, korkma anı veya skorunu tuttuğun her şeyin sayacı. Aynı anda dört taneye kadar, yan yana ya da alt alta göster. Sen ve modların iki sohbetten de değiştirirsiniz, her sayı OBS'te kaydedilir.",
    sectionCounters: 'Sayaçlar',
    counterHeading: 'Sayaç {n}',
    label: 'Etiket',
    labelTip:
      'Sayının yanında görünür, örneğin Galibiyetler. Boş bırakırsan sadece simge ve sayı görünür.',
    labelPlaceholder: 'Etiket yok',
    command: 'Sohbet Komutu',
    commandTip:
      'Sen ve modların bu sayacı değiştirmek için sohbete yazdığınız komut, ! olmadan. Sadece harf, rakam ve _.',
    commandHint: 'Modlar 1 eklemek için {command} yazar.',
    commandReserved:
      "{command} başka bir Senchabot widget'ının da komutu. İkisi de yayındaysa tek komut ikisini birden değiştirir.",
    commandTaken:
      '{command} komutunu başka bir sayaç kullanıyor, bu yüzden bu sayaç {fallback} komutunu dinler.',
    icon: 'Simge',
    iconTip:
      'Etiketin yanında bir emoji ya da birkaç karakter, örneğin 🏆. Boş bırakırsan simge olmaz.',
    iconPlaceholder: 'Yok',
    emote: 'Kanal Emote',
    emoteTip:
      "Simge yerine bu kanal emote'unu gösterir. Her kanalın abone emoteları ile kendi 7TV, BTTV ve FFZ setleri listelenir.",
    start: 'Başlangıç Sayısı',
    startTip:
      'Bu sayacın başladığı sayı. Sonradan değiştirirsen bu sayaç yeni sayıdan baştan başlar.',
    addCounter: '+ Sayaç Ekle',
    removeCounter: '{n}. sayacı kaldır',
    countsHint: 'Tek bir tarayıcı kaynağında {max} sayaca kadar, her biri kendi komutuyla.',
    defaults: {
      wins: 'Galibiyetler',
      losses: 'Mağlubiyetler',
      draws: 'Beraberlikler',
      scares: 'Korkular',
    },
    layout: 'Düzen',
    layoutTip:
      'Yan yana, sayaçları bir sıraya dizer. Alt alta, sahnenin bir köşesi için onları üst üste koyar.',
    layouts: {
      row: 'Yan yana',
      stack: 'Alt alta',
    },
    color: 'Renk',
    showPops: 'Değişiklikleri Göster',
    showPopsTip: 'Sohbet bir sayacı her değiştirdiğinde üstünde +1 ya da −1 yukarı süzülür.',
    sectionCommands: 'Sohbet Komutları',
    commandsIntro:
      'Sen ve modların sayaçları Twitch ya da Kick sohbetinden değiştirirsiniz. Her sayacın kendi komutu var, örnekler ilk sayacınkini kullanıyor. İzleyiciler yazarsa hiçbir şey değişmez.',
    cmdOne: '1 ekler',
    cmdAdd: '3 ya da yazdığın sayı kadar ekler',
    cmdRemove: "1 ya da yazdığın sayı kadar çıkarır. 0'ın altına inmez",
    cmdSet: 'Sayıyı ayarlar',
    cmdReset: 'Başlangıç sayısına geri döner',
    previewTitle: 'Sayaç Önizlemesi',
    previewIframeTitle: 'Sayaç Önizlemesi',
    previewHint:
      'Önizleme arada bir kendi kendine sayar. Yayında sayıları sadece sen ve modların değiştirir.',
    testTitle: 'Dene:',
    testReset: 'Hepsini Sıfırla',
    widgetUrlTip:
      "Daha önce bir widget oluşturduysan URL'sini buraya yapıştır. Ayarların geri yüklenir, istediğini değiştirebilirsin.",
    widgetUrlPlaceholder: "Düzenlemek için widget URL'sini yapıştır",
    widgetUrlInvalid: "Bu bir Sayaç URL'si değil.",
    browserSourceHintSize: ' (önerilen boyut: {width}×{height}).',
    guideTitle: 'Yayın Yazılımı Kurulumu (OBS, Streamlabs, XSplit vb.)',
    guideStep1:
      'Yayın yazılımında (OBS Studio, Streamlabs Desktop, XSplit, vMix, Lightstream, PRISM Live Studio vb.) bir Tarayıcı Kaynağı ekle.',
    guideStep2: "Kopyaladığın sayaç URL'sini yapıştır.",
    guideStep3: 'Genişliği 800 ve yüksekliği 260 olarak ayarla, alt alta düzen için 440 ve 400.',
    guideStep4: 'Sohbete !wins yaz, sayacın bir arttığını gör.',
    faq1Q: 'Sayacı kim değiştirebilir?',
    faq1A:
      'Sen ve modların, Twitch ya da Kick sohbetinden. Komutu izleyiciler yazarsa hiçbir şey değişmez, kimse şakasına sayıyı şişiremez.',
    faq2Q: 'OBS kapanırsa ya da Tarayıcı Kaynağı yenilenirse ne olur?',
    faq2A:
      "Her sayı OBS'in içinde kaydedilir, kaldığı yerden devam eder, sonraki yayında da. Baştan başlamak için sohbete !wins reset yaz ya da bu sayfada başlangıç sayısını değiştirip yeni URL'yi OBS'e yapıştır.",
    faq3Q: 'Galibiyetleri, mağlubiyetleri ve beraberlikleri birlikte gösterebilir miyim?',
    faq3A:
      'Evet. Tek bir tarayıcı kaynağı dört sayaca kadar gösterir, her birinin kendi etiketi, simgesi ve !wins ya da !losses gibi kendi komutu olur. Yan yana ya da alt alta.',
    faq4Q: 'Başka bir sohbet botu zaten !wins kullanıyor. Ne yapmalıyım?',
    faq4A:
      "Sayaca Sohbet Komutu kutusundan !wincount gibi kendine ait bir komut ver, sonra yeni URL'yi OBS'e yapıştır. Sayılar komut başına kaydedilir, bu yüzden yeni komut başlangıç sayısından başlar.",
  },
  nowPlaying: {
    breadcrumb: 'Şimdi Çalıyor Kurulumu',
    title: 'Şimdi Çalıyor Kurulumu',
    intro:
      'Dinlediğin şarkıyı kapak görseli, adı ve sanatçısıyla yayında göster. Ne çaldığını Last.fm üzerinden okur; böylece Spotify ve çoğu müzik çalar çalışır, Twitch, Kick ya da başka bir platformda fark etmez. Yeni şarkılar kendiliğinden kayarak gelir, müzik durunca kart da kayarak çekilir. Giriş, sohbet ya da API anahtarı gerekmez.',
    sectionSource: 'Müzik Kaynağı',
    // source: 'Servis',
    // sourceTip:
    // "Overlay'in şarkını nereden okuyacağı. ListenBrainz Spotify'a bağlanır, ücretsiz ve açık kaynaklıdır. Zaten Last.fm'e scrobble ediyorsan Last.fm'i seç.",
    user: 'Kullanıcı Adı',
    // userTip:
    // 'ListenBrainz kullanıcı adın; listenbrainz.org/user/kullaniciadin adresindeki gibi. Profil bağlantını yapıştırman da olur.',
    userTipLastfm:
      'Last.fm kullanıcı adın; last.fm/user/kullaniciadin adresindeki gibi. Profil bağlantını yapıştırman da olur.',
    userPlaceholder: 'örn. kullaniciadin',
    userNeeded:
      "Widget URL'ni almak için kullanıcı adını yaz. O zamana kadar önizlemede örnek şarkılar çalar.",
    check: 'Kontrol Et',
    checking: 'Kontrol ediliyor…',
    checkPlaying: 'Şu an çalıyor: {title} ({artist}).',
    checkPlayingTitle: 'Şu an çalıyor: {title}.',
    checkQuiet:
      '{service} kullanıcısı {user} bulundu ama şu an bir şey çalmıyor. Bir şarkı aç ve tekrar kontrol et.',
    checkMissing: '{service} üzerinde {user} bulunamadı. Yazımını kontrol et.',
    checkError: '{service} servisine ulaşılamadı. Birazdan tekrar dene.',
    // listenbrainzHint: "Spotify'da mı dinliyorsun? Önce onu ücretsiz ListenBrainz hesabına bağla.",
    // listenbrainzConnect: "Spotify'ı bağla",
    lastfmHint:
      "Last.fm şarkılarını sadece son dinlediklerin herkese açıkken paylaşır. Overlay, Last.fm'i küçük bir yazıyla anar.",
    lastfmPrivacy: 'Gizlilik ayarları',
    sectionDisplay: 'Gösterim',
    layout: 'Düzen',
    layoutTip:
      'Kart, kapağı şarkı adı, sanatçı ve albümün yanında gösterir. Tek Satır; kapağı, şarkı adını ve sanatçıyı bir satıra sığdırır.',
    layouts: {
      card: 'Kart',
      pill: 'Tek Satır',
    },
    art: 'Kapak Görseli',
    artTip: 'Şarkının yanında albüm kapağı. Kapak yoksa yerine bir nota çıkar.',
    album: 'Albüm Adı',
    albumTip: 'Servis biliyorsa, sanatçının altında albümün adı.',
    hideStopped: 'Müzik Durunca Gizle',
    hideStoppedTip:
      'Müzik durunca şarkı kayarak çekilir. Kapalıysa son şarkı, sıradaki çalana kadar soluk halde ekranda kalır.',
    hideAfter: 'Gizleme Süresi',
    hideAfterTip:
      'Müzik durduktan sonra son şarkının ne kadar ekranda kalacağı; böylece iki şarkı arasındaki kısa bir duraklama onu gizlemez.',
    previewTitle: 'Şimdi Çalıyor Önizlemesi',
    previewIframeTitle: 'Şimdi Çalıyor Önizlemesi',
    previewHint:
      'Önizlemede örnek şarkılar çalar. Kullanıcı adını yazıp Senin Müziğin düğmesine bas, şu an ne çaldığını gör.',
    testNext: 'Sonraki Şarkı',
    testStop: 'Müzik Dursun',
    testLive: 'Senin Müziğin',
    guideStep3: 'Genişliği 640 ve yüksekliği 160 olarak ayarla.',
    guideStep4: 'Bir şarkı aç. Birkaç saniye içinde, varsa kapak görseliyle birlikte görünür.',
    overlay: {
      label: 'Şimdi çalıyor',
    },
    faq1Q: "Spotify'daki şarkıları nasıl gösteririm?",
    faq1A:
      "Ücretsiz bir Last.fm hesabı aç, ayarlarındaki Uygulamalar (Applications) bölümünden Spotify'ı bağla ve buraya Last.fm kullanıcı adını yaz.",
    faq2Q: 'Hangi müzik çalarlar çalışır?',
    faq2A:
      "Bir şarkı başlarken ne çaldığını Last.fm'e bildiren her çalar. Spotify, Last.fm'in ayarlarından bağlanır. Tarayıcıdaki YouTube Music, Apple Music, SoundCloud, Deezer ve diğerleri için bu işi ücretsiz Web Scrobbler eklentisi yapar; çoğu masaüstü ve telefon çaların da bir scrobbler eklentisi ya da uygulaması vardır.",
    faq3Q: 'Yeni şarkı neden geç görünüyor?',
    faq3A:
      "Overlay şarkını 12 saniyede bir sorar; çaların ya da Spotify da Last.fm'e kendi gecikmesiyle haber verir. Bu yüzden yeni bir şarkının görünmesi bir dakikayı bulabilir. Müzik durunca şarkı, belirlediğin sürenin ardından kayarak çekilir; gizlemeyi kapattıysan soluk halde ekranda kalır.",
    faq4Q: 'Dinlediklerim herkese açık mı?',
    faq4A:
      "Evet. Overlay, Last.fm'de herkesin açabildiği aynı açık profili okur ve kullanıcı adın widget URL'sinde yer alır. Sadece şu an çalan şarkıyı gösterir, geçmişini asla. Last.fm'in gizlilik ayarlarından son dinlediklerini gizlersen overlay de onları göremez.",
  },
  emoteCombo: {
    breadcrumb: 'Emote Kombosu Kurulumu',
    title: 'Emote Kombosu Kurulumu',
    intro:
      "Twitch ve Kick sohbeti için bir kombo sayacı. İzleyiciler aynı emote'u art arda attığında emote yayında büyükçe belirir, yanında ×3, ×4, ×5 diye artan sayısıyla; her yeni izleyicide sayı zıplar. Herkes bir kez sayılır, Twitch ve Kick sohbetleri birlikte sayılır, 7TV, BTTV ve FFZ emote'ları da sayılır. Sohbet başka bir şeye geçince son sayı bir süre ekranda kalıp kaybolur, altında da yayının en iyi kombosu görünür.",
    sectionCombo: 'Kombo',
    emotes: "Emote'lar",
    emotesTip:
      "İşaretli sağlayıcıların emote'ları da Twitch ve Kick emote'larıyla birlikte sayılır. 7TV hem Twitch hem Kick sohbetinde, BTTV ve FFZ sadece Twitch sohbetinde çalışır. Aynı 7TV emote'u iki sohbette tek bir kombo yapar.",
    emotesNone: 'Kapalı',
    window: 'Kombo Süresi',
    windowTip:
      'Kombonun bir sonraki izleyiciyi ne kadar beklediği. Bu sürede yeni kimse katılmazsa kombo biter ve son sayısını gösterir.',
    seconds: '{n} sn',
    min: 'Görünmesi İçin Gereken Kişi',
    minTip: "Kombonun ekrana gelmesi için emote'u kaç farklı izleyicinin atması gerektiği.",
    best: 'En İyi Kombo',
    bestTip:
      'Yayının en iyi kombosunu sayacın altında gösterir. Kombo olmadan 12 saat geçince ya da bir mod !combo reset yazınca sıfırlanır.',
    size: 'Boyut',
    sizeTip: "Emote'un ve sayının ne kadar büyük olduğu.",
    sectionCommands: 'Sohbet Komutları',
    commandsIntro: 'Sen ve modların için, Twitch ya da Kick sohbetinden.',
    cmdReset: 'En iyi komboyu sıfırlar',
    previewTitle: 'Emote Kombosu Önizlemesi',
    previewIframeTitle: 'Emote Kombosu Önizlemesi',
    previewHint:
      "Önizlemede örnek emote'larla kombolar oynar. Yayında komboları sadece senin sohbetin başlatır.",
    testStart: 'Kombo Başlat',
    testChatter: 'İzleyici Ekle',
    testReset: 'En İyiyi Sıfırla',
    guideStep3: 'Genişliği 600 ve yüksekliği 400 olarak ayarla.',
    guideStep4:
      "Birkaç izleyici aynı emote'u atsın. Yeterince kişi katılınca kombo ekranda belirir.",
    overlay: {
      combo: 'KOMBO',
      best: 'En iyi',
      newBest: 'Yeni rekor!',
    },
    faq1Q: 'Komboya ne sayılır?',
    faq1A:
      "İçinde emote geçen her sohbet mesajı; emote tek başına da olabilir, bir cümlenin içinde de. Her izleyici bir komboda bir kez sayılır, yani aynı emote'u tekrar atmak sayıyı artırmaz; Nightbot gibi botlar hiç sayılmaz. Kombo, kombo süresi içinde (varsayılan 8 saniye) yeni biri katıldıkça devam eder. Aynı anda iki kombo varsa ekranda büyük olan görünür.",
    faq2Q: "Hangi emote'lar çalışır?",
    faq2A:
      "Twitch ve Kick emote'ları, genel, kanal ya da abone emote'u fark etmez. Emote'lar altında işaretliyse 7TV, BTTV ve FFZ emote'ları da çalışır. 7TV iki sohbette de çalışır; BTTV ve FFZ için Twitch kanalın gerekir.",
    faq3Q: 'Twitch ve Kick birlikte mi sayılır?',
    faq3A:
      "Evet. İki kanalı da yazarsan iki sohbetteki izleyiciler aynı komboya sayılır. 7TV, BTTV ve FFZ emote'ları adlarıyla tanınır, bu yüzden aynı 7TV emote'u iki sohbette tek bir kombo yapar. Twitch'in ve Kick'in kendi emote'ları her platformda farklıdır, onlar kendi kombolarını yapar.",
    faq4Q: 'En iyi komboyu nasıl sıfırlarım?',
    faq4A:
      'Sen ya da bir mod Twitch veya Kick sohbetine !combo reset yazar. En iyi kombo, kombo olmadan 12 saat geçince de kendiliğinden sıfırlanır; böylece her yayın sıfırdan başlar.',
  },
  featured: {
    breadcrumb: 'Öne Çıkan Mesaj Kurulumu',
    title: 'Öne Çıkan Mesaj Kurulumu',
    intro:
      "İzleyicilerinin sözlerini Twitch ve Kick sohbetinden yayına taşı. Modlar !feature ve bir isim yazınca o izleyicinin son mesajı isim rengi, rozetleri ve emote'larıyla ekranda görünür; izleyiciler de !q ile soru sorar, sen de !q next ile soru-cevap yaparsın.",
    sectionMessages: 'Mesajlar',
    mode: 'Komutlar',
    modeTip:
      'Hangi sohbet komutlarının çalışacağı: modların bir mesajı ekrana çıkardığı !feature, izleyicilerin soru sorduğu !q ya da ikisi birden.',
    modes: {
      both: 'İkisi de',
      feature: 'Öne çıkar',
      qa: 'Soru-Cevap',
    },
    hide: 'Gizleme Süresi',
    hideTip:
      'Mesajın kendiliğinden kaybolmadan önce ekranda ne kadar kalacağı. 0 olursa bir mod kaldırana ya da yenisini çıkarana kadar ekranda kalır.',
    hideOff: 'Bir mod kaldırana ya da yenisini çıkarana kadar ekranda kalır.',
    waiting: 'Bekleyen Soru Rozeti',
    waitingTip: 'Kaç sorunun beklediğini ekrandaki mesajın yanında ya da tek başına gösterir.',
    sizeTip: 'İsmin ve mesajın büyüklüğü. Uzun bir mesaj yine de karta sığacak kadar küçülür.',
    sectionCommands: 'Sohbet Komutları',
    commandsIntro:
      'Twitch ya da Kick sohbetine yazılır. Her komutun yanında kimin kullanabileceği yazar: herkes ya da sen ve modların.',
    cmdNameExample: 'isim',
    cmdQuestionExample: 'sıradaki oyun ne?',
    cmdFeature: 'Modlar: o izleyicinin son mesajını ekrana çıkarır',
    cmdFeatureOff: 'Modlar: mesajı ekrandan kaldırır',
    cmdAsk: 'Herkes: soru sorar ya da sorduğu soruyu değiştirir',
    cmdNext: 'Modlar: bekleyen en eski soruyu gösterir',
    cmdSkip: 'Modlar: en eski soruyu göstermeden atlar',
    cmdClear: 'Modlar: bekleyen soruları temizler',
    cmdOff: 'Modlar: soruyu ekrandan kaldırır',
    previewTitle: 'Öne Çıkan Mesaj Önizlemesi',
    previewIframeTitle: 'Öne Çıkan Mesaj Önizlemesi',
    previewHint:
      'Önizlemede sahte bir sohbet oynar. Yayında mesajları sadece sen ve modların ekrana çıkarırsınız.',
    testFeature: 'Mesajı Öne Çıkar',
    testAsk: 'Soru Sor',
    testNext: 'Sıradaki Soru',
    testHide: 'Gizle',
    testMessage: 'Sohbetten selamlar! Öne çıkan bir mesaj yayında böyle görünür.',
    testQuestion: 'Sırada hangi oyunu oynayacağız?',
    guideStep3: 'Genişliği 720 ve yüksekliği 240 olarak ayarla.',
    guideStep4: 'Sohbete bir şey yaz, sonra ekrana çıkarmak için !feature ve kendi adını yaz.',
    overlay: {
      question: 'Soru',
      waitingOne: '1 soru bekliyor',
      waitingMany: '{count} soru bekliyor',
    },
    faq1Q: 'Modlar bir mesajı nasıl öne çıkarır?',
    faq1A:
      "Twitch ya da Kick sohbetine !feature ve izleyicinin adını yazarlar, örneğin !feature @senchabot. O izleyicinin son mesajı, hangi sohbetten gelirse gelsin, isim rengi, rozetleri ve emote'larıyla ekranda görünür. Tek başına !feature mesajı kaldırır.",
    faq2Q: 'Soru-cevap nasıl çalışır?',
    faq2A:
      'İzleyiciler !q ve sorularını en fazla 200 karakter olarak yazar. Her izleyicinin aynı anda tek bir bekleyen sorusu olur, tekrar sorarsa yenisi eskisinin yerini alır. Sen ya da bir mod !q next ile en eski soruyu gösterir, !q skip ile atlar, !q clear ile sırayı boşaltırsınız.',
    faq3Q: 'Hangi mesajlar öne çıkarılabilir?',
    faq3A:
      'Tarayıcı Kaynağı yüklendiğinden beri sohbet eden son 500 kişinin her birinin son mesajı. Komutlar, yanıtlar ve botlar sayılmaz; zaman aşımı, ban ya da silinen bir mesaj onu ekrandan da kaldırır.',
    faq4Q: 'OBS kapanırsa ya da Tarayıcı Kaynağı yenilenirse ne olur?',
    faq4A:
      "Bekleyen sorular ve ekrandaki mesaj OBS'in içinde kaydedilir, bu yüzden olduğu gibi geri gelir. Sıfırdan başlamak için !q clear yaz.",
  },
  bitsGoal: {
    breadcrumb: 'Bits & Kicks Hedefi Kurulumu',
    title: 'Bits & Kicks Hedefi Kurulumu',
    intro:
      "Twitch ve Kick için Bits ve Kicks hedefi barı. İki sohbetten gelen her Bits cheer'ı ve her Kicks hediyesi bara kendi miktarı kadar ekler, hedefe ulaşınca barın üstüne hedefi tamamlayan izleyicinin adıyla bir kupa iner. Sayının nereden başlayacağını ve hedefi sen belirle, modların da sayıyı sohbetten düzeltebilsin.",
    defaultTitle: 'BITS & KICKS HEDEFİ',
    defaultTitleBits: 'BITS HEDEFİ',
    defaultTitleKicks: 'KICKS HEDEFİ',
    startTip:
      'Sayının başlayacağı yer: yeni bir hedef için 0 ya da bu hedefe şimdiye kadar gelen Bits ve Kicks. Sonradan değiştirirsen sayı yeni değerden baştan başlar.',
    countsHint:
      "Cheer Bits'i, hediye de Kicks'i kadar bire bir ekler: 500 Bits 500 ekler, 500 Kicks de öyle. Abonelikler ve hediye abonelikler burada sayılmaz.",
    iconTip:
      'Mücevher yerine hedef için bir emoji, örneğin 💎. Boş bırakırsan mücevher kullanılır.',
    iconPlaceholder: 'Mücevher',
    showPops: "Yeni Cheer'ları Göster",
    showPopsTip:
      "Her cheer'da ve Kicks hediyesinde izleyicinin adıyla birlikte miktarı yukarı süzülür, örneğin +500.",
    commandsIntro:
      "Sayıyı sen ve modların Twitch ya da Kick sohbetinden düzeltebilirsiniz, örneğin OBS kapalıyken gelen Bits'leri eklemek için. Komut !bitsgoal, bu yüzden !goal ile çalışan bir Abone Hedefi yanında sorunsuz çalışır.",
    cmdAdd: 'Sayıya Bits ve Kicks ekler, miktarı yazmazsan 1 ekler',
    cmdRemove: 'Sayıdan Bits ve Kicks düşer, miktarı yazmazsan 1 düşer',
    previewTitle: 'Bits & Kicks Hedefi Önizleme',
    previewIframeTitle: 'Bits & Kicks Hedefi Önizleme',
    previewHint:
      "Önizlemede hedefe ulaşana kadar sahte cheer'lar ve Kicks hediyeleri gelir, sonra baştan başlar. Yayında sayıyı sadece kendi sohbetin artırır.",
    testCheer: '{count} Bits Cheer',
    testKicks: '{count} Kicks Gönder',
    widgetUrlInvalid: "Bu bir Bits & Kicks Hedefi URL'si değil.",
    subGoalUrl: "Bu bir Abone Hedefi URL'si. Onu Abone Hedefi kurulum sayfasında düzenle.",
    bitsGoalUrl:
      "Bu bir Bits & Kicks Hedefi URL'si. Onu Bits & Kicks Hedefi kurulum sayfasında düzenle.",
    guideStep2: "Kopyaladığın Bits & Kicks hedefi URL'sini yapıştır.",
    guideStep4: 'Sayı tutmazsa sen ya da bir mod sohbete !bitsgoal set yazarak düzeltebilirsiniz.',
    faq1Q: 'Hedefe neler sayılıyor?',
    faq1A:
      "Twitch sohbetindeki her Bits cheer'ı ve Kick kanalındaki her Kicks hediyesi kendi miktarını ekler, yani 500 Bits'lik bir cheer 500 ekler. Abonelikler, hediye abonelikler ve raid'ler burada bir şey eklemez; abonelikleri Abone Hedefi sayar.",
    faq2Q: 'Bits ve Kicks neden aynı sayılıyor?',
    faq2A:
      'Bir Bit de bir Kick de yayıncıya kabaca birer ABD senti kazandırır, bu yüzden hedef ikisini bire bir sayar: 100 Bits de 100 Kicks de 100 ekler. İzleyiciler satın alırken biraz daha fazla öder, kesin kazanç da her platformun kendi koşullarına bağlıdır.',
    faq3Q: 'Hedefi nasıl sıfırlarım?',
    faq3A:
      "Başlangıç sayısına dönmek için Twitch ya da Kick sohbetine !bitsgoal reset yaz. Sen ya da bir mod !bitsgoal set ile istediğiniz sayıyı da ayarlayabilirsiniz, URL'deki başlangıç sayısını değiştirmek de hedefi baştan başlatır.",
    faq4Q: 'Abone Hedefi ile Bits & Kicks Hedefi aynı anda kullanılabilir mi?',
    faq4A:
      'Evet. İkisini ayrı Tarayıcı Kaynakları olarak ekle. Sayıları ayrı tutulur ve her biri kendi komutunu dinler: Abone Hedefi !goal, bu hedef !bitsgoal, yani birini düzeltmek diğerini değiştirmez.',
  },
  eventList: {
    breadcrumb: 'Etkinlik Listesi Kurulumu',
    title: 'Etkinlik Listesi Kurulumu',
    intro:
      "Twitch ve Kick için son etkinlikler listesi. İki sohbetten gelen her abonelik, yenileme, hediye abonelik, Bits cheer'ı, gönderilen Kicks ve raid tek bir listede toplanır; en yenisi en başta durur, her satırda platformu işaretlidir. Liste OBS'te kaydedilir, bu yüzden sayfa yenilense de kaybolmaz.",
    sectionEvents: 'Etkinlikler',
    kinds: {
      sub: 'Abonelikler ve Yenilemeler',
      gift: 'Hediye Abonelikler',
      bits: 'Bits ve Kicks',
      raid: "Raid'ler",
    },
    kindsHint:
      'Takipler ve bağışlar gösterilmez: Twitch ve Kick bunları giriş yapılmamış bir sayfaya göstermiyor.',
    minBits: 'En Az Bits ya da Kicks',
    minBitsTip: "Daha küçük cheer'lar listeye girmez.",
    minRaid: 'En Az Raid İzleyicisi',
    minRaidTip: "Daha küçük raid'ler listeye girmez.",
    rows: 'Gösterilen Etkinlik Sayısı',
    rowsTip: 'Aynı anda kaç etkinlik görüneceği. Eskiler kayarak çıkar.',
    newest: 'Yeni Etkinlikler',
    newestTip: 'Üstte, listeyi aşağı iter. Altta, liste sohbet gibi yukarı kayar.',
    newestOptions: {
      top: 'Üstte',
      bottom: 'Altta',
    },
    fade: 'Gizlenme Süresi',
    fadeTip:
      'Her etkinliğin ekranda ne kadar kalacağı. Sıfır olursa yenileri gelip onları dışarı itene kadar kalırlar.',
    fadeOff: 'Etkinlikler, yenileri gelip onları dışarı itene kadar ekranda kalır.',
    titleTip: 'Listenin üstünde görünür. Başlık istemiyorsan boş bırak.',
    sectionCommands: 'Sohbet Komutları',
    commandsIntro:
      'Listeyi sen ve modların Twitch ya da Kick sohbetinden temizleyebilirsiniz, örneğin yayının başında.',
    cmdClear: 'Listeyi temizler',
    previewTitle: 'Etkinlik Listesi Önizlemesi',
    previewIframeTitle: 'Etkinlik Listesi Önizlemesi',
    previewHint:
      "Önizlemede sahte etkinlikler gelir. Yayında sadece gerçek abonelikler, hediyeler, Bits, Kicks ve raid'ler görünür.",
    testSub: 'Abone',
    testResub: 'Yenileme',
    testGift: '5 Hediye',
    testBits: 'Cheer 500',
    testRaid: 'Raid',
    guideStep3: 'Genişliği 420 ve yüksekliği 520 olarak ayarla.',
    guideStep4:
      "Listeyi göstermek istediğin her sahneye aynı URL'yi ekle. Her kopya aynı kayıtlı listeyi gösterir.",
    items: {
      sub: 'Abone oldu',
      subTier: 'Tier {tier} ile abone oldu',
      resub: 'Aboneliğini yeniledi, {months} ay',
      gift: '{count} abonelik hediye etti',
      giftOne: 'Bir abonelik hediye etti',
      bits: '{amount} Bits gönderdi',
      kicks: '{amount} Kicks gönderdi',
      raid: '{viewers} izleyiciyle raid attı',
    },
    faq1Q: 'Takipler ve bağışlar neden listede yok?',
    faq1A:
      "Twitch de Kick de giriş yapılmamış bir sayfaya takipleri ya da bağışları göstermiyor, bu liste de senden hiç giriş yapmanı istemiyor. Abonelikler, yenilemeler, hediye abonelikler, Bits, Kicks ve raid'ler doğrudan herkese açık sohbetten gelir.",
    faq2Q: 'OBS kapanırsa ya da Tarayıcı Kaynağı yenilenirse ne olur?',
    faq2A:
      "Liste OBS'in içinde kayıtlı, bu yüzden bir sonraki yayında bile olduğu gibi geri gelir. OBS kapalıyken olan etkinlikler görülemez. Yayına boş bir listeyle başlamak için sohbete !events clear yaz.",
    faq3Q: "Tek bir liste Twitch ve Kick'i birlikte gösteriyor mu?",
    faq3A:
      "Evet. İki sohbetten gelen etkinlikler tek bir listeye düşer, her satır kendi platformunun rengiyle işaretlenir. Cheer'lar Twitch'te Bits, Kick'te Kicks olarak gelir.",
    faq4Q: "Küçük cheer'ları listenin dışında tutabilir miyim?",
    faq4A:
      'Evet. Bits ya da Kicks için ve raid izleyicileri için bir alt sınır belirle, daha küçükleri listeye girmez. Etkinlik türlerini tamamen de kapatabilirsin.',
  },
  credits: {
    breadcrumb: 'Kapanış Jeneriği Kurulumu',
    title: 'Kapanış Jeneriği Kurulumu',
    intro:
      'Twitch ve Kick yayınların için kapanış jeneriği. Tarayıcı kaynağı açık olduğu sürece iki sohbetten de abone olan, abonelik hediye eden, Bits ya da Kicks gönderen, raid atan, moderatörlük yapan ya da sohbet eden herkesi toplar; sahnesine geçtiğinde isimler bir film jeneriği gibi akar.',
    defaultTitle: 'İzlediğiniz için teşekkürler!',
    sectionRoll: 'Jenerik',
    titleTip: 'Jeneriğin ilk satırı.',
    outro: 'Son Satır',
    outroTip:
      'İsimlerden sonra akar, örneğin "Bir sonraki yayında görüşürüz". Boş bırakırsan son satır olmaz.',
    outroPlaceholder: 'Yok',
    sectionsLabel: 'Bölümler',
    sectionsTip: 'Jenerikte hangi listelerin akacağı. Boş kalan liste kendiliğinden atlanır.',
    sections: {
      subs: 'Aboneler',
      gifts: 'Hediye Abonelikler',
      cheers: 'Bits ve Kicks',
      raids: 'Raid Atanlar',
      mods: 'Moderatörler',
      chatters: 'Sohbet',
    },
    collectHint:
      "İsimler tarayıcı kaynağı açıkken toplanır, bu yüzden kaynağı yayın boyunca OBS'te tut. Botlar ve sen sohbet listesine girmezsiniz.",
    speed: 'Hız',
    speedTip: 'Jeneriğin ne kadar hızlı aktığı.',
    speeds: {
      slow: 'Yavaş',
      normal: 'Normal',
      fast: 'Hızlı',
    },
    loop: 'Tekrarla',
    loopTip:
      'Kısa bir aradan sonra jeneriği yeniden başlatır. Kapalıysa jenerik, sahneye her geçişte bir kez akar.',
    sectionCommands: 'Sohbet Komutları',
    commandsIntro:
      'Sen ve modların jeneriği Twitch ya da Kick sohbetinden elle başlatabilir, yeni bir yayın için isimleri temizleyebilirsiniz.',
    cmdRoll: 'Jeneriği hemen başlatır',
    cmdStop: 'Jeneriği durdurur',
    cmdReset: 'Yeni bir yayın için isimleri temizler',
    previewTitle: 'Kapanış Jeneriği Önizleme',
    previewIframeTitle: 'Kapanış Jeneriği Önizleme',
    previewHint: 'Önizlemede örnek isimler akar. Yayında isimler senin sohbetinden gelir.',
    testRoll: 'Yeniden Başlat',
    guideStep3: 'Genişliği 1920 ve yüksekliği 1080 olarak ayarla, kaynağı bitiş sahnene koy.',
    guideStep4:
      'Kaynak özelliklerinde "Görünür değilken kaynağı kapat" seçeneğini kapalı bırak, böylece kaynak yayın boyunca isimleri toplar. Jenerik, sahneye geçtiğinde akar.',
    faq1Q: 'Jenerik ne zaman akar?',
    faq1A:
      "OBS'te sahnesine her geçişte akar, başka bir sahneye geçince durur. Sen ve modların !credits yazarak jeneriği hemen de başlatabilirsiniz. Bir tarayıcı sekmesinde açılırsa hemen akar.",
    faq2Q: 'İsimler nereden geliyor?',
    faq2A:
      'Tarayıcı kaynağı açıkken Twitch ve Kick sohbetinden: abonelikler, yenilemeler, hediye abonelikler, Bits, Kicks, raid\'ler, moderatörler ve sohbete yazan herkes. Kaynağı yayının başından itibaren OBS\'te tut ve "Görünür değilken kaynağı kapat" seçeneğini kapalı bırak. Takipçiler ve bağışlar jenerikte yer almaz, çünkü iki platform da bunları giriş yapılmamış bir sayfaya göstermiyor.',
    faq3Q: 'İsimler bir sonraki yayına taşınır mı?',
    faq3A:
      "Hayır. İsimler OBS'te kaydedilir, sayfa yenilense de kaybolmaz; ama 12 saat boyunca yeni bir şey gelmezse sonraki yayın boş bir jenerikle başlar. Daha erken sıfırlamak için !credits reset yaz.",
    faq4Q: 'Botlar jenerikte görünür mü?',
    faq4A:
      'Hayır. Nightbot, StreamElements ve Fossabot gibi bilinen botlar sohbet listesine girmez, sen de girmezsin. Susturulan ya da banlanan biri de listeden çıkar.',
  },
  queue: {
    breadcrumb: 'İzleyici Sırası Kurulumu',
    title: 'İzleyici Sırası Kurulumu',
    intro:
      'Twitch ve Kick için, izleyicilerinle oyun oynarken kullanacağın bir izleyici sırası. İzleyiciler iki sohbetten birine !join yazarak sıraya girer, sen ya da modların !next ile sıradakileri oyuna çağırırsınız. Sıra, şu an kimin oynadığı ve sırada kimin olduğuyla birlikte yayında görünür.',
    defaultTitle: 'İzleyici Sırası',
    sectionQueue: 'Sıra',
    titleTip: 'Sıranın en üstünde görünür.',
    join: 'Katılım Kelimesi',
    joinTip:
      'İzleyicilerin sıraya girmek için yazdığı kelime. Kelimeden sonra yazdıkları her şey, örneğin oyun içi adları, isimlerinin yanında görünür.',
    joinHint: 'İzleyiciler katılmak için {join} yazar.',
    subsOnly: 'Sadece Aboneler',
    subsOnlyTip: 'Sıraya sadece aboneler girebilir. Diğer izleyiciler yazarsa yok sayılır.',
    group: '!next Başına Oyuncu',
    groupTip:
      "Tek bir !next'in kaç izleyiciyi çağıracağı. Bir mod !next 3 gibi bir sayı da yazabilir.",
    max: 'Sıra Sınırı',
    maxTip: 'Bu kadar kişi beklerken yeni katılımlar sayılmaz. Sıfır olursa sınır olmaz.',
    maxOff: 'Kaç kişinin bekleyebileceğine sınır yok.',
    rows: 'Görünen İsim Sayısı',
    rowsTip:
      'Bekleyenlerden kaçının adıyla görüneceği. Geri kalanlar sadece sayı olarak gösterilir.',
    sectionCommands: 'Sohbet Komutları',
    commandsIntro:
      'İzleyiciler Twitch ya da Kick sohbetinden sıraya girip çıkar. İzleyicileri çağırmayı, sırayı açıp kapatmayı ve temizlemeyi sadece sen ve modların yapabilirsiniz.',
    cmdNoteExample: 'OyuncuAdım',
    cmdJoin: 'Oyun içi ad gibi bir notla sıraya girer',
    cmdLeave: 'Sıradan çıkar',
    cmdNext: 'Sıradaki izleyiciyi çağırır',
    cmdNextMany: 'Sıradaki 3 kişiyi çağırır',
    cmdOpen: 'Sırayı açar',
    cmdClose: 'Sırayı kapatır, yeni kimse giremez',
    cmdRemove: 'Bir izleyiciyi sıradan çıkarır',
    cmdClear: 'Sırayı boşaltır',
    previewTitle: 'İzleyici Sırası Önizlemesi',
    previewIframeTitle: 'İzleyici Sırası Önizlemesi',
    previewHint:
      'Önizlemede sahte izleyicilerle bir sıra oynar. Yayında sıraya sadece kendi sohbetin girer.',
    testJoin: 'Katıl',
    testNext: 'Sıradaki',
    testOpen: 'Aç',
    testClose: 'Kapat',
    testClear: 'Temizle',
    guideStep3: 'Genişliği 440 ve yüksekliği 600 olarak ayarla.',
    guideStep4: 'Denemek için sohbete !join yaz, sonra kendini çağırmak için !next yaz.',
    overlay: {
      open: 'Açık',
      closed: 'Kapalı',
      playing: 'Şu an oynuyor',
      next: 'Sırada',
      more: '+{count} kişi daha',
      joinHint: 'Katılmak için {join} yaz',
      closedHint: 'Sıra kapalı',
    },
    faq1Q: 'İzleyiciler sıraya nasıl girer?',
    faq1A:
      'Twitch ya da Kick sohbetine !join ya da senin seçtiğin katılım kelimesini yazarak. Kelimeden sonra yazdıkları her şey, örneğin oyun içi adları, isimlerinin yanında görünür. Tekrar yazmak hiçbir şeyi değiştirmez, !leave ise onları sıradan çıkarır.',
    faq2Q: 'İzleyicileri kim çağırabilir?',
    faq2A:
      'Sen ve modların, !next ile. !next Başına Oyuncu ayarındaki sayı kadar ya da !next 3 gibi yazdığın sayı kadar izleyiciyi çağırır ve onları şu an oynuyor olarak gösterir.',
    faq3Q: 'OBS kapanırsa ya da Tarayıcı Kaynağı yenilenirse ne olur?',
    faq3A:
      "Sıra OBS'in içinde kaydedilir, bu yüzden olduğu gibi geri gelir, sonraki yayında da. Sıfırdan başlamak için !queue clear yaz.",
    faq4Q: 'Aynı anda çekiliş de yapabilir miyim?',
    faq4A:
      'İkisi de varsayılan olarak !join kullanır, yani tek bir mesaj ikisine birden katılır. Sıraya Katılım Kelimesi kutusundan !play gibi kendine ait bir kelime ver.',
  },
  leaderboard: {
    breadcrumb: 'Destekçi Sıralaması Kurulumu',
    title: 'Destekçi Sıralaması Kurulumu',
    intro:
      "Twitch ve Kick için bir liderlik tablosu. İki sohbetten en çok abonelik hediye edenleri ya da en çok Bits ve Kicks gönderenleri sıralar, istersen de son aboneliği, hediye aboneliği, cheer'ı ve raid'i yayın etiketi olarak gösterir. Toplamlar OBS'te kaydedilir ve sen sıfırlayana kadar saymaya devam eder.",
    sectionBoard: 'Tablo',
    board: 'Göster',
    boardTip:
      "En çok hediye, hediye aboneliklere göre sıralar. En çok cheer, Bits ve Kicks miktarına göre sıralar. Son gelenler en yeni aboneliği, hediyeyi, cheer'ı ve raid'i gösterir.",
    boards: {
      gifts: 'En çok hediye',
      cheers: 'En çok cheer',
      latest: 'Son gelenler',
    },
    defaultTitles: {
      gifts: 'Hediye Sıralaması',
      cheers: 'Cheer Sıralaması',
      latest: 'Son Destekçiler',
    },
    rows: 'Gösterilen Sıra Sayısı',
    rowsTip: 'Tablonun kaç sıra göstereceği.',
    titleTip: 'Tablonun üstünde görünür. Başlık istemiyorsan boş bırak.',
    sectionCommands: 'Sohbet Komutları',
    commandsIntro:
      'Tabloyu sen ve modların Twitch ya da Kick sohbetinden sıfırlayabilirsiniz, örneğin her yayının ya da her ayın başında.',
    cmdReset: 'Bütün toplamları ve son destekçileri sıfırlar',
    previewTitle: 'Destekçi Sıralaması Önizlemesi',
    previewIframeTitle: 'Destekçi Sıralaması Önizlemesi',
    previewHint: 'Önizlemede sahte destekler gelir. Yayında sadece kendi sohbetin sayılır.',
    guideStep3: 'Genişliği 440 ve yüksekliği 380 olarak ayarla.',
    guideStep4:
      'Her yayında tertemiz bir tablo mu istiyorsun? Yayına başlarken sohbete !top reset yaz.',
    overlay: {
      noGifts: 'Henüz hediye yok',
      noCheers: 'Henüz cheer yok',
      giftAmount: '{count} hediye',
      bits: '{amount} Bits',
      kicks: '{amount} Kicks',
      months: '{months} ay',
      viewers: '{viewers} izleyici',
      none: 'Henüz kimse yok',
      latest: {
        sub: 'Son abone',
        gift: 'Son hediye',
        cheer: 'Son cheer',
        raid: 'Son raid',
      },
    },
    faq1Q: 'Toplamlar ne zamana kadar birikir?',
    faq1A:
      "Sen sıfırlayana kadar. Toplamlar OBS'in içinde kaydedilir ve yayından yayına saymaya devam eder. Yeni bir tablo başlatmak için !top reset yaz, örneğin her yayında ya da her ay.",
    faq2Q: 'Bits ve Kicks birlikte nasıl sıralanıyor?',
    faq2A:
      "Bir Bit ile bir Kick aynı sayılır, böylece bir izleyicinin cheer'ları tek bir tabloda toplanır. Twitch ve Kick'teki aynı isim, her platform için ayrı bir sıra alır.",
    faq3Q: 'Hediye olarak ne sayılıyor?',
    faq3A:
      "Twitch ve Kick'teki her hediye abonelik, abonelik başına bir: 5'li bir hediye, hediye edenin toplamına 5 ekler.",
    faq4Q: 'Bağışlar ve takipler neden tabloda yok?',
    faq4A:
      "İki platform da giriş yapılmamış bir sayfaya bağışları ya da takipleri göstermiyor, bu tablo da senden hiç giriş yapmanı istemiyor. Abonelikler, hediyeler, Bits, Kicks ve raid'ler doğrudan herkese açık sohbetten gelir.",
  },
  lowerThird: {
    breadcrumb: 'Alt Bant Kurulumu',
    title: 'Alt Bant Kurulumu',
    intro:
      "Yayının için animasyonlu bir alt bant, seçtiğin preset'in görünümüyle: bir bantta adın ya da programının adı, altında sırayla değişen satırlar. Sürekli ekranda kalabilir ya da belirlediğin sürelerle gelip gidebilir; bir kanal yazarsan modların da sohbetten kendi satırlarını ekrana çıkarabilir.",
    defaultTitle: 'Adın',
    defaultLine: 'Yayına hoş geldiniz!',
    sectionText: 'Yazılar',
    titleTip: 'Büyük satır, örneğin adın ya da programının adı.',
    lines: 'Satırlar',
    linesTip: 'Başlığın altındaki küçük satırlar. Birden fazla olursa sırayla değişir.',
    lineLabel: 'Satır {n}',
    removeLine: '{n}. satırı kaldır',
    addLine: '+ Satır Ekle',
    rotate: 'Satır Başına Saniye',
    rotateTip: 'Her satırın, sıradaki gelmeden önce ekranda ne kadar kalacağı.',
    hold: 'Ekranda Kalma Süresi',
    holdTip:
      'Bandın, her göründüğünde ekranda ne kadar kalacağı. Sıfır olursa sürekli ekranda kalır.',
    holdOff: 'Bant sürekli ekranda kalır.',
    pause: 'Gizli Kalma Süresi',
    pauseTip: 'Bandın, geri gelmeden önce ne kadar gizli kalacağı.',
    corner: 'Konum',
    cornerTip: "Bandın 1920×1080'lik bir sahnede duracağı yer.",
    sizeTip: 'Bandı tasarlandığı boyuttan büyütür ya da küçültür.',
    channelHint:
      'Kanal gerekmez. Kanal yazarsan sen ve modların bandı sohbetten !lt ile değiştirebilirsiniz.',
    sectionCommands: 'Sohbet Komutları',
    commandsIntro:
      'Kanalını yazdıysan sen ve modların bandı Twitch ya da Kick sohbetinden değiştirebilirsiniz.',
    cmdSay: 'Sırayla değişen satırların yerine kendi satırını gösterir',
    cmdClear: 'Sırayla değişen satırlara geri döner',
    cmdHide: 'Bandı gizler',
    cmdShow: 'Bandı geri getirir',
    testLine: '5 dakikaya dönüyorum!',
    testSay: 'Kendi Satırın',
    testClear: 'Temizle',
    testHide: 'Gizle',
    testShow: 'Göster',
    previewTitle: 'Alt Bant Önizleme',
    previewIframeTitle: 'Alt Bant Önizleme',
    previewHint:
      'Önizleme bandını 1080p bir sahnede gösterir. Süreli bir bant burada yayındakinden daha hızlı gelip gider.',
    guideStep3:
      'Genişliği 1920, yüksekliği 1080 yap, yani sahnenin boyutu. Bant seçtiğin köşede durur.',
    guideStep4:
      'Bandın sadece ara sıra görünmesini mi istiyorsun? Ekranda kalma süresini ayarla; bant, belirlediğin aradan sonra yeniden gelir.',
    faq1Q: 'Kanal gerekiyor mu?',
    faq1A:
      "Hayır. Bant, URL'den kendi başına çalışır. Twitch ya da Kick kanalını yalnızca modlarının onu sohbetten !lt ile değiştirmesini istiyorsan yaz.",
    faq2Q: 'Farklı satırlar gösterebilir mi?',
    faq2A:
      'Evet. 6 satıra kadar ekle; başlığın altında sırayla, her biri seçtiğin saniye kadar görünür. Bir modun !lt ile yazdığı satır, !lt clear yazılana kadar onların yerini alır.',
    faq3Q: 'Kendi kendine gelip gidebilir mi?',
    faq3A:
      'Evet. Ekranda ne kadar kalacağını ve ne kadar gizli kalacağını ayarla, bu sürelere göre kayarak girip çıkar. Sıfır olursa sürekli ekranda kalır.',
    faq4Q: "Diğer widget'larıma uyar mı?",
    faq4A:
      "Aynı preset'i seç; bant da Sohbet Kutusu, Yayın Uyarıları ve diğerleri gibi onun çerçevesini, yazı tiplerini ve renklerini alır.",
  },
  tasks: {
    breadcrumb: 'Görev Listesi Kurulumu',
    title: 'Görev Listesi Kurulumu',
    intro:
      'Twitch ve Kick için bir co-working görev listesi. Sen ve izleyicilerin iki sohbetten de !task ile görev ekleyip !done ile tamamlarsınız; liste de herkesin ilerlemesiyle birlikte yayında görünür. Senin görevlerin en başta durur, uzun bir liste de kendiliğinden kayar.',
    defaultTitle: 'Günün Görevleri',
    sectionList: 'Liste',
    titleTip: 'Listenin en üstünde görünür.',
    max: 'İzleyici Başına Açık Görev',
    maxTip: 'Bir izleyicinin aynı anda kaç bitmemiş görevi olabileceği.',
    keepDone: 'Biten Görevleri Tut',
    keepDoneTip:
      'Biten görevler işaretli halde listede kalır. Kapalıysa bittikleri anda listeden çıkar.',
    speed: 'Kaydırma Hızı',
    speedTip: 'Panele sığmayan bir listenin ne kadar hızlı kaydığı.',
    sectionCommands: 'Sohbet Komutları',
    commandsIntro:
      'Herkes kendi görevlerini Twitch ya da Kick sohbetinden ekler ve tamamlar. Listeyi ise sadece sen ve modların temizleyebilirsiniz.',
    cmdExample: '3. bölümü oku',
    cmdAdd: 'Görev ekler',
    cmdDone: 'Bitmemiş görevlerinden ilkini tamamlar',
    cmdDoneNumber: 'Bitmemiş görevlerinden ikincisini tamamlar',
    cmdEdit: 'Bitmemiş görevlerinden ilkini değiştirir',
    cmdRemove: 'Bitmemiş görevlerinden ilkini siler',
    cmdClearDone: 'Biten bütün görevleri listeden kaldırır',
    cmdRemoveViewer: 'Bir izleyicinin görevlerini listeden kaldırır',
    cmdClear: 'Listeyi boşaltır',
    previewTitle: 'Görev Listesi Önizlemesi',
    previewIframeTitle: 'Görev Listesi Önizlemesi',
    previewHint: 'Önizlemede sahte bir liste dolar. Yayında görevleri sadece senin sohbetin ekler.',
    testAdd: 'Görev Ekle',
    testDone: 'Bitti',
    testRemove: 'Sil',
    testClear: 'Hepsini Temizle',
    testTask: 'Deneme görevi {n}',
    guideStep3: 'Genişliği 480 ve yüksekliği 720 olarak ayarla.',
    guideStep4: 'Sohbete !task ve üzerinde çalıştığın işi yaz. Görev hemen listede belirir.',
    overlay: {
      empty: '!task ve üzerinde çalıştığın işi yaz',
    },
    faq1Q: 'İzleyiciler nasıl görev ekler?',
    faq1A:
      'Twitch ya da Kick sohbetine !task ve üzerinde çalıştıkları işi yazarlar, örneğin !task 3. bölümü oku. !done bitmemiş görevlerinden ilkini tamamlar, !edit onu değiştirir, !remove da siler. Herkes sadece kendi görevlerini değiştirebilir.',
    faq2Q: 'Kendi görevlerim nerede görünür?',
    faq2A:
      'Seninkiler listenin en başında durur. Onları da izleyicilerin gibi sohbetten !task ile eklersin.',
    faq3Q: 'Liste uzayınca ne olur?',
    faq3A:
      'Yavaşça aşağı kayar, sonda biraz bekler, sonra yeniden yukarı çıkar ve bu böyle sürüp gider. Modlar biten bütün görevleri !tasks cleardone ile kaldırabilir ya da !tasks clear ile baştan başlayabilir.',
    faq4Q: 'Görevler yayından sonra da kalır mı?',
    faq4A:
      "Evet. Liste OBS'in içinde kayıtlı, bu yüzden olduğu gibi geri gelir. Sonraki oturuma boş bir listeyle başlamak için !tasks clear yaz.",
  },
  weather: {
    breadcrumb: 'Hava Durumu Kurulumu',
    title: 'Hava Durumu Kurulumu',
    intro:
      'Seçtiğin her yerin canlı hava durumu yayınında: bir simge, sıcaklık ve havanın yazıyla anlatımı; yanında rüzgâr, nem ve önümüzdeki saatlerin ya da günlerin tahmini. Kendi kendine güncellenir; Twitch, Kick ya da başka herhangi bir platformla çalışır, kanal, hesap ya da API anahtarı istemez.',
    sectionPlace: 'Yer',
    place: 'Yer Bul',
    placeTip:
      'Bir şehir, ilçe ya da semt ara veya 41.0082, 28.9784 gibi koordinat yapıştır. Hava durumu o noktanındır ve orada kalır, seni takip etmez.',
    placePlaceholder: 'Şehir ara ya da koordinat yapıştır',
    placePicked: '{coords} için hava durumu.',
    placeNeeded:
      "Widget URL'ini almak için bir yer seç. O zamana kadar önizleme örnek bir hava durumu gösterir.",
    placeName: 'Yayında Görünen Ad',
    placeNameTip:
      "Overlay'in hava durumuyla birlikte gösterdiği ad. Yer seçince kendiliğinden dolar; değiştirebilir ya da hiç ad göstermemek için boş bırakabilirsin.",
    placeNamePlaceholder: 'ör. İstanbul',
    placePrivacy: 'İzleyiciler bu adı ve hava durumunu görür, koordinatları asla görmez.',
    style: 'Stil',
    styleTip:
      "Hava Uygulaması, seçtiğin arka planın üstünde yuvarlak rakamlar gösterir. HUD stilleri IRL HUD Overlay'in stilleridir: doğrudan sahnenin üstünde çerçeveli yazı, böylece hava durumu yanındaki HUD'a uyar.",
    styles: {
      app: 'Hava Uygulaması',
      retro: 'Retro HUD',
      modern: 'Modern HUD',
      medieval: 'Orta Çağ HUD',
      mmorpg: 'MMORPG HUD',
    },
    layout: 'Düzen',
    layoutTip:
      'Kart; yeri, büyük bir simgeyi ve sıcaklığı, altında rüzgâr, nem ve tahminle gösterir. Tek Satır; simgeyi, sıcaklığı, havayı ve yeri bir satıra sığdırır.',
    layouts: {
      card: 'Kart',
      pill: 'Tek Satır',
    },
    theme: 'Arka Plan',
    themeTip:
      'Hava durumunun arkasında koyu ya da açık bir panel, ya da hiçbiri: gölgeli beyaz yazı, doğrudan sahnenin üstünde.',
    themes: {
      dark: 'Koyu',
      light: 'Açık',
      clear: 'Yok',
    },
    corner: 'Konum',
    cornerTip: 'Hava durumunun sahnede durduğu köşe.',
    size: 'Boyut',
    sizeTip:
      "Hava durumunun büyüklüğü. %100'de 1080p bir sahneye oturur ve tarayıcı kaynağıyla birlikte ölçeklenir.",
    language: 'Dil',
    languageTip: "Overlay'in havayı ve günleri yazdığı dil.",
    sectionForecast: 'Tahmin',
    units: 'Birimler',
    unitsTip: 'Santigrat ve km/sa ya da Fahrenhayt ve mph.',
    unitOptions: {
      metric: '°C, km/sa',
      imperial: '°F, mph',
    },
    details: 'Rüzgâr ve Nem',
    detailsTip: 'Sıcaklığın altında rüzgâr hızı (estiği yönü gösteren bir okla) ve nem.',
    forecast: 'Tahmin Satırı',
    forecastTip:
      'Hava durumunun altında: üçer saat arayla önümüzdeki saatler ya da bugün ve sonraki üç gün, en yüksek ve en düşük sıcaklıklarıyla.',
    forecasts: {
      hours: 'Saatler',
      days: 'Günler',
      off: 'Kapalı',
    },
    clock12: '12 Saatlik Saat',
    clock12Tip: '15:00 yerine 3 PM gösterir.',
    timeZone: 'Saat Dilimi',
    timeZoneTip:
      'Tahminin saatleri ve günleri bu saate göre yazılır. IRL yayında OBS çoğu zaman başka bir yerde, örneğin bir bulut sunucusunda ya da evdeki bilgisayarda çalışır, o yüzden bulunduğun yeri seç.',
    dataCredit:
      "Hava durumu verisi Norveç Meteoroloji Enstitüsü MET Norway'den gelir ve CC BY 4.0 lisansıyla ücretsizdir. Lisansın istediği gibi overlay kaynağı küçük yazıyla belirtir.",
    dataLicense: 'Veri lisansı',
    conditions: {
      sunny: 'Güneşli',
      clear: 'Açık',
      mostlySunny: 'Çoğunlukla güneşli',
      mostlyClear: 'Çoğunlukla açık',
      partlyCloudy: 'Parçalı bulutlu',
      cloudy: 'Bulutlu',
      fog: 'Sisli',
      lightRain: 'Hafif yağmur',
      rain: 'Yağmurlu',
      heavyRain: 'Kuvvetli yağmur',
      showers: 'Sağanak',
      sleet: 'Karla karışık yağmur',
      snow: 'Karlı',
      thunder: 'Gök gürültülü fırtına',
    },
    today: 'Bugün',
    wind: 'Rüzgâr',
    humidity: 'Nem',
    credit: 'Veri: {source}',
    previewTitle: 'Hava Durumu Önizleme',
    previewIframeTitle: 'Hava Durumu Önizleme',
    previewHint:
      'Bir yer seçince gerçek hava durumunu, o zamana kadar örnek bir hava durumunu gösterir. Aşağıdaki düğmeler örnek havalar gösterir; Gerçek Hava seninkini geri getirir.',
    testTitle: 'Dene:',
    testSun: 'Güneşli',
    testClouds: 'Bulutlu',
    testRain: 'Yağmur',
    testStorm: 'Fırtına',
    testSnow: 'Kar',
    testNight: 'Gece',
    testLive: 'Gerçek Hava',
    sectionChat: 'Sohbet (isteğe bağlı)',
    channelHint:
      'Hava durumu için kanal gerekmez. Kanal eklersen sen ve modların sohbete !h weather yazarak onu gizleyip yeniden gösterebilirsiniz.',
    sectionCommands: 'Sohbet Komutları',
    commandsIntro:
      "URL'de kanal varsa sen ve modların bunu Twitch ya da Kick sohbetine yazarsınız. İzleyiciler yazarsa hiçbir şey değişmez.",
    cmdToggle: 'Hava durumunu gizler ya da yeniden gösterir',
    cmdToggleLong: "Aynısı, IRL HUD Overlay'in uzun yazımıyla",
    testToggle: 'Gizle / göster',
    widgetUrlTip:
      "Daha önce bir widget oluşturduysan URL'sini buraya yapıştır. Ayarların geri yüklenir, istediğini değiştirebilirsin.",
    widgetUrlPlaceholder: "Düzenlemek için widget URL'sini yapıştır",
    widgetUrlInvalid: "Bu bir Hava Durumu URL'si değil.",
    browserSourceHintSize: ' (önerilen boyut: 1920×1080, sahnenin tamamı).',
    guideTitle: 'Yayın Yazılımı Kurulumu (OBS, Streamlabs, XSplit vb.)',
    guideStep1:
      'Yayın yazılımında (OBS Studio, Streamlabs Desktop, XSplit, vMix, Lightstream, PRISM Live Studio vb.) bir Tarayıcı Kaynağı ekle.',
    guideStep2: "Kopyaladığın Hava Durumu URL'sini yapıştır.",
    guideStep3:
      'Genişliği 1920, yüksekliği 1080 yap, yani sahnenin boyutu. Hava durumu seçtiğin köşede durur.',
    guideStep4: 'Yayına başla. Hava durumu kendi kendine, yaklaşık yarım saatte bir güncellenir.',
    faq1Q: 'Hava durumu nereden geliyor?',
    faq1A:
      "Tahminleri bütün dünyayı kapsayan Norveç Meteoroloji Enstitüsü MET Norway'den. Verisi, kaynak belirtildiği sürece para kazanılan yayınlarda da ücretsiz kullanılabilir; bu yüzden overlay küçük yazıyla MET Norway'i anar. Kurulacak bir hesap ya da API anahtarı yok.",
    faq2Q: 'Ne sıklıkla güncellenir?',
    faq2A:
      "OBS, MET Norway yeni tahminin hazır olduğunu söylediğinde, yaklaşık yarım saatte bir yeni tahmin ister; overlay de kendiliğinden tahminin bir sonraki saatine geçer. Tahmin OBS'te kaydedilir, bu yüzden sayfa yenilenince ya da sahne değişince hava durumu hemen görünür.",
    faq3Q: 'Nerede olduğumu gösterir mi?',
    faq3A:
      'Yalnızca verdiğin adı gösterir. Hava durumu seçtiğin yerindir, seni takip etmez ve overlay koordinatları asla göstermez. IRL yayında bulunduğun şehri seç, yolculuk ettiğinde yeni bir URL yapıştır.',
    faq4Q: 'IRL HUD Overlay ile birlikte kullanabilir miyim?',
    faq4A:
      "Evet. İkisini de aynı sahneye ekle. Hava durumu sol üst köşede başlar; HUD'un sağ üstteki parasıyla ve sol alttaki mini haritasıyla çakışmaz.",
    faq5Q: 'Fahrenhayt gösterebilir mi?',
    faq5A:
      "Evet. Birimler'de °F, mph seç. Tahmin satırı 12 saatlik saat de gösterebilir ve overlay havayı sitenin yedi dilinden herhangi birinde yazabilir.",
  },
  frames: {
    breadcrumb: 'Yayın Çerçeveleri Kurulumu',
    title: 'Yayın Çerçeveleri Kurulumu',
    intro:
      "Kameran, sohbetin ya da bütün yayın ekranın için hazır çerçeveler, seçtiğin preset'in stilinde. Kanal bağlamana gerek yok, URL'yi OBS'e ekle, kameranı ya da sohbetini çerçevenin altına yerleştir.",
    sectionPiece: 'Çerçeve',
    piece: 'Neyin çerçevesi?',
    pieceTip:
      'Her parça ayrı bir tarayıcı kaynağı. Üçünü de aynı preset ile eklersen ekrandaki her şey birbirine uyar.',
    pieces: {
      camera: 'Kamera',
      chat: 'Sohbet',
      screen: 'Ekran',
    },
    pieceHints: {
      camera: 'Webcam için 16:9 çerçeve. Kameranı ortadaki boşluğa sığdır.',
      cameraPortrait:
        'Telefon kamerası ya da dik çevrilmiş webcam için 9:16 çerçeve. Kameranı ortadaki boşluğa sığdır.',
      chat: "Sohbet Kutusu için başlıklı, uzun bir çerçeve. Sohbet Kutusu'nu başlığın altına yerleştir.",
      screen: "Bütün yayının kenarına oturan ince bir çerçeve. Oyunun üstünü kapatmasın diye köşelerde süslenir.",
    },
    orientation: 'Yön',
    orientations: {
      landscape: 'Yatay',
      portrait: 'Dikey',
    },
    labelLabel: 'Yazı',
    labelTips: {
      camera: 'Kameranın üstündeki sekmede görünür, örneğin kanal adın. Boş bırakırsan sekme süslemeyle kalır.',
      chat: 'Sohbet çerçevesinin üstündeki sekmede görünür. Boş bırakırsan sekme süslemeyle kalır.',
      screen: 'Ekranın alt ortasındaki plakada görünür. Boş bırakırsan plaka çıkmaz.',
    },
    labelPlaceholder: 'Yazı yok',
    color: 'Renk',
    motion: 'Animasyonlar',
    motionTip:
      "Parlayan çizgiler, ışık geçişleri ve preset'e göre rün, meşale ya da kıvılcım gibi küçük hareketler. Kapatırsan çerçeve sabit durur.",
    previewTitle: 'Yayın Çerçevesi Önizleme',
    previewIframeTitle: 'Yayın Çerçevesi Önizleme',
    previewHint:
      'Önizlemedeki silüet ve sohbet satırları sadece yer tutucu. Yayında çerçevenin ortası şeffaftır, altındaki kameran ya da sohbetin görünür.',
    widgetUrlTip:
      "Daha önce bir çerçeve oluşturduysan URL'sini buraya yapıştır. Ayarların geri yüklenir, istediğini değiştirebilirsin.",
    widgetUrlPlaceholder: "Düzenlemek için çerçeve URL'sini yapıştır",
    widgetUrlInvalid: "Bu bir Yayın Çerçevesi URL'si değil.",
    browserSourceHintSize: ' (önerilen boyut: {width}×{height}).',
    guideTitle: 'Yayın Yazılımı Kurulumu (OBS, Streamlabs, XSplit vb.)',
    guideStep1:
      "Yayın yazılımında (OBS Studio, Streamlabs Desktop, XSplit, vMix vb.) bir Tarayıcı Kaynağı ekle ve çerçeve URL'sini yapıştır.",
    guideStep2:
      'Genişlik ve yüksekliği önerilen boyuta ayarla. Kare bir kamera için kendi ölçülerini yazabilirsin, çerçeve her boyuta uyar.',
    guideStep3:
      "Kaynaklar listesinde çerçeveyi kameranın ya da Sohbet Kutusu'nun üstüne taşı, sonra sahnede onların üstüne yerleştir.",
    guideStep4:
      'Kamerayı ortadaki boşluğu dolduracak kadar büyüt ama çerçevenin dış kenarından taşırma. 640 × 360 çerçevede 590 × 296, 360 × 640 dikey çerçevede 306 × 572 tam oturur.',
    faq1Q: 'Çerçeve kameramı ya da sohbetimi kendisi mi gösteriyor?',
    faq1A:
      "Hayır. Çerçevenin ortası şeffaf, sadece süsleme. Kameranı ve Sohbet Kutusu'nu OBS'e ayrı kaynak olarak ekleyip çerçevenin altına koyuyorsun.",
    faq2Q: 'Twitch ya da Kick hesabımı bağlamam gerekiyor mu?',
    faq2A:
      'Hayır. Çerçeve sohbet okumaz, kanal adı da istemez. Twitch, Kick ya da başka bir platformda yayın yapsan da aynı çalışır.',
    faq3Q: 'Kamera çerçevesini farklı bir boyutta kullanabilir miyim?',
    faq3A:
      "Evet. Dikey bir kamera için Yön'de Dikey'i seç, önerilen boyut 360 × 640 olur. Çerçeve tarayıcı kaynağının boyutuna göre çizilir, bu yüzden kare bir kamera için genişlik ve yüksekliği ona göre ayarlaman yeterli, süslemeler de o boyuta göre ölçeklenir.",
    faq4Q: 'Çerçevelerdeki çizimler oyunlardan mı alındı?',
    faq4A:
      "Hayır. Her çizim sıfırdan çizildi, oyun logosu ya da görseli içermez. Preset'ler o oyunların havasını yakalayan hayran yapımı stiller.",
  },
  countdown: {
    breadcrumb: 'Yayın Geri Sayımı Kurulumu',
    title: 'Yayın Geri Sayımı Kurulumu',
    intro:
      'Yayında henüz bir şeyin olmadığı anlar için geri sayım: yayına geçmeden önceki dakikalar, ortadaki mola ve kapatmadan önceki son dakikalar. Bir süre ver ya da başlamak istediğin saati yaz, görünümünü de seçtiğin preset belirlesin. Kanal yazmak zorunda değilsin ama yazarsan modların sohbetten süreyi uzatabilir.',
    scenes: {
      starting: {
        label: 'Başlangıç',
        title: 'Yayın Başlıyor',
        done: 'Yayındayız!',
        hint: 'Yayına geçmeden önce açık tuttuğun sahne için.',
      },
      break: {
        label: 'Mola',
        title: 'Birazdan Dönüyorum',
        done: 'Geri döndüm!',
        hint: 'Yayın ortasındaki molalar için: yemek, kısa bir ara, hızlı bir iş.',
      },
      ending: {
        label: 'Bitiş',
        title: 'Yayın Bitiyor',
        done: 'İzlediğiniz için teşekkürler!',
        hint: 'Son dakikalar için, sohbet ne kadar kaldığını görsün.',
      },
      pomodoro: {
        label: 'Pomodoro',
        title: 'Pomodoro',
        done: 'Mola zamanı!',
        hint: 'Odaklanma blokları için: 25 dakika çalışma, sonra mola.',
      },
    },
    sectionCountdown: 'Geri Sayım',
    scene: 'Neyin geri sayımı?',
    sceneTip: 'Yazıyı ve ikonu bu seçim belirler. Kendi yazılarını aşağıda yazabilirsin.',
    mode: 'Neye Göre Saysın',
    modes: {
      duration: 'Süreye göre',
      clock: 'Saate göre',
    },
    modeTip:
      'Süre, tarayıcı kaynağı yüklendiği anda başlar. Saat seçersen geri sayım hep o saatte biter, kaynağı saatler önce eklesen de olur.',
    duration: 'Süre',
    durationUnit: 'dk',
    durationTip: 'Geri sayımın ne kadar süreceği, 1 dakika ile 24 saat arası.',
    atLabel: 'Saat',
    atTip:
      "21:00 gibi 24 saatlik bir saat. OBS'in çalıştığı bilgisayarın saatinden okunur. O saat bugün geçtiyse geri sayım yarınkini hedefler.",
    atPlaceholder: '21:00',
    atInvalid: '21:00 gibi 24 saatlik bir saat yaz.',
    templatesLabel: 'Şablonlar',
    templatesTip: 'Tek tıkla yaygın bir süreyi ve başlığı doldur. Sonrasında değiştirebilirsin.',
    templates: {
      pomodoro: 'Pomodoro',
      shortBreak: 'Kısa mola',
      longBreak: 'Uzun mola',
    },
    ending: 'Sıfıra Gelince',
    endings: {
      text: 'Mesaj göster',
      hold: "00:00'da kalsın",
      hide: 'Gizlensin',
    },
    endingTip: 'Süre bitince, sen sahneyi değiştirene kadar ekranda ne kalacağı.',
    sectionText: 'Yazılar',
    titleLabel: 'Başlık',
    titleTip: 'Saatin üstünde görünür. Boş bırakırsan seçtiğin sahnenin hazır yazısı kullanılır.',
    titlePlaceholder: 'Sahnenin yazısı',
    noteLabel: 'Not',
    noteTip: 'Saatin altında tek satır, örneğin molanın sebebi. Boş bırakırsan görünmez.',
    notePlaceholder: 'Not yok',
    doneLabel: 'Sıfırdaki Mesaj',
    doneTip: 'Süre bitince saatin yerine geçer. Boş bırakırsan sahnenin hazır yazısı kullanılır.',
    doneHold: 'Gizlenme Süresi',
    doneHoldTip:
      'Sıfırdaki mesajın ekranda ne kadar kalacağı. Sıfır olursa sahneyi değiştirene kadar kalır.',
    doneHoldOff: 'Mesaj, sahneyi değiştirene kadar ekranda kalır.',
    iconLabel: 'Özel İkon',
    iconTip:
      'Seçili sahnenin ikonu yerine bir emoji ya da birkaç karakter, örneğin ☕. Boş bırakırsan sahne ikonu kullanılır.',
    iconPlaceholder: 'Sahne ikonu',
    emoteLabel: 'Kanal Emote',
    emoteTip:
      "Seçili sahne, yukarıdaki ikon kutusu yerine bu emote'u gösterir. Her kanalın abone emoteları ile kendi 7TV, BTTV ve FFZ setleri listelenir, genel ya da paylaşılan havuzlar listelenmez.",
    emoteNone: 'Emote yok',
    emoteLoading: "Emote'lar yükleniyor…",
    emoteEmpty: "Bu kanallar için kanal emote'u bulunamadı.",
    emoteNeedChannel: "Emote'ları yüklemek için yukarıya bir Twitch ya da Kick kanalı yaz.",
    emoteSearch: 'Emote ara',
    emoteRemove: "Emote'u kaldır",
    emoteClose: 'Kapat',
    unitSeconds: 'sn',
    look: 'Arka Plan',
    looks: {
      card: 'Panel',
      plain: 'Panelsiz',
    },
    lookTip: 'Saatin arkasında bir panel ya da yazılar doğrudan sahnenin üstünde.',
    color: 'Renk',
    zoom: 'Yakınlaştırma',
    zoomTip: 'Her şeyi büyütür ya da küçültür. Büyük göstermek için %150 ya da %200 seç.',
    showBar: 'İlerleme Barı',
    showBarTip: 'Saatin altında, süre azaldıkça boşalan bir bar.',
    motion: 'Animasyonlar',
    motionTip: 'Son dakikada saat nabız gibi atar. Kapatırsan her şey sabit durur.',
    sound: 'Ses',
    sounds: {
      chime: 'Melodi',
      bell: 'Zil',
      digital: 'Dijital',
      off: 'Kapalı',
    },
    soundTip:
      'Son saniyelerde tiktak ve sıfırda bir melodi. Varsayılan olarak kapalı; OBS’te ses, tarayıcı kaynağının sesi üzerinden çalar.',
    testSound: 'Sesi dene',
    channelsTip:
      'Sadece sohbet komutları için gerekli. Kanal yazmasan da geri sayım kendi başına çalışır.',
    sectionCommands: 'Sohbet Komutları',
    commandsIntro:
      'Kanalını yazarsan sen ve modların geri sayımı Twitch ya da Kick sohbetinden değiştirebilirsiniz, örneğin klavye başında değilken başlangıcı biraz ertelemek için. `!cd`, `!countdown` yazılabilen her yerde çalışır.',
    cmdAdd: 'İstediğin kadar süre ekler: 57m, 90s ya da 1h30m gibi',
    cmdRemove: 'Süreden düşer',
    cmdSet: 'Kalan süreyi ayarlar',
    cmdPause: 'Duraklatır, start ile devam eder',
    cmdReset: 'Geri sayımı baştan başlatır',
    cmdCancel: "İptal edip overlay'i gizler; herhangi bir komut geri getirir",
    cmdScene:
      'Starting, break, ending veya pomodoro sahnesine geçirir ve süreyi ayarlar (yazılmazsa 10m, pomodoro için 25m); sonrasındaki yazı başlık, | not ise not olur',
    cmdTitle: 'Başlığı değiştirir; boş bırakılırsa kurulumdaki yazıya döner',
    cmdNote: 'Saatin altındaki notu değiştirir; boş bırakılırsa kurulumdaki nota döner',
    previewTitle: 'Yayın Geri Sayımı Önizleme',
    previewIframeTitle: 'Yayın Geri Sayımı Önizleme',
    previewHint:
      'Önizleme hızlı akar, bütün geri sayımı görürsün, sonra baştan başlar. Yayında gerçek zamanlı sayar.',
    testTitle: 'Dene:',
    testAdd: '+1 dk',
    testRemove: '−1 dk',
    testPause: 'Duraklat',
    testFinish: 'Sıfıra Atla',
    widgetUrlTip:
      "Daha önce bir geri sayım oluşturduysan URL'sini buraya yapıştır. Ayarların geri yüklenir, istediğini değiştirebilirsin.",
    widgetUrlPlaceholder: "Düzenlemek için geri sayım URL'sini yapıştır",
    widgetUrlInvalid: "Bu bir Yayın Geri Sayımı URL'si değil.",
    browserSourceHintSize: ' (önerilen boyut: 1920×1080).',
    guideTitle: 'Yayın Yazılımı Kurulumu (OBS, Streamlabs, XSplit vb.)',
    guideStep1:
      "Başlangıç, mola ya da bitiş sahnene bir Tarayıcı Kaynağı ekle ve geri sayım URL'sini yapıştır.",
    guideStep2: 'Genişliği 1920 ve yüksekliği 1080 olarak ayarla, saat sahnenin ortasında dursun.',
    guideStep3:
      '"Sahne etkin olduğunda tarayıcıyı yenile" seçeneğini işaretle, böylece o sahneye her geçişte geri sayım baştan başlar.',
    guideStep4:
      'Başlatmak için sahneye geç. Kanalını yazdıysan sen yokken bir modun !countdown add 5m ile süreyi uzatabilir.',
    faq1Q: 'Geri sayım ne zaman başlar?',
    faq1A:
      'Tarayıcı kaynağı yüklendiği anda: OBS açıldığında ya da "Sahne etkin olduğunda tarayıcıyı yenile" işaretliyse o sahneye geçtiğinde. Böylece mola geri sayımı sen daha yayındayken bitmez, BRB sahnene her geçişte baştan başlar. Sahneye sonra döndüğünde geri sayım kaldığı yerden devam etmez, baştan başlar.',
    faq2Q: "Duyurduğum saate, mesela 21:00'a geri sayabilir mi?",
    faq2A:
      "Evet. Neye Göre Saysın kısmında Saate göre'yi seç ve 21:00 yaz. Saati OBS'in çalıştığı bilgisayardan okur, yani kaynağı saatler önce eklesen de 21:00'da biter. 21:00 bugün geçtiyse yarınkini hedefler.",
    faq3Q: 'Twitch ya da Kick hesabımı bağlamam gerekiyor mu?',
    faq3A:
      "Hayır. Geri sayım kendi başına çalışır, ne kanal ne de giriş gerekir. Kanalı sadece !countdown komutlarını istiyorsan yazarsın, o zaman da diğer widget'lar gibi herkese açık sohbetini okur.",
    faq4Q: 'Sıfıra gelince ne oluyor?',
    faq4A:
      'Sıfıra Gelince kısmında ne seçtiysen o: "Yayındayız!" gibi bir mesaj, 00:00\'da duran saat ya da kaybolup sahneyi boş bırakan overlay. Sahneyi senin yerine değiştirmez.',
  },
  poll: {
    breadcrumb: 'Sohbet Anketi Kurulumu',
    title: 'Sohbet Anketi Kurulumu',
    intro:
      'Twitch ve Kick için sohbet anketi. Sen ya da bir mod sohbetten anket başlatırsınız, izleyiciler numara yazarak oy verir, barlar da yayında canlı dolar. İki sohbetten gelen oylar tek ankette toplanır, her izleyici bir kez sayılır, süre bitince de kazanan ekrana gelir.',
    sectionPoll: 'Hazır Anket',
    question: 'Soru',
    questionTip: 'Seçeneklerin üstünde görünür. Soruyu yayında sesli soracaksan boş bırak.',
    questionPlaceholder: 'Sırada ne oynayalım?',
    options: 'Seçenekler',
    optionsTip:
      'İzleyiciler bir seçeneğin yanındaki numarayı ya da seçeneğin kendisini yazarak oy verir. En fazla 6 seçenek.',
    optionLabel: 'Seçenek {n}',
    optionPlaceholder: 'Seçenek {n}',
    removeOption: '{n} seçeneğini kaldır',
    addOption: '+ Seçenek Ekle',
    pollHint:
      "URL'de saklanır. Sohbete {command} yazınca ekrana gelir. Modlar da istedikleri an sohbetten yeni bir anket yazabilir.",
    sectionVoting: 'Oylama',
    duration: 'Anket Süresi',
    durationTip:
      'Bir anketin ne kadar süre oy toplayacağı. Bir mod sohbetten tek bir ankete farklı süre verebilir, erken bitirebilir ya da süre ekleyebilir.',
    durationOff: 'Süre yok: anket, bir mod !poll end yazana kadar açık kalır.',
    hold: 'Sonuç Gösterim Süresi',
    holdTip:
      'Oylama bittikten sonra sonuçların ekranda ne kadar kalacağı. Sonra anket ekrandan çıkar.',
    holdOff: 'Sonuçlar, bir sonraki ankete ya da !poll cancel yazılana kadar ekranda kalır.',
    delay: 'Yayın Gecikmesi',
    delayTip:
      'İzleyiciler yayınını sohbetten birkaç saniye geriden izler, bu yüzden "1 saniye kaldı" anında yazılan oy sohbete geç düşer. Süre bittikten sonra oylar bu kadar saniye daha sayılır. Twitch ve Kick genelde 2 ile 10 saniye geriden gelir.',
    voters: 'Kimler Oy Verebilir',
    votersTip: 'Aboneler seçeneği, abone ya da kurucu (founder) rozeti olanlar ve sen demek.',
    votersAll: 'Herkes',
    votersSubs: 'Aboneler',
    subWeight: 'Abone Oyunun Değeri',
    subWeightTip: 'Bir abonenin oyu bu kadar sayılır. Anket bunu ekranda da yazar.',
    subWeightValue: '{n}×',
    change: 'İzleyiciler Oyunu Değiştirebilir',
    changeTip:
      'Açıkken başka bir numara yazan izleyicinin oyu oraya geçer. Kapalıyken ilk oy geçerli kalır. İki durumda da her izleyici bir kez sayılır.',
    blind: 'Sonuçları Sona Kadar Gizle',
    blindTip:
      'Oylama açıkken barlar gizli kalır, böylece ilk oylar diğerlerini etkilemez. Sadece oy sayısı görünür.',
    labels: 'Oy Biçimi',
    labelsTip:
      'İzleyicilerin oy vermek için yazdığı ve ankette her seçeneğin yanında görünen işaret: 1 2 3 ya da A B C.',
    labelsNumbers: '1 2 3',
    labelsLetters: 'A B C',
    color: 'Renk',
    position: 'Konum',
    positionTip: "Anketin Tarayıcı Kaynağı'nda duracağı yer. Seçenek sayısına göre oradan uzar.",
    positionTop: 'Üst',
    positionBottom: 'Alt',
    language: 'Anket Dili',
    languageTip:
      'Anketteki kelimelerin dili, örneğin "Sonuçlar" ya da hızlı anketteki Evet ve Hayır.',
    unitMinutes: 'dk',
    unitSeconds: 'sn',
    sectionCommands: 'Sohbet Komutları',
    commandsIntro:
      'Anketleri sen ve modların Twitch ya da Kick sohbetinden yönetirsiniz. Yeni bir anketin parçalarını | ile ayır.',
    exampleQuestion: 'Soru',
    cmdNew: '2 ile 6 arası seçenekli yeni bir anket başlatır',
    cmdNewTime: 'Aynısı, kendi süresiyle: 90s, 2m ya da 1:30 gibi',
    cmdYesNo: 'Hızlı bir Evet ya da Hayır anketi başlatır',
    cmdStart: 'Bu sayfadaki hazır anketi başlatır',
    cmdExtend: 'Ankete istediğin kadar süre ekler: 45s ya da 2m gibi',
    cmdEnd: 'Oylamayı hemen bitirir ve sonuçları gösterir',
    cmdCancel: 'Anketi ekrandan kaldırır',
    votingIntro:
      "İzleyiciler sadece numarayı (2), !vote 2 ya da seçeneğin kendisini yazarak oy verir. \"2 olsun\" gibi fazladan bir şey içeren mesaj sayılmaz. Twitch'in /vote komutu Twitch'in kendi anketleri için, o yüzden sohbete numarayı yazmalarını söyle.",
    previewTitle: 'Sohbet Anketi Önizleme',
    previewIframeTitle: 'Sohbet Anketi Önizleme',
    previewHint:
      'Önizlemede sahte izleyicilerin oy verdiği bir anket gerçek zamandan hızlı oynar, bitince sıradaki başlar. Yayında anket sadece sen ya da bir mod başlattığında ekrana gelir.',
    testTitle: 'Dene:',
    testVotes: '+{count} Oy',
    testExtend: '+30 sn',
    testEnd: 'Hemen Bitir',
    testNew: 'Yeni Anket',
    widgetUrlTip:
      "Daha önce bir widget oluşturduysan URL'sini buraya yapıştır. Ayarların geri yüklenir, istediğini değiştirebilirsin.",
    widgetUrlPlaceholder: "Düzenlemek için widget URL'sini yapıştır",
    widgetUrlInvalid: "Bu bir Sohbet Anketi URL'si değil.",
    browserSourceHintSize: ' (önerilen boyut: 640×560).',
    guideTitle: 'Yayın Yazılımı Kurulumu (OBS, Streamlabs, XSplit vb.)',
    guideStep1:
      'Yayın yazılımında (OBS Studio, Streamlabs Desktop, XSplit, vMix, Lightstream, PRISM Live Studio vb.) bir Tarayıcı Kaynağı ekle.',
    guideStep2: "Kopyaladığın sohbet anketi URL'sini yapıştır.",
    guideStep3: 'Genişliği 640 ve yüksekliği 560 olarak ayarla.',
    guideStep4:
      'Anket başlayana kadar kaynak boş kalır. Sohbete !poll start ya da !poll Soru | A | B yaz.',
    faq1Q: 'İzleyiciler nasıl oy veriyor?',
    faq1A:
      'Sohbete seçeneğin numarasını yazarak, örneğin 2. !vote 2 ya da seçeneğin kendisini yazmak da olur. Büyük küçük harf fark etmez, Türkçe karakterli de karaktersiz de yazılabilir. Mesajın tamamı oy olmalı, yani "2 olsun" ya da 4Head sayılmaz.',
    faq2Q: 'Bir izleyici birden fazla oy verebilir mi?',
    faq2A:
      'Hayır. Her Twitch ya da Kick hesabı bir kez sayılır. Oy değiştirme açıksa yeni yazılan numara oyu taşır, asla ikinci bir oy eklemez. Anket açıkken bir mod bir hesabı susturursa ya da banlarsa o hesabın oyu düşer, bu da spam botlarına karşı işe yarar.',
    faq3Q: "Twitch'in ya da Kick'in kendi anketi varken neden bunu kullanayım?",
    faq3A:
      "Bu anket Twitch ve Kick'ten gelen oyları tek bir sonuçta toplar ve iki platformda da aynı çalışır. Twitch'in kendi anketleri giriş yapmadan okunamıyor, bu overlay ise senden hiçbir zaman giriş yapmanı istemiyor. Affiliate ya da Partner olman da gerekmiyor.",
    faq4Q: 'OBS kapanırsa ya da Tarayıcı Kaynağı yenilenirse ne olur?',
    faq4A:
      "Anket ve oylar OBS'in içinde kayıtlı, bu yüzden kaldığı yerden geri gelir. OBS kapalıyken de süre işlemeye devam eder ama o arada yazılan oyları göremez.",
    faq5Q: 'Süre sıfıra indikten sonra oylar neden hâlâ sayılıyor?',
    faq5A:
      'İzleyiciler yayınını sohbetin birkaç saniye gerisinden izler, yani onların ekranında 1 saniye kaldığında süre sohbette çoktan bitmiştir. Yayın Gecikmesi oyları birkaç saniye daha sayar (varsayılan 5 saniye), kazanan da bundan sonra çıkar.',
    overlay: {
      label: 'Anket',
      closing: 'Son oylar',
      results: 'Sonuçlar',
      tie: 'Berabere',
      tieHint: 'Berabere kaldı!',
      winner: 'Kazanan: {option}',
      noVotes: 'Oy gelmedi',
      hidden: 'Sonuçlar oylama bitince görünür',
      howTo: 'Sohbete {first} ile {last} arası yaz',
      howToTwo: 'Sohbete {first} ya da {second} yaz',
      howToLetters: 'Sohbete {first} ile {last} arası bir harf yaz',
      subsOnly: 'Sadece aboneler',
      subBonus: 'Abone oyu ×{n}',
      votes: '{count} oy',
      voteOne: '1 oy',
      yes: 'Evet',
      no: 'Hayır',
      sampleQuestion: 'Sırada ne oynayalım?',
      sampleOption1: 'Korku oyunu',
      sampleOption2: 'Speedrun',
      sampleOption3: 'İzleyicilerle oyun',
    },
  },
  streamAlerts: {
    breadcrumb: 'Yayın Uyarıları Kurulumu',
    title: 'Yayın Uyarıları Kurulumu',
    intro:
      "Twitch ve Kick için animasyonlu yayın uyarıları. Yeni abonelik, hediye abonelik, Bits, Kicks ve raid'lerin her birinin kendi ikonu ve sesi var, uyarılar sırayla ekrana gelir. Rengi seç, başlıkları kendine göre değiştir ve uyarı çıkaracak en küçük hediyeyi, cheer'ı ya da raid'i belirle.",
    color: 'Renk',
    theme: 'Tema',
    themeTip:
      'Neon, köşeli ve bilim kurgu tarzı bir şerit, synth sesleriyle. Göksel ise yıldızların altında altın çizgili bir kart, çan sesleriyle.',
    themes: {
      neon: 'Neon',
      celestial: 'Göksel',
    },
    colorTip: 'Platform seçeneğinde Twitch uyarıları mor, Kick uyarıları yeşil görünür.',
    colors: {
      blue: 'Mavi',
      purple: 'Mor',
      pink: 'Pembe',
      red: 'Kırmızı',
      gold: 'Altın',
      green: 'Yeşil',
      platform: 'Platform (Twitch mor, Kick yeşil)',
    },
    language: 'Uyarı Dili',
    languageTip:
      "Uyarıda yazan kelimelerin dili. Bu seçim URL'de saklanır, OBS hangi dilde açılırsa açılsın değişmez.",
    sectionAlerts: 'Uyarılar',
    heading: 'Başlık',
    kindSub: 'Abonelikler',
    kindSubTip:
      'Her yeni abonelik ve yenileme, izleyicinin sohbette mesajıyla paylaştığı yenilemeler de dahil.',
    kindGift: 'Hediye Abonelikler',
    kindGiftTip: 'İçinde kaç abonelik olursa olsun, her hediye için tek uyarı.',
    kindBits: 'Bits ve Kicks',
    kindBitsTip: "Twitch'teki Bits cheer'ları ve Kick'te gönderilen Kicks.",
    kindRaid: "Raid'ler",
    kindRaidTip:
      'Başka bir kanal sana raid attığında çıkar, kaç izleyiciyle geldiğini de gösterir.',
    kindFollow: 'Takipler',
    kindFollowTip:
      "Twitch'te ve Kick'te her yeni takipçi. Takipler Senchabot üzerinden gelir, bu yüzden aşağıdaki bağlantı gerekir.",
    minGift: 'En Az Abonelik',
    minBits: 'En Az Miktar',
    minRaid: 'En Az İzleyici',
    sectionTiming: 'Süre ve Ses',
    duration: 'Ekranda Kalma Süresi',
    durationTip:
      'Her uyarının ekranda ne kadar kalacağı. Birkaç uyarı üst üste gelirse sırayla çıkar.',
    seconds: '{value} sn',
    volume: 'Ses Seviyesi',
    volumeTip: 'Her uyarı kendine ait kısa bir ses çalar. Sesi kapatmak için 0 yap.',
    volumeOff: 'Kapalı',
    showMessage: 'İzleyici Mesajını Göster',
    showMessageTip:
      'İzleyicinin aboneliğini yenilerken ya da Bits veya Kicks gönderirken yazdığı mesajı gösterir. Linkler gösterilmez, uzun mesajlar kısaltılır.',
    previewTitle: 'Yayın Uyarıları Önizleme',
    previewIframeTitle: 'Yayın Uyarıları Önizleme',
    previewHint:
      "Önizlemede sessiz örnek uyarılar gelir. Aşağıdaki düğmelerle bir uyarıyı sesiyle birlikte deneyebilirsin. Yayında sadece kendi kanalına gelen abonelik, hediye, cheer ve raid'ler görünür, Senchabot bağlıysa takipler de.",
    testTitle: 'Dene:',
    testSub: 'Abone',
    testGift: '{count} Hediye',
    testBits: '{amount} Bits/Kicks',
    testRaid: 'Raid',
    testFollow: 'Takip',
    testViewer: 'TestIzleyici',
    testMessage: 'Efsane yayın!',
    widgetUrlTip:
      "Daha önce bir widget oluşturduysan URL'sini buraya yapıştır. Ayarların geri yüklenir, istediğini değiştirebilirsin.",
    widgetUrlPlaceholder: "Düzenlemek için widget URL'sini yapıştır",
    widgetUrlInvalid: "Bu bir Yayın Uyarıları URL'si değil.",
    browserSourceHintSize: ' (önerilen boyut: 800×450).',
    guideTitle: 'Yayın Yazılımı Kurulumu (OBS, Streamlabs, XSplit vb.)',
    guideStep1:
      'Yayın yazılımında (OBS Studio, Streamlabs Desktop, XSplit, vMix, Lightstream, PRISM Live Studio vb.) bir Tarayıcı Kaynağı ekle.',
    guideStep2: "Kopyaladığın yayın uyarıları URL'sini yapıştır.",
    guideStep3:
      'Genişliği 800 ve yüksekliği 450 olarak ayarla, sonra kaynağı uyarıların çıkacağı yere taşı.',
    guideStep4:
      'OBS\'te sesi duymak için kaynak ayarlarında "OBS ile sesi kontrol etme" (Control audio via OBS) seçeneğini aç. Sonra Gelişmiş Ses Özellikleri (Advanced Audio Properties) penceresinde kaynağın Ses İzleme ayarını "İzleme Aktif Edildi" (Monitor and Output) yap.',
    faq1Q: 'Takip ve bağış uyarıları var mı?',
    faq1A:
      "Takip uyarısı var, kanalın Senchabot'a bağlıysa: Twitch ve Kick, giriş yapılmamış bir sayfaya yeni takipçileri göstermez, bu yüzden takipler Takipçi Hedefi'nde olduğu gibi Senchabot üzerinden gelir. Bağış uyarısı yok: iki platformun da kendine ait bir bağış sistemi yok.",
    faq2Q: 'Abonelik uyarısında ay sayısı ve izleyicinin mesajı görünüyor mu?',
    faq2A:
      "Evet. İzleyici abonelik yenilemesini sohbette paylaşırsa, Twitch'te de Kick'te de ay sayısı ve yazdığı mesajla bir uyarı çıkar. Twitch'te her abonelik uyarısında ay sayısı görünür. Kick çoğu abonelikte ay sayısını gönderiyor ama bazı kanallarda hiç göndermiyor, o zaman uyarıda sadece abone olduğu yazar.",
    faq3Q: 'Aynı anda çok sayıda uyarı gelirse ne olur?',
    faq3A:
      "Geldikleri sırayla tek tek gösterilir. 50'li bir hediye abonelik 50 değil, tek bir uyarı olarak çıkar.",
    faq4Q: 'Giriş yapmam ya da hesabımı bağlamam gerekiyor mu?',
    faq4A:
      "Hayır. Uyarılar abonelik, hediye, Bits, Kicks ve raid'leri herkese açık Twitch ve Kick sohbetinden okur, tıpkı giriş yapmamış bir izleyicinin gördüğü gibi. Sadece takip uyarıları için kanalının Senchabot'a bağlı olması gerekir.",
    alert: {
      subHeading: 'Yeni Abone',
      subDetail: 'abone oldu',
      resubDetail: '{months} aydır abone',
      giftHeading: 'Hediye Abonelik',
      giftDetail: '{count} abonelik hediye etti',
      giftDetailOne: 'bir abonelik hediye etti',
      bitsHeading: 'Yeni Cheer',
      bitsDetail: '{amount} Bits gönderdi',
      kicksHeading: 'Kicks',
      kicksDetail: '{amount} Kicks gönderdi',
      raidHeading: 'Raid Geldi',
      raidDetail: '{viewers} izleyiciyle raid attı',
      raidDetailOne: '1 izleyiciyle raid attı',
      raidDetailNoCount: 'raid attı',
      followHeading: 'Yeni Takipçi',
      followDetail: 'takip etti',
      anonymous: 'Anonim',
    },
  },
  raffle: {
    breadcrumb: 'Çekiliş Kurulumu',
    title: 'Çekiliş Kurulumu',
    intro:
      "Çekilişi sohbetten yap: izleyiciler !join gibi bir kelime yazarak katılır, kazananı tek tıkla çekersin. Twitch ve Kick'te çalışır. İstersen sadece abonelere açabilir, kazananı konfetiyle yayına taşıyabilirsin.",
    lockedTitle: 'Ayarlar kilitli',
    lockedDesc:
      "Çekiliş sürerken ya da çekim beklerken kurallar değişmez. Düzenlemek için Tümünü Sıfırla'ya bas.",
    platform: 'Platform',
    channelName: 'Kanal',
    sectionRules: 'Katılım Kuralları',
    entryKeyword: 'Katılım Kelimesi',
    keywordTip:
      'Mesaj tam olarak bu kelime olmalı ya da bu kelime ve bir boşlukla başlamalı. Büyük küçük harf fark etmez, bilinen botlar sayılmaz.',
    minDuration: 'En Kısa Süre (sn)',
    minDurationTip:
      "Başlat'a bastıktan sonra Kazanan Çek bu kadar saniye kilitli kalır, herkes yazmaya yetişsin.",
    subscribersOnly: 'Sadece Aboneler',
    subscribersOnlyTip:
      'Sadece abone ya da kurucu (founder) rozeti olanlar katılabilir. En az abonelik 1 ay olduğu sürece yayıncı olarak sen de katılabilirsin.',
    minSubMonths: 'En Az Abonelik (ay)',
    maxWinsPerUser: 'Kişi Başı Kazanma Sınırı',
    maxWinsTip:
      'Kazanan, katılımcı listesinden çıkar. Bu sınıra ulaşana kadar kelimeyi tekrar yazıp yeniden katılabilir.',
    maxWinsUnlimited: 'Sınırsız',
    resetConfig: 'Ayarları Sıfırla',
    controlTitle: 'Çekiliş Kontrolü',
    controlTip:
      "Çekiliş boyunca bu sayfa açık kalmalı. Sohbeti bu sayfa okur, kazananı overlay'e de bu sayfa gönderir.",
    statusIdle: 'Başlamadı',
    statusNeedsSetup: 'Başlatmak için kanal ve kelime gir.',
    statusRunning: 'Açık, {keyword} bekleniyor',
    statusStopped: 'Katılım kapandı',
    startRaffle: 'Çekilişi Başlat',
    stopRaffle: 'Katılımı Kapat',
    drawWinner: 'Kazanan Çek ({count} kişi)',
    drawLocked: 'Çekim {seconds} sn sonra açılır',
    lastWinner: 'Son kazanan',
    clear: 'Temizle',
    resetEntries: 'Katılımcıları temizle',
    resetWinners: 'Kazananları temizle',
    resetAll: 'Tümünü Sıfırla',
    winners: 'Kazananlar ({count})',
    participants: 'Katılımcılar ({count})',
    noWinners: 'Henüz kazanan yok.',
    noParticipants: 'Henüz katılan yok. İzleyiciler sohbete {keyword} yazarak katılır.',
    disqualify: 'Çıkar: {name}',
    confirmStart: 'Yeni çekiliş başlasın mı? Mevcut katılımcılar ve kazananlar silinecek.',
    confirmResetEntries: 'Katılımcı listesi temizlensin mi?',
    confirmResetWinners: 'Kazanan listesi temizlensin mi?',
    confirmResetAll:
      'Her şey sıfırlansın mı? Katılımcılar ve kazananlar silinir, kilit açılır. Ayarların olduğu gibi kalır.',
    overlayUrl: "Kazanan Overlay URL'si",
    overlayUrlTip:
      "Kazanan, tarayıcının BroadcastChannel özelliğiyle gönderilir ve çalıştığı tarayıcının dışına çıkamaz. Chrome'da açık bir çekiliş sayfası, OBS içindeki overlay'e ulaşamaz.",
    overlayUrlHint:
      "Kazanan, overlay'e sadece bu sayfa overlay ile aynı tarayıcıda ya da uygulamada açıksa ulaşır. Yayından önce bir deneme çekilişi yap.",
    overlayNextStep: 'Bu çekiliş sayfasını overlay ile aynı uygulamada çalıştır ve bir deneme çekilişi yap.',
    guideStep1: 'Platformu seç, kanal adını yaz, katılım kelimesini ve kuralları belirle.',
    guideStep2:
      "Kazananı yayında göstermek istiyorsan overlay URL'sini 1920×1080 tarayıcı kaynağı olarak ekle.",
    guideStep3:
      "Çekilişi Başlat'a bas. İzleyiciler sohbete kelimeyi yazarak katılır, istemediğin birini adının yanındaki ✕ ile çıkarırsın.",
    guideStep4:
      "Hazır olunca Kazanan Çek'e bas. Kazanan overlay'de sadece bu sayfa aynı tarayıcıda ya da uygulamada açıksa görünür, o yüzden yayından önce mutlaka dene.",
    faq1Q: 'Aynı kişinin iki kez kazanması nasıl engelleniyor?',
    faq1A:
      'Çekilen kazanan katılımcı listesinden çıkıp kazananlar listesine geçer. Kişi Başı Kazanma Sınırı 1 ise aynı çekilişte ne tekrar katılabilir ne de tekrar kazanabilir.',
    faq2Q: 'Şüpheli katılımcıları ya da botları çıkarabilir miyim?',
    faq2A:
      'Nightbot ve StreamElements gibi bilinen botlar zaten sayılmaz. Bunun dışında herhangi bir katılımcıyı adının yanındaki ✕ ile listeden çıkarabilirsin.',
    faq3Q: "Kazanan neden overlay'de görünmüyor?",
    faq3A:
      "Çekiliş sayfası kazananı BroadcastChannel ile gönderir, bu da sadece aynı tarayıcının içinde çalışır. Sayfa Chrome'da, overlay OBS'te açıksa mesaj hiç ulaşmaz. Çekiliş sayfasını overlay ile aynı uygulamada çalıştır ve yayından önce bir deneme çekilişi yap.",
    winner: 'Kazanan!',
    subMonthsShort: '{months} ay',
  },
  spinWheel: {
    breadcrumb: 'Çark Kurulumu',
    title: 'Çark Kurulumu',
    toolTitle: 'Çark',
    toolLocalNote:
      'Buradaki çevirmeler bu sayfada kalır, OBS overlay’ine asla ulaşmaz. Overlay’i yalnızca sohbetten gelen !spin çevirir.',
    intro:
      'Yayınların için dönen bir karar çarkı: izleyiciler Twitch ya da Kick sohbetine !spin yazar, çark OBS overlay’inde canlı döner; herkes için tek bir bekleme süresi vardır. Kanalsız hızlı sürümü istersen araç sayfasında çevir.',
    sectionOptions: 'Seçenekler',
    optionsLabel: 'Çark seçenekleri',
    optionsTip: 'Her satıra bir seçenek. Satıra 2x, 3x … ile başla, o seçenekten fazla dilim olur.',
    twoColors: 'İki renk',
    twoColorsTip:
      "Dilimler tüm renkler yerine iki renk arasında sırayla değişir: klasik görünümde turuncu ve mor, preset'te onun vurgu ve panel rengi. Preset seçiliyken varsayılan olarak açık. Dilim sayısı tekse ilk ve son dilim aynı renkte olur.",
    optionsPlaceholder: 'Zelda\nMario Kart\nTetris\nMinecraft',
    count: '{count} seçenek',
    shuffle: 'Karıştır',
    clear: 'Temizle',
    sectionChat: 'Sohbet çevirmeleri',
    permissionLabel: 'Kim çevirebilir',
    permissionTip: 'Burada ne seçersen seç, modlar ve yayıncı her zaman çevirebilir.',
    permAll: 'Herkes',
    permSubs: 'Sadece aboneler',
    permMods: 'Sadece modlar',
    cooldownLabel: 'Çevirmeler arası bekleme',
    cooldownTip:
      'Tüm sohbet için tek sayaç. Sayaç işlerken overlay beklemeyi gösterir, yeni !spin mesajları atlanır.',
    cooldownOff: '0 beklemeyi kapatır: her !spin hemen çevirir.',
    sectionSound: 'Ses',
    soundTip: 'Overlay’de tik ve kazanan sesleri. Sessiz çevirmek için kapat.',
    previewTitle: 'Çark',
    previewTip: 'Seçeneklerinle simüle çevirmeler. Sohbet burada kapalı; aşağıdaki düğmeyle çevir.',
    previewIframeTitle: 'Çark önizlemesi',
    testTitle: 'Dene',
    testSpin: 'Deneme çevirmesi',
    spin: 'Çarkı çevir',
    spinning: 'Dönüyor…',
    needTwo: 'Çevirmek için en az iki seçenek yaz.',
    soundOn: 'Ses açık',
    soundOff: 'Ses kapalı',
    winnerTitle: 'Kazanan!',
    history: 'Son kazananlar ({count})',
    clearHistory: 'Temizle',
    noHistory: 'Henüz çevirme yok. Kazananlar burada görünür.',
    overlayUrl: 'Overlay Adresi',
    widgetUrlTip: 'Bu adresi OBS’te Tarayıcı Kaynağı olarak ekle.',
    widgetUrlHint: 'Kanalların, seçeneklerin, iznin ve bekleme süren bu adreste durur.',
    browserSourceHintSize: ' (önerilen boyut: 800×800).',
    widgetUrlPlaceholder: 'Düzenlemek için mevcut bir çark adresi yapıştır',
    widgetUrlInvalid: 'Bu bir Çark overlay adresi değil.',
    overlayNextStep: 'Çarkı yayında çevirmek için sohbete !spin yaz.',
    sectionCommands: 'Sohbet komutları',
    commandsIntro: 'İzleyiciler çarkı sohbetten çevirir. Modlar ve yayıncı her zaman çevirebilir.',
    cmdSpin: 'Çarkı çevirir. Çark dönerken ya da bekleme işlerken atlanır.',
    commandsCooldownNote:
      'Kabul edilen her sohbet çevirmesinden sonra genel bekleme başlar. Overlay beklemeyi ekranda sayar.',
    cooldownWait: 'Sonraki çevirmeye {seconds} sn',
    overlayNeedTwo: 'Çevirmek için kurulum sayfasına en az iki seçenek yaz.',
    guideStep1: 'Twitch ve/veya Kick kanalını yaz.',
    guideStep2: 'Seçeneklerini Seçenekler kutusuna her satıra bir tane yaz.',
    guideStep3: 'Overlay adresini kopyala, OBS’e Tarayıcı Kaynağı olarak ekle (800×800).',
    guideStep4: 'İzleyiciler sohbete !spin yazar. Bekleme işlerken overlay beklemeyi gösterir.',
    faq1Q: 'Çarkı kim çevirebilir?',
    faq1A:
      'İzin verdiğin herkes: herkes, sadece aboneler ya da sadece modlar. Modlar ve yayıncı her zaman çevirebilir, kabul edilen her !spin genel beklemeyi başlatır.',
    faq2Q: 'Çarkı yayında nasıl gösteririm?',
    faq2A:
      'Overlay adresini kopyala, OBS’e 800×800 Tarayıcı Kaynağı olarak ekle. Çark orada !spin ile döner, beklemeyi ekranda sayar.',
    faq3Q: 'Seçeneklerim nerede saklanır?',
    faq3A:
      'Overlay adresinde; kanalların, iznin ve bekleme sürenle birlikte. Düzenlemek için adresi kurulum sayfasına geri yapıştır. Hızlı araç, tarayıcında ayrı bir liste tutar.',
    faq4Q: 'Giriş yapmam ya da bir şey bağlamam gerekir mi?',
    faq4A:
      'Hayır. Overlay, her izleyici gibi Twitch ve Kick herkese açık sohbetini anonim okur. Hesap yok, bağlanacak bir şey yok.',
    advancedTitle: 'Kanal puanlı gelişmiş bir çark mı istiyorsun?',
    advancedText:
      'Twitch ve Kick kanal puanlarıyla izleyicilerin çevirebildiği gelişmiş bir sürüm istersen, Senchabot panelindeki çarkı kullan.',
    advancedCta: 'Paneldeki çarkı aç',
  },
  alerts: {
    follow: 'Yeni Takipçi Geldi!',
    sub: 'Yeni Abone Geldi!',
    donate: 'Bağış Yaptı!',
    raid: 'Raid Geldi!',
  },
  emoteWallSetup: {
    breadcrumb: 'Emote Duvarı Kurulumu',
    title: 'Emote Duvarı Kurulumu',
    intro:
      "Sadece emote'tan oluşan mesajlar (Twitch, Kick ve Twitch kanalının 7TV, BTTV ve FFZ emote'ları) ekranda emote olarak belirir. Normal yazılı mesajlar varsayılan olarak atlanır, Tüm Emote'ları Göster açıksa onların içindeki emote'lar da çıkar. Sakin modda emote'lar rastgele bir noktada belirip süzülür ve kaybolur, Kaos modunda ekranın kenarından girip karşıya fırlar, Sekme modunda ekranın kenarlarından seker, Süzülme modunda iki yana sallanarak ekranın üstünden aşağı süzülür, Dönme modunda belirip kendi etrafında bir iki tur dönerek kaybolur, Patlama modunda emote'lar süreleri dolmadan patlayıp parçalara ayrılır, Rastgele modunda her emote'a altı moddan biri gelir.",
    sectionAnimation: 'Animasyon',
    sectionFilters: 'Filtreler',
    emotes: "Emote'lar",
    emotesTip:
      "İşaretli sağlayıcılar duvarda resim olarak çıkar. 7TV Twitch ve Kick'te, BTTV ve FFZ yalnızca Twitch'te çalışır. Twitch kanalın gerekli.",
    emotesNone: 'Kapalı',
    mode: 'Animasyon Modu',
    modeCalm: 'Sakin',
    modeChaos: 'Kaos',
    modeBounce: 'Sekme',
    modeGlide: 'Süzülme',
    modeSpin: 'Dönme',
    modeBurst: 'Patlama',
    modeRandom: 'Rastgele',
    modeTip:
      'Sakin: emote rastgele bir yerde belirir, süzülür ve solar. Kaos: rastgele bir kenardan fırlar, ekranın ortasıyla karşı kenar arasında bir yerde kaybolur. Sekme: kenarlardan seker, her çarpışta biraz daha hızlanır. Süzülme: iki yana sallanarak ekranın üstünden aşağı süzülür, alta varınca solar. Dönme: emote rastgele bir yerde belirir, kendi etrafında bir iki tur döner, sonra solar. Patlama: emote belirir, süresi dolmadan parçalara ve renkli kıvılcımlara ayrılarak patlar (bazen de sadece solar). Rastgele: her emote altı moddan rastgele biriyle belirir.',
    emoteSize: 'Emote Boyutu',
    duration: 'Görünür Süre (sn)',
    durationTip:
      "Her emote'un ekranda kalma süresi. Kaos modunda emote'lar ekranı bu sürenin bir kısmında geçer, yani daha erken kaybolur. Süzülme modunda emote'lar kabaca bu sürede aşağı iner. Patlama modunda emote'lar bu süre dolmadan patlar.",
    maxEmotes: 'Aynı Anda Maks. Emote',
    maxEmotesTip: 'Ekrandaki emote sayısı bunu geçerse en eskiler silinir.',
    subsOnly: 'Sadece Aboneler',
    subsOnlyTip:
      "Sadece abone ya da kurucu rozeti olanların ve senin emote'ların çıkar. Önizlemeye yansımaz.",
    subDurationX2: "Abone Emote'ları 2× Uzun",
    subDurationX2Tip:
      "Abone ya da kurucu rozeti olanların ve senin emote'ların ekranda iki kat uzun kalır.",
    showAllEmotes: "Tüm Emote'ları Göster",
    showAllEmotesTip:
      "Sadece emote'tan oluşan mesajlar değil, yazının arasındaki emote'lar da çıkar. Mesaj başına en fazla 5 tane. Önizlemeye yansımaz.",
    hypeMode: 'Hype Modu',
    hypeModeTip:
      'Bir emote ancak 15 saniye içinde en az 2 farklı kişi gönderince çıkar, sonra da en fazla 15 saniyede bir. Önizlemeye yansımaz.',
    spamBlock: 'Emote Spamını Engelle',
    spamBlockTip:
      "Biri 10 saniyede 3'ten fazla emote mesajı atarsa fazlası atlanır. Aynı emote'u 10 saniyede 2'den fazla atarsa sadece o emote atlanır. Önizlemeye yansımaz.",
    subEmotes: "Sadece Abone Emote'ları Göster",
    subEmotesTip:
      "Sadece kanallarının abone emote'ları göster. Global, 7TV, BTTV ve FFZ emote'lar atlanır. Önizlemeye yansımaz.",
    previewTitle: 'Emote Duvarı Önizleme',
    previewIframeTitle: 'Emote Duvarı Önizleme',
    previewHint: "Önizlemede örnek emote'lar uçuşur. Yayında emote'lar kendi sohbetinden gelir.",
    widgetUrlTip:
      "Daha önce bir widget oluşturduysan URL'sini buraya yapıştır. Ayarların geri yüklenir, istediğini değiştirebilirsin.",
    widgetUrlPlaceholder: "Düzenlemek için widget URL'sini yapıştır",
    widgetUrlInvalid: "Bu bir Emote Duvarı widget URL'si değil.",
    guideTitle: 'Yayın Yazılımı Kurulumu (OBS, Streamlabs, XSplit vb.)',
    guideStep1:
      'Yayın yazılımında (OBS Studio, Streamlabs Desktop, XSplit, vMix, Lightstream, PRISM Live Studio vb.) bir Tarayıcı Kaynağı ekle.',
    guideStep2: "Kopyaladığın emote duvarı URL'sini yapıştır.",
    guideStep3:
      'Genişlik ve yüksekliği tam tuval boyutuna ayarla (örn. 1920×1080) ve oyun görüntünün üstüne yerleştir.',
    browserSourceHintSize: ' (önerilen boyut: 1920×1080 tam tuval).',
    faq1Q: 'Hangi mesajlar yüzen emote tetikler?',
    faq1A:
      "Sadece emote'tan oluşan mesajlar: tek bir Kappa, arka arkaya emote'lar ya da Twitch, Kick, 7TV, BTTV ve FFZ emote'larının karışımı. Normal yazı mesajları, Tüm Emote'ları Göster açık değilse yok sayılır.",
    faq2Q: 'Emote duvarını kullanmak için giriş yapmam gerekiyor mu?',
    faq2A:
      'Giriş gerekmez. Emote Duvarı, her iki platformun herkese açık sohbet akışlarını anonim olarak dinler.',
  },
  plants: {
    classic: 'Klasik Filiz',
    rose: 'Gül',
    sunflower: 'Ayçiçeği',
    cactus: 'Kaktüs',
    tulip: 'Lale',
    pine: 'Çam Ağacı',
    lotus: 'Lotus',
    lily: 'Zambak',
    palm: 'Palmiye Ağacı',
    vine: 'Sarmaşık',
    waterOff: 'Kapalı',
    waterRain: 'Yağmur',
    waterSparkle: 'Parıltı',
  },
  guides: {
    breadcrumb: 'Rehberler',
    eyebrow: 'Rehber',
    published: '{date} tarihinde yayınlandı',
    onThisPage: 'Bu sayfada',
    covers: 'Kapsadığı araçlar',
    relatedTitle: 'İlgili rehberler',
    readGuide: 'Rehberi oku',
    allGuides: 'Tüm rehberler',
    openSetup: 'Kurulum sayfasını aç',
    index: {
      title: 'Rehberler',
      lead: "Her rehber tek bir soruyu adım adım cevaplıyor: OBS'e widget eklemek, Twitch ve Kick sohbetini birleştirmek, sohbeti OBS dock'unda okumak, yayın uyarıları eklemek, subathon sayacı kurmak, sohbet anketi yapmak, kameraya ve sohbete çerçeve eklemek, yayın için geri sayım koymak, sohbet çekilişi yapmak, sohbetten sahne değiştirmek, TikTok LIVE'ı overlay'lerine taşımak ve ücretsiz bir çoklu yayın kurulumu hazırlamak. Senchabot üzerinden gelen TikTok LIVE dışında hepsi ücretsiz ve giriş istemeyen araçlar için.",
      listLabel: 'Tüm rehberler',
      moreText:
        'Genel sorular için [sık sorulan sorulara](/faq) bak. Nelerin değiştiğini [yenilikler](/changelog) sayfasında bulabilirsin.',
    },
    obs: {
      title: "Senchabot widget'ı OBS'e Tarayıcı Kaynağı olarak nasıl eklenir?",
      short: "OBS'e widget ekleme",
      summary:
        'Tarayıcı Kaynağı ekleme adımları, her widget için doğru boyut, kapalı kalması gereken iki ayar ve widget boş görünürse yapılacak kontroller.',
      lead: "Senchabot widget'ları OBS'e Tarayıcı Kaynağı olarak eklenir: Kaynaklar panelinde + düğmesine bas, Tarayıcı'yı seç, kurulum sayfasından kopyaladığın adresi URL alanına yapıştır ve genişlikle yüksekliği widget'ın önerilen boyutuna ayarla. Giriş yapman ya da bir şey indirmen gerekmez, arka plan zaten şeffaf.",
      add: {
        title: "OBS'e Tarayıcı Kaynağı nasıl eklenir?",
        intro:
          "Kurulum sayfasında kanal adını yazıp Kopyala düğmesine bastıktan sonra OBS Studio'da şu adımları izle:",
        step1: "Widget'ın görüneceği sahneyi seç.",
        step2: "Kaynaklar panelinde + düğmesine tıkla ve listeden Tarayıcı'yı (Browser) seç.",
        step3: 'Kaynağa bir ad ver, örneğin "Sohbet Kutusu", ve Tamam\'a bas.',
        step4:
          'Açılan özellikler penceresinde URL alanını temizle ve kopyaladığın widget adresini yapıştır.',
        step5: 'Genişlik ve Yükseklik alanlarına aşağıdaki tablodaki değerleri yaz.',
        step6: "Tamam'a bas ve kaynağı sahnede istediğin yere sürükle.",
        note: '[Sohbet Kutusu kurulum sayfası](/setup/chat-widget) adresi kopyaladığında bu adımları önerilen boyutla birlikte gösterir. Emin olmak istersen adresi önce normal bir tarayıcı sekmesinde açıp çalıştığını gör.',
      },
      size: {
        title: 'Hangi widget için hangi boyut kullanılmalı?',
        intro:
          "Her widget'ın önerilen bir kaynak boyutu var. Bu değerleri OBS'teki Genişlik ve Yükseklik alanlarına yaz.",
        caption: "Senchabot widget'ları için önerilen Tarayıcı Kaynağı boyutları",
        colWidget: 'Widget',
        colSize: 'Genişlik × Yükseklik',
        colNote: 'Not',
        notSource: 'Kaynak değil',
        notes: {
          nowPlaying:
            'Kart ya da tek satır için geniş bir şerit. Daha büyük bir kaynak onu orantılı olarak büyütür.',
          emoteCombo:
            'Büyük bir emote ve sayısı için yer, altında da en iyi kombo. Sohbet bir kombo başlatana kadar boş kalır.',
          featured:
            'Tek seferde bir mesaj için geniş bir şerit. Uzun bir mesaj sığacak kadar küçülür, daha büyük bir kaynak da onu büyütür.',
          bitsGoal:
            "Abone Hedefi'yle aynı şerit: hedef barı ve üstünde her cheer'ın miktarının yükseleceği boşluk.",
          countdown: 'Tam 1080p tuval. Saat, başlangıç ya da BRB sahnenin ortasına oturur.',
          chatBox: 'Dikey sohbet sütunu. Kaynak büyüdükçe yazı büyümez, daha çok mesaj sığar.',
          emoteWall: "Tam 1080p tuval. Emote'lar ekranın her yerinde belirir.",
          subSprout: 'Bitki ve saksı bu alanın içinde büyür.',
          frames:
            "Kamera için 640x360, sohbet için 420x720, ekran için 1920x1080. Çerçeve verdiğin her boyuta uyar.",
          goal: "Hedef barı için geniş bir şerit, üstünde +1'lerin süzüleceği boşluk da var.",
          subathon:
            'Can barı, saat ya da halka için geniş bir şerit. Kaynağı büyütürsen sayaç da büyür.',
          poll: 'En fazla 6 seçenekli bir anket için alan. Üstte ya da altta durur, seçenek arttıkça uzar.',
          streamAlerts:
            'Uyarılar bu alanın ortasında tek tek çıkar. Kaynağı büyütürsen uyarı da büyür.',
          irlHud:
            'Tam 1080p bir tuval. Para ve mini harita seçtiğin köşelerde durur, dikey bir tuvale de sığar.',
          tasks: 'Liste için dikey bir panel. Liste uzayınca kendiliğinden kayar.',
          lowerThird: 'Tam 1080p tuval. Alt bant seçtiğin köşede durur.',
          leaderboard: 'Tablo için küçük bir panel, sahnenin bir köşesine sığacak boyutta.',
          queue:
            'Sıra için bir sütun: şu an kimin oynadığı, sırada kimin olduğu ve kaç kişinin beklediği.',
          credits:
            'Tam 1080p tuval. Sahneye geçtiğinde jenerik ekranın ortasında aşağıdan yukarı akar.',
          eventList:
            'Liste için bir sütun. Yeni etkinlikler üstten ya da alttan kayarak girer, kaynağı büyütürsen liste de büyür.',
          counter:
            "Sayaçların yan yana durduğu geniş bir şerit, üstünde +1'lerin süzüleceği boşluk da var. Alt alta düzen için 440x400.",
          weather:
            'Tam bir 1080p tuval. Hava durumu seçtiğin köşede durur, dikey bir tuvale de sığar.',
          raffle:
            "Kazanan overlay'i. Konfeti ekranın iki kenarından patlar, kazananın adı ortada çıkar.",
          obsBridge:
            "Görünür bir overlay değil. Aracı bir tarayıcı sekmesinde ya da OBS dock'unda açık tut.",
          spinWheel:
            'Çark, sohbetten gelen !spin ile 800×800 döner. Genel bekleme ekranda sayılır, çarkın üstündeki bekleme yazısına yer bırak.',
          socials:
            'Hesaplar şeridin ortasında tek tek çıkar. Yazı küçülmez, bu yüzden uzun bir kullanıcı adı için kaynağı daha geniş tut.',
        },
        fontNote:
          "Sohbet Kutusu'nda yazıyı büyütmek için kaynağı germe, kurulum sayfasındaki Yazı Boyutu ayarını kullan: 8 ile 72 piksel arası, varsayılan 18.",
      },
      transparent: {
        title: 'Arka planı şeffaf yapmak için bir şey gerekiyor mu?',
        p1: "Hayır. Sohbet Kutusu, Emote Duvarı, Sub Sprout, Subathon Timer, Yayın Uyarıları, Abone Hedefi, Yayın Çerçeveleri, Yayın Geri Sayımı, Sohbet Anketi, Sosyal Medya, Çark overlay'i ve çekiliş overlay'i şeffaf bir arka planla çizilir. Renk anahtarı (chroma key) ya da filtre eklemen gerekmez, OBS'in Özel CSS alanını da olduğu gibi bırakabilirsin.",
        p2: "Sohbet Kutusu açık renkli bir sahnede zor okunuyorsa Koyu Arka Plan ayarını aç. Widget'ın arkasına yarı saydam siyah bir zemin gelir, saydamlığını %0 ile %100 arasında seçersin (varsayılan %50). Her mesajın ayrı bir kutuda durmasını istersen Mesaj Arka Plan Kutusu'nu aç.",
      },
      settings: {
        title:
          '"Görünür değilken kaynağı kapat" ve "Sahne etkin olduğunda tarayıcıyı yenile" açık mı olmalı?',
        intro:
          'Senchabot widget\'larında ikisini de kapalı bırak. OBS\'te İngilizce adları "Shutdown source when not visible" ve "Refresh browser when scene becomes active". İkisi de sayfayı baştan yükler ve widget o ana kadar tuttuğu her şeyi unutur:',
        chatBox:
          'Sohbet Kutusu: mesajlar sadece kaynak açıkken gelir. Kaynak kapanıp açılırsa ekran boş başlar ve yalnızca yeni mesajları gösterir.',
        subSprout:
          "Sub Sprout: bitki OBS'in içinde kaydedilir, sayfa yeniden yüklenince ulaştığı aşamada kalır, ama kaynak kapalıyken gelen abonelikler onu büyütmez.",
        goal: "Abone Hedefi: sayı OBS'in içinde kaydedilir, sayfa yeniden yüklenince kaybolmaz, ama kaynak kapalıyken gelen abonelikler sayılmaz.",
        poll: "Sohbet Anketi: anket ve oylar OBS'in içinde kaydedilir, sayfa yeniden yüklenince kaybolmaz, ama kaynak kapalıyken yazılan oylar sayılmaz.",
        subathon:
          "Subathon Timer: kalan süre OBS'in içinde kaydedilir, sayfa yeniden yüklenince kaybolmaz. Kaynak kapalıyken sayaç geri saymaya devam eder ama o arada gelen abonelikleri göremez.",
        streamAlerts:
          "Yayın Uyarıları: sadece kaynak açıkken gelen abonelik, hediye, cheer ve raid'ler için uyarı çıkar. Kaynak kapalıyken gelenler için uyarı çıkmaz, sonradan da gösterilmez.",
        raffle:
          "Çekiliş overlay'i: kazananı sadece o an açık olan overlay alır. Kaynak kapalıyken çekilen kazanan ekrana gelmez.",
        emoteWall:
          "Emote Duvarı: emote'lar varsayılan olarak 5 saniye kaldığı için yenilemek bir şey kaybettirmez ama bir faydası da yok.",
        refresh:
          'Bir widget takılırsa kaynağa çift tıkla ve özellikler penceresindeki "Geçerli sayfanın önbelleğini yenile" (Refresh cache of current page) düğmesine bas. Bu, sayfayı bir kez yeniler.',
      },
      update: {
        title: "Widget'ı sonradan nasıl değiştiririm?",
        p1: "Ayarlar widget adresinin içinde durur, yani bir ayarı değiştirmek yeni bir adres demek. Kurulum sayfasında ayarı değiştir, yeni adresi kopyala, sonra OBS'te kaynağa çift tıklayıp URL alanındaki eski adresin yerine yapıştır.",
        p2:
          '[Sohbet Kutusu](/setup/chat-widget), [Emote Duvarı](/setup/emote-wall), [Sub Sprout](/setup/sub-growing-plant), [Subathon Timer](/setup/subathon-timer), [Yayın Uyarıları](/setup/stream-alerts), [Abone Hedefi](/setup/sub-goal), [Takipçi Hedefi](/setup/follower-goal), [Sayaç](/setup/counter), [Etkinlik Listesi](/setup/event-list), [Kapanış Jeneriği](/setup/end-credits), [İzleyici Sırası](/setup/viewer-queue), [Destekçi Sıralaması](/setup/top-supporters), [Alt Bant](/setup/lower-thirds), [Görev Listesi](/setup/task-list), [Emote Kombosu](/setup/emote-combo), [Öne Çıkan Mesaj](/setup/featured-message), [Bits & Kicks Hedefi](/setup/bits-goal), [Şimdi Çalıyor](/setup/now-playing), [Sohbet Anketi](/setup/chat-poll), [Yayın Çerçeveleri](/setup/stream-frames), [Sosyal Medya](/setup/socials), [Yayın Geri Sayımı](/setup/stream-countdown), [IRL HUD Overlay](/setup/irl-hud), [Hava Durumu](/setup/weather) ya da [Çark](/setup/spin-wheel) için baştan başlaman gerekmez. Mevcut adresini kurulum sayfasındaki Widget URL alanına yapıştır, kanalların ve bütün ayarların geri yüklenir. Değiştirmek istediğini değiştir ve yeni adresi kopyala.',
        p3: "OBS Bridge'de yapıştırma alanı yok, ayarları kurulum sayfasında yeniden girip yeni araç adresini kopyalarsın. Sahne seçimlerini ve yetkili kullanıcıları araç sayfasında da değiştirebilir, yeni adresi oradaki Güncel URL'yi Kopyala düğmesiyle alabilirsin. Eski adresler çalışmaya devam eder, güncellemek zorunda değilsin.",
      },
      troubleshoot: {
        title: "Widget OBS'te görünmüyorsa ne yapmalıyım?",
        intro: 'Çoğu zaman sebep kanal adıdır. Şu kontrolleri sırayla yap.',
        linkTitle: 'Widget adresinde kanal adı yerine link mi var?',
        linkBody:
          'Adreste sadece ad olmalı, örneğin `twitch=senchabot`. Kurulum sayfasındaki kanal alanları yapıştırılan linki ada çevirir, ama eski ya da elle düzenlenmiş bir adreste linkin tamamı kalmış olabilir; o zaman widget hiçbir sohbete bağlanamaz. Kurulum sayfasında yeni bir adres oluştur.',
        channelTitle: 'Kanal gerçekten var mı?',
        channelBody:
          "Adı yazım hatasına karşı kontrol et. Twitch'te olmayan bir kanal hata vermez, widget sadece boş kalır.",
        quietTitle: 'Sohbette henüz bir şey oldu mu?',
        quietBody:
          "Sohbet Kutusu ve Emote Duvarı sohbette bir şey olana kadar tamamen boş ve şeffaftır. Sohbete bir mesaj yaz; Emote Duvarı için varsayılan olarak sadece emote'tan oluşan bir mesaj gerekir, Tüm Emote'ları Göster açıksa normal mesajlardaki emote'lar da sayılır. Çekiliş overlay'i de sadece kazanan çekildiğinde görünür ve 10 saniye sonra kaybolur. Sub Sprout ise bitkiyi, Subathon Timer da sayacı hemen gösterir.",
        kickTitle: 'Kick kanalı bulunamadı mı?',
        kickBody:
          "Widget açılırken Kick kanalını kick.com üzerinden arar. Bu arama başarısız olursa, yani ad yanlışsa, kanal yoksa ya da Kick cevap vermezse, Kick mesajları gelmez. Kick adını kick.com adresinde göründüğü gibi yaz. Bazı Kick linklerinde addaki _ yerine - yazılır: kurulum sayfasındaki Kick Kanalı alanı kick.com'a sorar ve senin yerine linkteki yazılışa geçer.",
        tabTitle: 'Adres tarayıcıda çalışıyor mu?',
        tabBody:
          "Adresi normal bir tarayıcı sekmesinde aç. Orada çalışıp OBS'te çalışmıyorsa kaynağın URL alanını ve boyutunu kontrol et.",
      },
      ctaTitle: "Widget'ını seç ve adresini al",
      ctaText: "Her kurulum sayfası sana OBS'e yapıştıracağın hazır bir adres verir.",
    },
    chat: {
      title: "OBS'te Twitch ve Kick sohbeti birlikte nasıl gösterilir?",
      short: 'Twitch ve Kick sohbeti bir arada',
      summary:
        "Tek bir Sohbet Kutusu adresiyle iki sohbeti birleştirme, mesajın nereden geldiğini gösterme, emote'lar, bot gizleme ve alt şerit için yatay mod.",
      lead: "Sohbet Kutusu, Twitch ve Kick sohbetini tek bir Tarayıcı Kaynağı'nda birleştirir. Kurulum sayfasında Platformlar'dan İkisi'ni seç, iki kanal adını yaz ve oluşan tek adresi OBS'e 400 × 600 boyutunda ekle. Giriş gerekmez, iki sohbet de anonim olarak okunur.",
      setup: {
        title: "Twitch ve Kick sohbeti tek bir overlay'de nasıl birleştirilir?",
        step1: '[Sohbet Kutusu kurulum sayfasını](/setup/chat-widget) aç.',
        step2: "Platformlar'da İkisi'ni seç. Varsayılan zaten bu.",
        step3: 'Twitch Kanalı ve Kick Kanalı alanlarına sadece kanal adlarını yaz.',
        step4: 'Görünümü ayarla. Önizleme her değişikliği anında gösterir.',
        step5: "Widget URL'sini kopyala ve OBS'e 400 × 600 boyutunda Tarayıcı Kaynağı olarak ekle.",
        p1: 'Oluşan adreste iki kanal da yer alır, örneğin `/widgets/chat-widget?twitch=kanalin&kick=kanalin`. İki platform için ayrı kaynak eklemen gerekmez.',
        p2: 'Önizleme her zaman örnek sohbet oynatır. Böylece kanalında kimse yazmadan da ayarlarının yayında nasıl duracağını görürsün.',
      },
      restream: {
        title: 'Sohbet Kutusu yayınımı iki platforma aktarır mı?',
        p1: "Hayır. Sohbet Kutusu sadece sohbeti okur ve ekranda gösterir. Yayınını Twitch'e ya da Kick'e göndermez ve sohbete mesaj yazamaz. İki platformda aynı anda yayın yapmak için ayrı bir çoklu yayın (multistream) kurulumu gerekir, Sohbet Kutusu o yayına iki sohbeti birlikte getirir.",
        p2: "Moderasyon da overlay'e yansır: silinen mesajlar ve susturulan ya da banlanan kullanıcıların mesajları ekrandan kalkar.",
      },
      platform: {
        title: "Mesajın Twitch'ten mi Kick'ten mi geldiği nasıl görünür?",
        intro:
          'İki platform birlikteyken Platform Göstergesi her mesajın başında kaynağını gösterir. Üç seçenek var:',
        icon: 'Platform Simgesi (varsayılan): Twitch ya da Kick logosu.',
        name: 'Platform Adı: logo yerine `[twitch]` ya da `[kick]` yazısı.',
        none: 'Platformu Gizle: hiçbir işaret yok.',
        stripe:
          "Platform Renk Şeridi'ni açarsan her mesajın solunda ince bir çizgi çıkar: Twitch için mor, Kick için yeşil. Şerit açıkken göstergeyi gizleyip daha sade bir görünüm elde edebilirsin. Vurgulanan bir mesajda şeridin yerini vurgu rengi alır.",
      },
      look: {
        title: 'Hangi düzen, animasyon ve yazı tipleri var?',
        layoutTitle: 'Mesaj Düzeni',
        inline: 'Satır içi (varsayılan): kullanıcı adı ve mesaj aynı satırda.',
        stacked: 'Üst üste: kullanıcı adı üstte, mesaj altta.',
        card: 'Kart / Balon: her mesaj yarı saydam bir kartın içinde.',
        compact: "Kompakt: Twitch'e benzeyen sıkı satırlar, yazılar biraz daha küçük.",
        plain: 'Sade: Satır içi gibi, ama rozetler, kullanıcı adı ve mesaj arasında yalnızca bir boşluk var, addan sonra iki nokta yok.',
        animationTitle: 'Yeni mesaj animasyonu',
        animations:
          'On iki seçenek var: Sağdan kayarak gir (varsayılan), Soldan kayarak gir, Sağdan yumuşakça kayarak gir, Soldan yumuşakça kayarak gir, Sağdan belirerek büyü / ölçeklen, Soldan belirerek büyü / ölçeklen, Sağdan zıplayarak gir, Soldan zıplayarak gir, Sıralı, Solarak belir, Daktilo gibi yaz ve Animasyon yok. Sohbet hızlandığında Sağdan kayarak gir ile Soldan kayarak gir dışındaki animasyonlar kısalır. Mesajlar yarım saniyeden sık gelirse animasyon normal süresinin üçte birine kadar iner, böylece hiçbiri bir sonrakine yetişmekte zorlanmaz.',
        fontTitle: 'Yazı tipi ve boyutu',
        fonts:
          'Inter (varsayılan), Roboto, Nunito, JetBrains Mono, Source Serif 4 ve Sistem Varsayılanı yazı tipi. Yazı boyutu 8 ile 72 piksel arasında, varsayılan 18. Kalın Kullanıcı Adları ve Kalın Mesajlar ayrı ayrı açılır.',
      },
      duration: {
        title: 'Mesajlar ekranda ne kadar kalır?',
        p1: "Varsayılan olarak 30 saniye. Mesaj Süresi'nden 10 sn, 15 sn, 30 sn, 1 dk, 2 dk, 5 dk ya da Süresiz seçebilirsin.",
        p2: "Süresiz'de mesajlar kaybolmaz: yeni gelenler eskileri yukarı iter, kutuya sığmayanlar dışarıda kalır ve en fazla son 100 mesaj tutulur.",
      },
      emotes: {
        title: "Hangi emote'lar görünür?",
        intro:
          "Twitch'in ve Kick'in kendi emote'ları her zaman resim olarak görünür. Bunlara ek olarak üç sağlayıcıyı Emote'lar menüsünden açıp kapatabilirsin, üçü de varsayılan olarak açık.",
        caption: "Sohbet Kutusu'nda emote sağlayıcılarının desteklediği platformlar",
        colProvider: 'Sağlayıcı',
        colPlatforms: 'Çalıştığı platform',
        both: 'Twitch ve Kick',
        twitchOnly: 'Sadece Twitch',
        p1: "Kanal emote'ları ve global emote'lar birlikte yüklenir. Aynı isimde iki emote varsa kanal emote'u kazanır, sağlayıcılar arasındaki sıra 7TV, BTTV, FFZ. Kick mesajlarında 7TV, kanalın Kick hesabına bağlı emote setini kullanır. 7TV'de sadece Twitch hesabın bağlıysa Kick mesajları da o seti kullanır. Kapattığın sağlayıcının emote'ları düz yazı olarak kalır.",
      },
      filters: {
        title: 'Botlar ve komutlar nasıl gizlenir?',
        bots: 'Botları Gizle, bilinen bot hesaplarının mesajlarını ekrandan çıkarır: Nightbot, StreamElements, Streamlabs, Moobot, Fossabot, Wizebot, Sery_Bot, SoundAlerts, StreamlootsBot, KofiStreamBot, PokemonCommunityGame, OWN3D, Blerp, BotRix, KickBot, Kicklet ve Senchabot. Twitch\'te "Chat Bot", Kick\'te "Bot" rozeti taşıyan hesaplar da gizlenir.',
        commands:
          'Komutları Gizle, "!" ile başlayan her mesajı gizler; `!discord` ya da `!uptime` gibi komutlar ekranı doldurmaz. Botun komuta verdiği cevabı da saklamak için iki ayarı birlikte aç.',
        highlights:
          "Bunun tersine bazı mesajları öne çıkarmak için Vurgular var. Varsayılan olarak beşi de kapalı, istediklerini açman yeterli: kanalını etiketleyen ya da sana yanıt veren mesajlar, yanıtların üstündeki kime cevap verildiğini gösteren satır, sohbete ilk kez yazanlar, duyurular ve Mesajımı Vurgula ile gönderilen mesajlar. Son üçü sadece Twitch'te var, çünkü Kick bu bilgileri göndermiyor.",
      },
      horizontal: {
        title: 'Sohbet ekranın altına şerit olarak nasıl konur?',
        p1: 'Yön ayarını Yatay yap. Mesajlar yan yana dizilir, en yenisi sağda belirir ve eskiler sola kayarak kutudan çıkar.',
        p2: '400 × 600 önerisi dikey kullanım için. Yatay şeritte kaynağın genişliğini şeridin boyuna, yüksekliğini tek bir mesaj satırına göre ayarla, sonra kaynağı ekranın altına yerleştir.',
      },
      others: {
        title: "Başka hangi widget'lar iki platformu birlikte dinler?",
        p1: "[Emote Duvarı](/setup/emote-wall), [Sub Sprout](/setup/sub-growing-plant), [Subathon Timer](/setup/subathon-timer), [Yayın Uyarıları](/setup/stream-alerts), [Abone Hedefi](/setup/sub-goal) ve [Sohbet Anketi](/setup/chat-poll) de tek adreste iki kanalı birlikte alır. Emote Duvarı iki sohbetten gelen, sadece emote'tan oluşan mesajları ekranda uçurur. Sub Sprout iki platformdaki aboneliklerle büyür, Kick'teki hediye abonelikler de dahil. Subathon Timer iki sohbetten gelen abonelik, hediye abonelik, Bits ve Kicks için süre ekler. Yayın Uyarıları iki platformdan gelen abonelik, hediye abonelik, Bits, Kicks ve raid'ler için uyarı gösterir. Abone Hedefi iki sohbetten gelen abonelikleri ve hediye abonelikleri tek bir sayıda toplar. Sohbet Anketi iki sohbetten gelen oyları tek bir sonuçta toplar.",
        p2: '[Çekiliş](/setup/raffle) ise her seferinde tek platformda çalışır: Twitch ya da Kick.',
      },
      ctaTitle: "Sohbet Kutusu'nu kur",
      ctaText: "Kanal adlarını yaz, adresi kopyala, OBS'e ekle. Giriş yok, indirme yok.",
      ctaSecondary: "Emote Duvarı'na bak",
    },
    raffle: {
      title: "Twitch veya Kick'te sohbet çekilişi nasıl yapılır?",
      short: 'Sohbet çekilişi yapma',
      summary:
        'Çekiliş aracıyla !join ile katılım, abonelere özel çekiliş, kazanç sınırı, minimum süre ve kazananı yayında konfetiyle gösterme.',
      lead: 'Çekiliş aracında izleyiciler sohbete bir anahtar kelime yazarak katılır, sen de tek tıkla kazananı çekersin. Varsayılan kelime `!join`. Giriş gerekmez; katılımcılar ve kazananlar kendi tarayıcında saklanır.',
      start: {
        title: 'Çekiliş nasıl başlatılır?',
        step1:
          '[Çekiliş sayfasını](/setup/raffle) aç ve platformu seç: Twitch ya da Kick. Bir çekiliş tek platformda çalışır.',
        step2: 'Kanal adını yaz. Katılımlar bu kanalın sohbetinden okunur.',
        step3:
          "Katılım Kelimesi'ni belirle. Varsayılan `!join`, istediğin kelimeyle değiştirebilirsin.",
        step4:
          "Kuralları seç, sonra Çekilişi Başlat'a bas. Anahtar kelime boşken bu düğme kapalı kalır.",
        step5: "Katılanlar listede görünür. Yeterince katılım olunca Kazanan Çek'e bas.",
        p1: "Çekiliş başladığında ayarlar kilitlenir, çekiliş sürerken kurallar değişmez. Katılımları kapatmak için Katılımı Kapat'a bas; kapattıktan sonra da kazanan çekebilirsin. Yeni bir çekiliş başlatmak katılımcı listesini sildiği için sayfa önce onay ister.",
      },
      entry: {
        title: 'İzleyiciler çekilişe nasıl katılır?',
        p1: 'İzleyici sohbete anahtar kelimeyi yazar. Büyük küçük harf fark etmez ve mesaj kelimeyle başladığı sürece devam edebilir: `!join` ve `!join bol şans` sayılır, `hadi !join` sayılmaz.',
        p2: 'Her kişi bir kez girer. Komutu tekrar yazmak ikinci bir şans vermez.',
        p3: 'Bilinen botlar hiç katılamaz: Nightbot, StreamElements, Streamlabs, Moobot, Fossabot, Wizebot, BotRix, SoundAlerts, Blerp, Kofi_Stream_Bot ve Senchabot. Listeden birini elle çıkarmak için adının yanındaki ✕ düğmesine bas.',
      },
      rules: {
        title: 'Hangi kurallar ayarlanabilir?',
        caption: 'Çekiliş kuralları, seçenekleri ve varsayılanları',
        colRule: 'Kural',
        colOptions: 'Seçenekler',
        colDefault: 'Varsayılan',
        subsOnly: 'Sadece Aboneler',
        subsOnlyOptions: 'Açık ya da kapalı',
        subsOnlyDefault: 'Kapalı',
        minMonths: 'En Az Abonelik (ay)',
        minMonthsOptions: '1 ve üstü, yalnızca Sadece Aboneler açıkken',
        minMonthsDefault: '1',
        maxWins: 'Kişi Başı Kazanma Sınırı',
        maxWinsOptions: '1 ile 5 arası ya da sınırsız',
        maxWinsDefault: '1',
        minDuration: 'En Kısa Süre',
        minDurationOptions: '0 ile 300 saniye',
        minDurationDefault: '15 saniye',
        subsText:
          "Sadece Aboneler açıkken abone rozeti olmayanlar katılamaz. Yayıncı da abone sayılır, En Az Abonelik 1 ay olduğu sürece kendi çekilişine sen de girebilirsin. Bu alan 1'de kalırsa her abone katılır; 6 yaparsan sadece en az 6 aydır abone olanlar girer. Abonelik süresi Twitch'te ve Kick'te izleyicinin abone rozetinden okunur.",
        winsText:
          'Çekilen kazanan katılımcı listesinden çıkar ve kazananlar listesine eklenir. Sınır 1 ise aynı çekilişte bir daha kazanamaz. Sınır daha yüksekse ya da sınırsızsa, anahtar kelimeyi yeniden yazarak tekrar katılabilir.',
        durationText:
          'Kazanan Çek düğmesi, çekiliş başladıktan sonra bu süre dolana kadar kilitli kalır ve kalan saniyeyi gösterir. Geç gören izleyicilerin de katılmaya vakti olur.',
        fairText:
          'Kazanan, uygun katılımcılar arasından tarayıcının güvenli rastgele sayı üreticisiyle (`crypto.getRandomValues`) çekilir.',
      },
      storage: {
        title: 'Sayfayı yenilersem çekiliş kaybolur mu?',
        p1: 'Hayır. Ayarlar, katılımcılar ve kazananlar tarayıcının yerel depolamasında (localStorage) durur. Sayfayı yenilesen ya da kapatıp açsan da kaldığın yerden devam edersin.',
        p2: "Bu bilgiler sadece o tarayıcıda durur, başka bir bilgisayarda ya da tarayıcıda görünmez. Sayfa kapalıyken sohbet okunmaz, o arada yazılan komutlar sayılmaz. Baştan başlamak için Tümünü Sıfırla'yı kullan; sadece katılımları ya da sadece kazananları da ayrı ayrı temizleyebilirsin.",
      },
      overlay: {
        title: 'Kazanan yayında nasıl gösterilir?',
        p1: "Çekiliş sayfasındaki kazanan overlay adresini (`/widgets/raffle-overlay`) OBS'e 1920 × 1080 boyutunda Tarayıcı Kaynağı olarak ekle. Kazanan Çek'e bastığında overlay kazananın adını ekranın ortasında gösterir, iki kenardan 3 saniye boyunca konfeti patlar ve ad 10 saniye sonra kaybolur.",
        warnTitle: 'Yayından önce mutlaka dene',
        warn: "Kazanan overlay'e BroadcastChannel ile gider ve bu sadece aynı tarayıcının içinde çalışır. Çekiliş sayfasını Chrome gibi ayrı bir tarayıcıda açıp overlay'i OBS'e eklersen ikisi farklı uygulamalarda çalışır ve kazanan OBS'e ulaşmaz. Yayına çıkmadan önce bir deneme çekilişi yap ve kazananın OBS'te göründüğünü kontrol et.",
        p2: 'Overlay\'in bulunduğu sahne açık olsun ve kaynakta "Görünür değilken kaynağı kapat" kapalı kalsın; kapalı kaynak kazananı kaçırır. Ayrıntılar [OBS rehberinde](/guides/obs-browser-source). Kazanan her durumda çekiliş sayfasında da konfetiyle görünür, overlay çalışmasa bile adı oradan okuyabilirsin.',
      },
      ctaTitle: 'Çekilişini hazırla',
      ctaText:
        'Platformu seç, kanalını yaz, anahtar kelimeyi belirle. İlk çekilişe bir dakikada hazırsın.',
    },
    bridge: {
      title: 'Moderatörler sohbetten OBS sahnesini nasıl değiştirebilir?',
      short: 'Sohbetten sahne değiştirme',
      summary:
        "OBS Bridge ile WebSocket'i açma, sohbet komutları, !scene ile sahne bulma ve komutları kimlerin kullanabileceği.",
      lead: 'OBS Bridge, Twitch ya da Kick sohbetini dinler ve yetki verdiğin kişilerin komutlarını bilgisayarındaki OBS\'e iletir. OBS\'te WebSocket sunucusunu aç, kurulum sayfasında kanalını ve yetkili kullanıcıları gir, oluşan araç adresini açık tut. Bir moderatör `!scene oyun` yazdığında OBS, adında "oyun" geçen sahneye geçer.',
      websocket: {
        title: "OBS'te WebSocket nasıl açılır?",
        step1:
          "OBS'te üst menüden Araçlar → WebSocket Sunucu Ayarları'nı aç (Tools → WebSocket Server Settings).",
        step2: 'WebSocket sunucuyu etkinleştir kutusunu işaretle.',
        step3: "Kimlik doğrulama açıksa Bağlanma Bilgilerini Göster'e bas ve şifreyi kopyala.",
        step4: "Tamam'a bas.",
        p1: 'OBS Bridge, OBS Studio 28 ve sonrasında yerleşik gelen obs-websocket 5 ile konuşur. Varsayılan olarak `ws://127.0.0.1:4455` adresine bağlanır; OBS aynı bilgisayardaysa WebSocket URL alanını boş bırak. OBS başka bir bilgisayardaysa o bilgisayarın adresini ve portunu yaz, örneğin `ws://192.168.1.20:4455`. Bağlantı kurulamazsa araç 5 saniyede bir yeniden dener.',
      },
      setup: {
        title: 'OBS Bridge nasıl kurulur?',
        step1: '[OBS Bridge kurulum sayfasını](/setup/obs-bridge) aç.',
        step2: 'Dinlenecek Twitch kanalını, Kick kanalını ya da ikisini birden yaz.',
        step3: 'Yetkili kullanıcıları ekle. Kimleri ekleyeceğin aşağıda anlatılıyor.',
        step4: "OBS WebSocket şifreni gir, gerekiyorsa WebSocket URL'sini değiştir.",
        step5:
          "Araç URL'sini kopyala ve bir tarayıcı sekmesinde ya da OBS'te Özel Tarayıcı Yuvası olarak aç.",
        step6:
          'Araç sayfası OBS sahnelerini listeler. Ana ve BRB olarak kullanacağın sahnelerin yanındaki Ana ve BRB düğmelerine bas.',
        p1: 'Seçim yapmazsan Ana sahne olarak `Main Scene`, BRB sahnesi olarak `BRB Scene` adlı sahneler aranır. Seçimin araç sayfasının adresine yazılır, bu yüzden seçtikten sonra adresi yeniden kopyalayıp sakla. Bir dahaki açılışta aynı sahneler gelir.',
      },
      commands: {
        title: 'Hangi sohbet komutları var?',
        caption: "OBS Bridge'in varsayılan sohbet komutları",
        colCommand: 'Komut',
        colAction: 'Ne yapar',
        sceneArg: '<sahne adı>',
        scene: 'Adı eşleşen sahneye geçer',
        brb: 'BRB sahnesine geçer',
        back: 'Ana sahneye geçer',
        stream: 'Yayını başlatır / durdurur',
        record: 'Kaydı başlatır / durdurur',
        p1: "`brb` ve `back` ünlemsiz yazılır. Komutlar büyük küçük harfe bakmaz ama mesajın tamamı komut olmalı: `brb` çalışır, `brb 5 dk` çalışmaz. Kurulum sayfasındaki Komutlar bölümünden her komutun adını değiştirebilirsin, örneğin `!scene` yerine `!sahne`.",
        p2: 'Yayını durdurma komutu yayını gerçekten kapatır. Yetkili listesini kısa tut.',
      },
      matching: {
        title: '!scene komutu doğru sahneyi nasıl bulur?',
        p1: 'Önce tam eşleşme aranır: `!scene oyun`, adı tam olarak "Oyun" olan sahneye geçer, büyük küçük harf fark etmez. Tam eşleşme yoksa adında o kelime geçen ilk sahne seçilir: `!scene sohbet`, "Sadece Sohbet" sahnesini bulur. Hiçbir sahne eşleşmezse hiçbir şey olmaz.',
        p2: "Birden fazla sahne aynı kelimeyi içeriyorsa Sahneler listende en üstte olan kazanır. Benzer adlı sahnelerde tam adı yazmak en güvenlisi. Sahne eklediğinde ya da adını değiştirdiğinde liste kendiliğinden güncellenir.",
      },
      users: {
        title: 'Komutları kimler kullanabilir?',
        p1: 'Sadece Yetkili Kullanıcılar listesindekiler. Liste boşsa kimse komut kullanamaz, yayıncı da dahil; kendi hesabını da eklemen gerekir.',
        p2: "Her kullanıcı bir platformla birlikte eklenir ve adreste `commandUser=twitch:ahmet,kick:ayse` şeklinde durur. Bir mesaj ancak hem platformu hem adı eşleşirse komut sayılır. Böylece Kick'te biri Twitch moderatörünün adını alsa bile sahne değiştiremez.",
        p3: 'Platform eklenmeden kaydedilmiş eski isimler (sadece `ahmet`), adres tek bir platform kuruyorsa o platformda geçerli olur. İki platform birlikteyken bu isimler araç sayfasında sarıyla işaretlenir ve sen bir platform seçene kadar komut kullanamaz.',
      },
      open: {
        title: 'Araç sayfası açık kalmak zorunda mı?',
        p1: "Evet. Sohbeti okuyan ve komutları OBS'e ileten araç sayfasıdır. Sekmeyi kapatırsan komutlar çalışmaz. Aracı yayın boyunca açık bir sekmede ya da OBS'te dock olarak tut; OBS ile bağlantı koparsa araç 5 saniyede bir yeniden bağlanmayı dener.",
      },
      security: {
        title: 'Araç adresi neden şifre gibi saklanmalı?',
        p1: 'Çünkü OBS WebSocket şifren adresin içinde durur (`obsWebsocketPassword` parametresi). Adresi paylaşmak şifreni paylaşmak demek. Adresi yayında gösterme, sohbette paylaşma ve ekran paylaşırken adres çubuğunu gizle.',
        p2: "OBS bağlantısı doğrudan tarayıcından OBS'e gider. Araç sayfasının kendisi ise her site gibi extensions.senchabot.com'dan yüklenir, yani şifre dahil adresin tamamı bu istekle birlikte gider.",
      },
      ctaTitle: "OBS Bridge'i kur",
      ctaText:
        'Kanalını ve yetkili kullanıcıları gir, araç adresini aç. Sahne komutları hemen çalışmaya başlar.',
    },
    subathon: {
      title: "Twitch ve Kick'te subathon sayacı nasıl kurulur?",
      short: 'Subathon sayacı kurma',
      summary:
        "Her abonelik, hediye, Bits cheer'ı ve Kicks hediyesinin ne kadar süre eklediği, sayacı !subathon ile başlatma, mod komutları ve OBS kapanınca ya da süre bitince ne olduğu.",
      lead: "Subathon Timer, abonelik geldikçe uzayan bir geri sayım. Başlangıç süresini ve her abonelik, hediye abonelik, Bits cheer'ı ve Kicks hediyesinin ne kadar süre ekleyeceğini belirle, URL'yi OBS'e 800 × 300 boyutunda Tarayıcı Kaynağı olarak ekle ve yayına geçince sohbete `!subathon start` yaz. Giriş gerekmez, sayaç herkese açık Twitch ve Kick sohbetini okur.",
      setup: {
        title: 'Subathon sayacı nasıl ayarlanır?',
        step1: '[Subathon Timer kurulum sayfasını](/setup/subathon-timer) aç.',
        step2: "Twitch, Kick ya da İkisi'ni seç ve sadece kanal adlarını yaz.",
        step3: "Başlangıç Süresi'ni ayarla (varsayılan 1 saat), istersen bir Süre Sınırı da koy.",
        step4:
          "Abonelik, hediye abonelik, Bits ve Kicks'in ne kadar süre ekleyeceğini belirle. İkisi'ni seçtiysen Twitch ve Kick için ayrı sekmeler çıkar.",
        step5:
          "Bir stil ve renk seç, URL'yi kopyala ve OBS'e 800 × 300 boyutunda Tarayıcı Kaynağı olarak ekle.",
        p1: "Kurulum sayfasındaki önizleme sahte abonelik, hediye ve cheer'ları 60× hızda oynatır, yani bir saatlik sayaç yaklaşık bir dakikada biter. Hızı 1× ile 300× arasında ayarlayabilirsin. Dene düğmeleriyle bir abonelik, 5'li bir hediye ya da 500 Bits/Kicks ekleyebilir, 10 dakika düşebilir, sayacı duraklatıp sıfırlayabilirsin. Bu düğmeler sadece önizlemeyi değiştirir, OBS'teki sayaca hiç dokunmaz.",
      },
      values: {
        title: 'Her abonelik ne kadar süre ekler?',
        intro:
          "Süreyi 0 ile 60 arasında tam dakika olarak seçersin, 0 o olayı kapatır. Twitch ve Kick'in değerleri ayrı, hepsi varsayılan olarak 1 dakika. Varsayılan olarak açık gelen Sayaçta Göster, bu süreleri Sub +1 dk gibi sayaçta listeler, böylece izleyiciler aboneliklerinin ne kadar süre eklediğini bilir. Twitch ve Kick farklı süreler ekliyorsa ikisi sırayla gösterilir.",
        caption: 'Subathon sayacına her olayın eklediği süre',
        colEvent: 'Olay',
        colDefault: 'Varsayılan',
        colHow: 'Nasıl sayılır',
        oneMinute: '1 dk',
        sub: 'Abonelik',
        subHow: "Her yeni abonelik ve yenileme. Twitch'te Prime abonelik Tier 1 sayılır.",
        gift: 'Hediye abonelik',
        giftHow: "Hediyedeki her abonelik ayrı sayılır, yani 5'li bir hediye beş kat süre ekler.",
        bits: '500 Bits ya da 500 Kicks',
        bitsHow: 'Diğer miktarlar oranına göre ekler: değer 1 dakikaysa 100 Bits 12 saniye ekler.',
        tiers:
          "Tier 2 ve 3 Daha Çok Sayılır açıkken (varsayılan böyle), Twitch'te Tier 2 abonelik ya da hediye iki kat, Tier 3 beş kat süre ekler, fiyatlarıyla orantılı. Kick aboneliklerinde tier olmadığı için her biri bir kez sayılır.",
        cap: "Süre Sınırı, sayacın tutabileceği en uzun süre. Sınırı aşacak kısım eklenmez, onun için +süre yazısı da çıkmaz. Varsayılan olan Sınırsız'da sayaç, abonelik geldikçe uzamaya devam eder.",
      },
      start: {
        title: 'Subathon nasıl başlatılır?',
        p1: "Varsayılan olarak sayaç, sen ya da bir mod sohbete `!subathon start` yazana kadar duraklatılmış bekler. Böylece kaynağı yayından önce ekleyip saati yayına geçince başlatabilirsin. Başlatma'da Hemen'i seçersen sayaç, kaynak OBS'te yüklenir yüklenmez başlar.",
        p2: 'Başlamadan önce gelen abonelikler de süre ekler, sayaç duraklatılmışken gelenler de. Saat başladığında o süre zaten eklenmiş olur.',
      },
      commands: {
        title: 'Modlar hangi sohbet komutlarını kullanabilir?',
        caption: 'Subathon Timer sohbet komutları',
        colCommand: 'Komut',
        colAction: 'Ne yapar',
        start: 'Sayacı başlatır ya da duraklatıldıysa devam ettirir',
        pause: 'Sayacı duraklatır, kalan süre olduğu gibi kalır',
        add: "Süre ekler, en fazla Süre Sınırı'na kadar",
        remove: 'Süreden düşer, sıfırın altına inmez',
        set: 'Kalan süreyi ayarlar',
        reset: "Başlangıç Süresi'yle baştan başlatır",
        p1: "Twitch'te de Kick'te de bunları sadece yayıncı ve moderatörler kullanabilir. VIP'ler ve izleyiciler kullanamaz. Sayaç sohbette cevap vermez, sonucu doğrudan sayacın üstünde görürsün.",
        p2: 'Süreleri `10m`, `45s`, `1h30m` ya da `1:30:00` gibi yaz. Sadece sayı yazarsan dakika sayılır, yani `!subathon add 15` 15 dakika ekler. Birimler tek harf: `10min` çalışmaz, `10m` çalışır.',
      },
      look: {
        title: 'Hangi stiller ve renkler var?',
        bar: "Can Barı (varsayılan): %100'den sıfıra doğru eriyen, oyun tarzı bir bar.",
        thin: 'İnce Bar: başlığın ve kalan sürenin içinde durduğu daha ince bir bar.',
        clock: 'Saat: saat, dakika ve saniye olarak büyük rakamlar.',
        ring: 'Halka: süre azaldıkça boşalan bir çember.',
        p1: 'Varsayılan renk olan Can, süre azaldıkça yeşilden sarıya, sonra kırmızıya döner. İstersen sabit bir renk de seçebilirsin: yeşil, mor, kırmızı, altın, turkuaz ya da pembe. Sayacın yanındaki başlıkta varsayılan olarak SUBATHON yazar. Bunu en fazla 32 karakterlik istediğin bir yazıyla değiştirebilir ya da boş bırakıp gizleyebilirsin.',
        p2: "Yüzdeyi Göster, sayacın ne kadar dolu olduğunu gösterir. %100, sayacın şimdiye kadar tuttuğu en uzun süre demek, bu yüzden yüzde hiçbir zaman 100'ü geçmez: dolu bara süre eklenince bar dolu kalır ve yeni zirveden geri saymaya başlar. Eklenen Süreyi Göster açıksa her süre eklendiğinde sayacın üstünde izleyicinin adıyla birlikte +1:00 gibi bir yazı süzülür.",
      },
      saved: {
        title: 'OBS kapanırsa ya da kaynak yeniden yüklenirse ne olur?',
        p1: "Sayaç OBS'in içinde kaydedilir, bu yüzden kaynak yeniden yüklenince ya da OBS yeniden açılınca kaldığı yerden devam eder. OBS kapalıyken de geri sayım durmaz, gerçek bir saat gibi işlemeye devam eder.",
        p2: 'OBS ya da kaynak kapalıyken sohbetin okunmaz, bu yüzden o arada gelen abonelikler süre eklemez. Bir mod bunları sonradan `!subathon add` ile ekleyebilir. "Görünür değilken kaynağı kapat" seçeneğini de bu yüzden kapalı tut, nedenini [OBS rehberi](/guides/obs-browser-source) anlatıyor.',
        p3: "Kaydedilen sayaç o OBS'e ve o kanallara ait. URL'deki kanalları değiştirirsen, örneğin subathon'un ortasında Kick'i eklersen, ya da URL'yi başka bir OBS'te veya tarayıcı sekmesinde açarsan sıfırdan yeni bir sayaç başlar.",
      },
      zero: {
        title: 'Sayaç sıfıra ulaşınca ne olur?',
        p1: "00:00:00'da durur ve kırmızı yanıp söner, Can Barı ve Halka stillerinde K.O. yazar. Yeni abonelikler artık süre eklemez, yani subathon biter.",
        p2: 'Devam etmek için bir mod `!subathon add` ya da `!subathon set` komutunu bir süreyle yazar, sayaç hemen yeniden işlemeye başlar. Yeni bir subathon başlatmak için `!subathon reset` yaz.',
      },
      change: {
        title: 'Sayaç nasıl değiştirilir ya da yeni subathon nasıl başlatılır?',
        p1: "Mevcut URL'ni kurulum sayfasındaki Widget URL alanına yapıştır. Kanalların ve ayarların geri gelir. İstediğini değiştir, yeni URL'yi kopyala ve OBS'teki eskisinin yerine yapıştır. Yeni süre değerleri ve yeni Süre Sınırı, OBS yeni URL'yi yükler yüklemez geçerli olur, kalan süre de olduğu gibi kalır.",
        p2: "Yeni Başlangıç Süresi sadece sayaç ilk kez başlayana kadar kendiliğinden uygulanır. Ondan sonra yeni Başlangıç Süresi'yle baştan başlamak için sohbete `!subathon reset` yaz. Başlatma komuta ayarlıysa sayaç bundan sonra yine `!subathon start` gelene kadar duraklatılmış bekler.",
      },
      notCounted: {
        title: 'Neler süre eklemez?',
        follows:
          'Takipler ve bağışlar. Twitch ve Kick, giriş yapılmamış bir sayfaya yeni takipçileri göstermiyor, iki platformun da kendine ait bir bağış sistemi yok.',
        raids: "Raid'ler, iki platformda da.",
        resubs:
          'İzleyicinin paylaşmadığı Twitch yenilemeleri. Twitch bir yenilemeyi sohbete ancak izleyici paylaşırsa bildirir. Kick yenilemeleri abonelik olarak gönderdiği için onlar sayılır.',
        bits: "Power-up'lar gibi sohbet dışında harcanan Bits. Sadece sohbette cheer olarak gönderilen Bits sayılır.",
        sharedChat:
          "Twitch Shared Chat oturumunda sohbeti paylaştığın diğer kanala gelen abonelik ve cheer'lar. Sadece kendi kanalın sayılır.",
      },
      ctaTitle: 'Subathon sayacını kur',
      ctaText: "Başlangıç süresini ve her aboneliğin ne kadar ekleyeceğini belirle, URL'yi kopyala, OBS'e ekle.",
    },
    poll: {
      title: "Twitch ve Kick'te sohbet anketi nasıl yapılır?",
      short: 'Sohbet anketi yapma',
      summary:
        '!poll ile anket başlatma, izleyicilerin oy verme yolları, izleyici başına tek oy, yayın gecikmesi ve süre bitince ya da OBS kapanınca ne olduğu.',
      lead: "Sohbet Anketi, yayınına Twitch ve Kick sohbetinin numara yazarak oy verdiği bir anket koyar. URL'yi OBS'e 640 × 560 boyutunda Tarayıcı Kaynağı olarak ekle. Sen ya da bir mod sohbete `!poll Soru | A | B` yazınca anket ekrana gelir. Giriş de bot da gerekmez, anket herkese açık sohbetini okur.",
      setup: {
        title: 'Sohbet anketi nasıl ayarlanır?',
        step1: '[Sohbet Anketi kurulum sayfasını](/setup/chat-poll) aç.',
        step2: "Twitch, Kick ya da İkisi'ni seç ve sadece kanal adlarını yaz.",
        step3:
          'Yayından önce hazır bir anket istiyorsan Hazır Anket bölümüne bir soru ve 2 ile 6 arası seçenek yaz. Bu anket `!poll start` ile ekrana gelir.',
        step4:
          "Anket Süresi'ni (varsayılan 3 dakika), sonuçların ekranda ne kadar kalacağını ve kimlerin oy verebileceğini ayarla.",
        step5:
          "Bir renk, konum ve anket dili seç, URL'yi kopyala ve OBS'e 640 × 560 boyutunda Tarayıcı Kaynağı olarak ekle.",
        p1: "Kurulum sayfasındaki önizleme, sahte izleyicilerin oy verdiği bir anketi gerçek zamandan hızlı oynatır, bitince sıradakini başlatır. Dene düğmeleri 10 oy ekler, 30 saniye ekler, anketi bitirir ve yeni bir anket başlatır. Bu düğmeler sadece önizlemeyi değiştirir, OBS'teki ankete hiç dokunmaz.",
      },
      commands: {
        title: 'Sohbetten anket nasıl başlatılır?',
        intro:
          "Twitch'te de Kick'te de anketleri sadece yayıncı ve moderatörler yönetebilir. VIP'ler ve izleyiciler yönetemez: bir izleyici `!poll` yazarsa hiçbir şey değişmez.",
        caption: 'Sohbet Anketi sohbet komutları',
        colCommand: 'Komut',
        colAction: 'Ne yapar',
        question: 'Soru',
        new: "2 ile 6 arası seçenekli yeni bir anket başlatır, süresi URL'deki Anket Süresi kadar",
        newTime: 'Aynısı, kendi süresiyle: 90s, 2m, 1m30s ya da 1:30',
        yesNo: 'Seçenekleri Evet ve Hayır olan hızlı bir anket başlatır',
        start: "URL'de kayıtlı hazır anketi başlatır",
        extend: 'Süresi olan açık bir ankete süre ekler',
        end: "Oylamayı hemen bitirir, kazanan Yayın Gecikmesi'nden sonra çıkar",
        cancel: 'Anketi sonuçlarıyla birlikte ekrandan kaldırır',
        p1: 'Soruyu ve seçenekleri `|` ile ayır. Altıncıdan sonraki seçenekler atlanır. Aynı seçenek iki kez yazılırsa, büyük küçük harf farklı olsa da ikincisi atlanır. Soru en fazla 80, her seçenek en fazla 30 karakter olabilir. Yeni bir anket ekrandakinin yerini alır.',
        p2: 'Komut kelimeleri sadece doğru yazılınca çalışır: `!poll extend 30 seconds` hiçbir şey yapmaz, soru olarak da ekrana gelmez. Sorudan önce yazılan tek başına bir sayı süre sayılmaz, yani `!poll 3 oyun mu 4 oyun mu? | 3 | 4` yazınca soru olduğu gibi kalır. Anket sohbette cevap vermez, sonucu ekranda görürsün.',
      },
      voting: {
        title: 'İzleyiciler nasıl oy verir?',
        number: 'Tek başına seçeneğin numarası, örneğin `2`.',
        command: '`!vote 2` ya da `!2`, bot anketlerine alışkın izleyiciler için.',
        text: "Seçeneğin kendisi: `speedrun` yazmak Speedrun'a oy verir. Büyük küçük harf ve aksan fark etmez, Türkçe karakterli de karaktersiz de yazılabilir.",
        p1: 'Mesajın tamamı oy olmalı. `2 olsun`, `4Head` ya da `1 oyun daha` sayılmaz, böylece normal sohbet oya dönüşmez. Bir seçenek sayıdan oluşuyorsa numara yerine o seçenek sayılır: `3 | 4 | 5` anketinde 3 yazan üçüncü seçeneğe değil, 3 seçeneğine oy verir.',
        p2: "Twitch'in `/vote` komutu Twitch'in kendi anketleri için, o yüzden sohbete numarayı yazmalarını söyle. Anket, seçeneklerin altında \"Sohbete 1 ile 3 arası yaz\" gibi bir ipucu gösterir.",
      },
      rules: {
        title: 'Bir izleyici birden fazla oy verebilir mi?',
        p1: 'Hayır. Her Twitch ya da Kick hesabı bir kez sayılır. İzleyiciler Oyunu Değiştirebilir açıkken (varsayılan böyle) yeni yazılan numara oyu oraya taşır, kapatırsan ilk oy geçerli kalır. Olmayan bir seçeneğe yazılan oy, izleyicinin önceki oyunu hiçbir zaman silmez.',
        p2: "Kimler Oy Verebilir'i Aboneler yaparsan sadece abone ya da kurucu (founder) rozeti olanlar oy verebilir, bir de sen. Herkes oy verirken Abone Oyunun Değeri bir abonenin oyunu 2 ya da 3 kat saydırır. Anket bunu ekranda da yazar, yüzdeler de bu ağırlıklı oylarla hesaplanır.",
        p3: 'Anket oy toplarken bir mod bir hesabı susturur ya da banlarsa o hesabın oyu düşer. Bu da bir anda gelen spam botlarının oylarını temizlemeye yarar.',
      },
      timing: {
        title: 'Süre bitince ne olur?',
        p1: 'İzleyiciler yayınını sohbetin birkaç saniye gerisinden izler, yani onların ekranında 1 saniye kaldığında anket sohbette çoktan kapanmıştır. Süre bittikten sonra oylar Yayın Gecikmesi kadar daha sayılır (varsayılan 5 saniye), bu sırada ankette Son oylar yazar. Bunu izleyicilerinin ne kadar geriden izlediğine göre ayarla, Twitch ve Kick genelde 2 ile 10 saniye geriden gelir.',
        p2: 'Ardından kazanan taçla birlikte altın renginde parlar, diğer seçenekler soluklaşır. İki ya da daha fazla seçenek en çok oyda eşit kalırsa ankette Berabere yazar. Sonuçlar Sonuç Gösterim Süresi boyunca ekranda kalır (varsayılan 45 saniye), sonra anket yavaşça kaybolur. Sonuçların bir sonraki ankete ya da `!poll cancel` yazılana kadar kalması için 0 yap.',
        p3: 'Anket Süresi 0 olursa ankette süre olmaz, anket bir mod `!poll end` yazana kadar açık kalır. `!poll extend` sadece süresi olan bir ankete süre ekler.',
      },
      look: {
        title: 'Anketin görünümü nasıl değiştirilir?',
        blind:
          'Sonuçları Sona Kadar Gizle: oylama açıkken barlar gizli kalır ve sadece oy sayısı görünür, böylece ilk oylar diğerlerini etkilemez.',
        color: 'Renk: mor (varsayılan), yeşil, kırmızı, altın, turkuaz ya da pembe.',
        position:
          "Konum: anket Tarayıcı Kaynağı'nın üst ya da alt kısmında durur, seçenek sayısına göre oradan uzar.",
        language:
          'Anket Dili: anketteki kelimeler için İngilizce, İspanyolca, Fransızca, Almanca, Japonca, Portekizce ya da Türkçe, örneğin Sonuçlar yazısı ve hızlı anketteki Evet ile Hayır.',
        p1: "İki platform da açıksa anket, toplamın yanında oyların kaçının Twitch'ten, kaçının Kick'ten geldiğini gösterir. Kaynak şeffaftır, yayında sadece anket kartı görünür.",
      },
      saved: {
        title: 'OBS kapanırsa ya da kaynak yeniden yüklenirse ne olur?',
        p1: "Anket ve oylar OBS'in içinde kaydedilir, bu yüzden kaynak yeniden yüklenince ya da OBS yeniden açılınca kaldığı yerden devam eder. OBS kapalıyken de süre işlemeye devam eder.",
        p2: 'OBS ya da kaynak kapalıyken sohbetin okunmaz, bu yüzden o arada yazılan oylar sayılmaz. "Görünür değilken kaynağı kapat" seçeneğini de bu yüzden kapalı tut, nedenini [OBS rehberi](/guides/obs-browser-source) anlatıyor. Kaydedilen anket o OBS\'e ve o kanallara ait.',
      },
      limits: {
        title: 'Sohbet Anketi neleri yapamaz?',
        chat: 'Sohbete yazamaz. Sadece sohbeti okur, bu yüzden anketi ya da kazananı orada duyurmaz, ikisini de yayındaki anket gösterir.',
        native:
          "Twitch'in ya da Kick'in kendi anketlerini gösteremez. Twitch'in anketleri giriş yapmadan okunamıyor, bu yüzden iki platformda da aynı çalışsın diye oylar sohbetten gelir.",
        points:
          'Kanal Puanları ya da Bits ile oy almaz. Her izleyicinin bir oyu var, bunu açarsan abonelerin 2 ya da 3 oyu olur.',
        multiple: 'Çoklu seçimli anket yapamaz. Her izleyici tek bir seçenek seçer.',
      },
      ctaTitle: 'Sohbet anketini kur',
      ctaText: "Hazır bir anketi ve oylama kurallarını tek URL'ye koy, OBS'e ekle ve sohbete !poll yaz.",
    },
    frames: {
      title: "OBS'te kameraya, sohbete ve ekrana çerçeve nasıl eklenir?",
      short: 'Yayın çerçevesi ekleme',
      summary:
        "Kamera, sohbet ve ekran çerçevesini OBS'e ekleme, kaynak sırası, kamerayı çerçeveye sığdırma, preset ve animasyon seçimi.",
      lead: "Yayın Çerçeveleri kameranın, sohbetinin ya da bütün yayın ekranının etrafına seçtiğin preset'in havasında hazır bir çerçeve koyar. Kurulum sayfasında parçayı ve preset'i seç, URL'yi OBS'e Tarayıcı Kaynağı olarak ekle ve kameranın ya da sohbetinin üstüne yerleştir. Çerçevenin ortası şeffaftır, kanal bağlaman ya da giriş yapman gerekmez.",
      setup: {
        title: 'Yayın çerçevesi nasıl ayarlanır?',
        step1: '[Yayın Çerçeveleri kurulum sayfasını](/setup/stream-frames) aç.',
        step2:
          "Neyin çerçevesi? kısmında Kamera, Sohbet ya da Ekran seç. Kamerayı seçtiysen Yön'de Yatay ya da Dikey'i seç. Her parça ayrı bir Tarayıcı Kaynağı, istersen üçünü de ekle.",
        step3:
          "Bir preset seç. Klasik'te rengi sen seçersin, diğer preset'ler kendi renkleri, yazı tipi ve çizimleriyle gelir.",
        step4:
          'Yazı alanına kanal adını ya da istediğin bir kelimeyi yaz. Kamera ve sohbette çerçevenin üstündeki sekmede, ekranda alttaki plakada görünür.',
        step5:
          "URL'yi kopyala ve OBS'e Tarayıcı Kaynağı olarak ekle: kamera için 640 × 360 (dikey kamerada 360 × 640), sohbet için 420 × 720, ekran için 1920 × 1080.",
        p1: 'Önizleme çerçeveyi bir kişi silüeti ya da örnek sohbet satırlarıyla gösterir. Bunlar sadece yer tutucu, yayında çerçevenin ortası boştur.',
      },
      layers: {
        title: 'Çerçeve neden kameramın arkasında kalıyor?',
        p1: "OBS'te Kaynaklar listesinde üstte olan kaynak sahnede önde durur. Çerçeve kaynağını kameranın (Video Yakalama Aygıtı) ya da Sohbet Kutusu'nun üstüne taşı. Kaynağa sağ tıklayıp Sırala → En Üste Taşı'nı da seçebilirsin.",
        p2: "Kamerayı ve çerçeveyi birlikte taşımak için ikisini seç, sağ tıkla ve Seçilen Ögeleri Grupla'yı seç. Grubu büyütüp küçültünce ikisi aynı oranda değişir.",
        p3: 'Ekran çerçevesi bütün sahnenin önünde durmalı. Onu listenin en üstüne koy, oyun ve diğer kaynaklar altında kalsın.',
      },
      fit: {
        title: 'Kamera çerçeveye nasıl sığdırılır?',
        intro:
          'Çerçevenin ortasındaki boşluk dış kenarından biraz küçüktür. Kameran boşluğu doldurmalı ama çerçevenin dış kenarından taşmamalı, taşan kısım çerçevenin etrafında görünür. Önerilen boyutlarda şu ölçüler iyi oturur:',
        caption: 'Önerilen çerçeve boyutları ve içine gelen kaynak',
        colPiece: 'Parça',
        colFrame: 'Çerçeve boyutu',
        colInside: 'İçine gelen kaynak',
        camera: 'Yatay kamera',
        cameraPortrait: 'Dikey kamera',
        chat: 'Sohbet',
        screen: 'Ekran',
        cameraInside: 'Kamera 590 × 296, çerçeveyle ortalanmış',
        cameraPortraitInside: 'Kamera 306 × 572, çerçeveyle ortalanmış',
        chatInside: 'Sohbet Kutusu 370 × 660, çerçeveyle ortalanmış',
        screenInside: 'Oyun ya da ekran yakalama bütün sahneyi kaplar',
        p1: "16:9 bir kamerayı 590 genişliğe getirince yüksekliği 332 olur, bu yüzden yükseklik 296 kalana kadar üstten ve alttan eşit kırp. Alt tuşunu (Mac'te Option) basılı tutup kaynağın üst ve alt kenarını sürükle, ya da kameraya sağ tıklayıp Dönüştür → Dönüştürmeyi Düzenle'deki Kırp alanlarını kullan. Dikey kamerada tersi: 9:16 bir kamerayı 572 yüksekliğe getirince genişliği 322 olur, 306 kalana kadar soldan ve sağdan eşit kırp.",
        p2: "Çerçeveyi daha büyük kullanırsan bu ölçüler de aynı oranda büyür: 1280 × 720 bir kamera çerçevesinde kamera 1180 × 592 olur. Kare bir kamera için Tarayıcı Kaynağı'nın genişlik ve yüksekliğini ona göre yaz, çerçeve o şekle göre çizilir.",
      },
      look: {
        title: 'Preset ve animasyonlar neyi değiştirir?',
        p1: "Preset çerçevenin şeklini, çizimlerini, renklerini ve yazı tipini belirler. Sohbet Kutusu'na, Yayın Uyarıları'na ve Abone Hedefi'ne de aynı preset'i verirsen ekrandaki her şey aynı stilde durur.",
        p2: "Animasyonlar açıkken çerçevenin etrafında ışıklar döner, çizgiler parlar, preset'e göre rünler, meşaleler ya da kıvılcımlar hareket eder. Bunlar hafif tutuldu. Yine de oyunla birlikte bilgisayarın zorlanıyorsa Animasyonlar'ı kapat, URL'ye `motion=0` eklenir ve çerçeve sabit durur.",
        p3: 'Çizimlerin hepsi sıfırdan çizildi, oyun logosu ya da görseli içermez.',
      },
      change: {
        title: 'Çerçeveyi sonradan nasıl değiştiririm?',
        p1: "OBS'teki URL'yi kurulum sayfasındaki Widget URL alanına yapıştır, ayarların geri gelir. Preset'i, parçayı ya da yazıyı değiştir, yeni URL'yi kopyala ve Tarayıcı Kaynağı'ndaki eskisinin yerine yapıştır. Bütün widget'larının preset'ini birden değiştirmek için [Preset'ler sayfasını](/presets) kullanabilirsin.",
      },
      ctaTitle: 'Çerçeveni hazırla',
      ctaText: "Parçayı ve preset'i seç, önizlemede gör, URL'yi kopyala.",
    },
    countdown: {
      title: "OBS'e başlangıç, mola ve bitiş geri sayımı nasıl eklenir?",
      short: 'Geri sayım ekleme',
      summary:
        'Başlangıç, mola ve bitiş sahneleri için geri sayım kurmak, her sahne geçişinde baştan başlatmak, belirli bir saate geri saymak ve sohbet komutları.',
      lead: "Yayın Geri Sayımı, yayın başlıyor, birazdan dönüyorum, yayın bitiyor ve pomodoro sahneleri için bir saat. Kurulum sayfasında sahneyi ve süreyi seç, URL'yi OBS'e 1920 × 1080 Tarayıcı Kaynağı olarak ekle ve Sahne etkin olduğunda tarayıcıyı yenile seçeneğini işaretle, böylece o sahneye her geçişte baştan başlar. Giriş yok, sohbet komutlarını istemiyorsan kanal da gerekmez.",
      setup: {
        title: 'Yayın geri sayımı nasıl ayarlanır?',
        step1: '[Yayın Geri Sayımı kurulum sayfasını](/setup/stream-countdown) aç.',
        step2:
          'Neyin geri sayımı? kısmında Başlangıç, Mola, Bitiş ya da Pomodoro seç. Bu seçim yazıyı ve ikonu belirler. Her biri ayrı bir Tarayıcı Kaynağı, istersen dördünü de ekle.',
        step3:
          'Neye Göre Saysın kısmında Süreye göre seçip dakikayı yaz ya da Saate göre seçip 21:00 gibi 24 saatlik bir saat yaz.',
        step4:
          "Bir preset seç, Sıfıra Gelince kısmında da süre bitince ekranda ne kalacağını belirle: bir mesaj, 00:00'da duran saat ya da hiçbir şey.",
        step5:
          "URL'yi kopyala ve sahneye OBS'te 1920 × 1080 Tarayıcı Kaynağı olarak ekle, saat sahnenin ortasına otursun.",
        p1: 'Kurulum sayfasındaki önizleme hızlı akar, bütün geri sayımı birkaç saniyede görürsün. Yayında gerçek zamanlı sayar.',
      },
      restart: {
        title: 'Geri sayımım neden baştan başlamıyor?',
        p1: 'Geri sayım, tarayıcı kaynağı yüklendiğinde başlar. Kaynak OBS açılırken yüklendiyse o zamandan beri sayıyor demektir, sen BRB sahnene geçtiğinde çoktan sıfıra inmiş olur.',
        p2: 'Tarayıcı Kaynağı özelliklerini aç ve "Sahne etkin olduğunda tarayıcıyı yenile" seçeneğini işaretle. OBS o sahneye her geçişte sayfayı yeniden yükler, geri sayım da her molada baştan başlar.',
        p3: "Kanalını yazdıysan sohbete `!countdown reset` de yazabilirsin, OBS'e dokunmadan baştan başlar. Klavye başında değilken en hızlı çözüm bu.",
      },
      clock: {
        title: 'Belirli bir saate nasıl geri sayılır?',
        p1: "Saate göre'yi seç ve duyurduğun saati yaz, örneğin 21:00. Geri sayım, OBS'in çalıştığı bilgisayarın saatini okur, bu yüzden kaynağın ne zaman yüklendiği fark etmez: 18:30'da 2:30:00, 20:55'te 05:00 gösterir.",
        p2: 'O saat bugün geçtiyse yarının aynı saatini hedefler. Yani gece açık bıraktığın bir kaynak ertesi yayına hazır olur, `!countdown reset` de onu bir sonrakine yeniden ayarlar.',
        p3: 'Başka ülkelerdeki izleyiciler kendi saatlerini değil senin geri sayımını görür, zaten olması gereken de bu: herkes aynı kalan süreyi görür.',
      },
      commands: {
        title: 'Modlar geri sayımı sohbetten değiştirebilir mi?',
        p1: 'Evet, kurulum sayfasında Twitch ya da Kick kanalını yazdığın anda. Sonrasında sen ve modların iki sohbette de şunları yazabilirsiniz:',
        caption: '!countdown komutları',
        colCommand: 'Komut',
        colDoes: 'Ne yapar',
        addDoes: '5 dakika ekler, 90s ve 1h30m de çalışır',
        removeDoes: '2 dakika düşer',
        setDoes: 'Kalan süreyi 10 dakikaya ayarlar',
        pauseDoes: 'Saati olduğu yerde duraklatır',
        startDoes: 'Duraklattıktan sonra devam ettirir',
        resetDoes: 'Geri sayımı baştan başlatır',
        cancelDoes: "Geri sayımı durdurup overlay'i gizler, sonraki komuta kadar",
        sceneDoes:
          'O sahneye geçirir, 5 dakika sayar (yazılmazsa 10m); !countdown break 5m Mola | Birazdan dönüyorum başlığı ve notu da değiştirir',
        titleDoes:
          'Başlığı bir sonraki sahne komutuna kadar değiştirir; !countdown title boş yazılırsa kurulumdaki yazıya döner',
        noteDoes:
          'Saatin altındaki notu bir sonraki sahne komutuna kadar değiştirir; !countdown note boş yazılırsa kurulumdaki nota döner',
        p2: "Komutları iki platformda da sadece sen ve modların çalıştırabilir, sohbetteki bir yanıt hiçbir zaman komut çalıştırmaz. Geri sayım herkese açık sohbetini diğer widget'lar gibi okur, giriş gerekmez.",
      },
      scenes: {
        title: 'Hangi geri sayım hangi sahneye gider?',
        p1: 'Başlangıç, yayına geçmeden önce açık tuttuğun sahneye gider, 10 dakika gibi bir süreyle ya da duyurduğun saatle. Mola, BRB sahnene daha kısa bir süreyle gider, genelde 5 ya da 10 dakika. Bitiş ise son sahneye gider, sohbet kapatmana ne kadar kaldığını görsün. Pomodoro, neyle uğraşıyorsan onun üstünde durur, moladan önce 25 dakikalık bir odak bloğunu sayar.',
        p2: 'Sahneleri sohbetten [OBS Bridge](/setup/obs-bridge) ile değiştiriyorsan modların seni BRB sahnesine alabilir, geri sayım da onunla birlikte başlar.',
      },
      ctaTitle: 'Geri sayımını hazırla',
      ctaText: "Sahneyi ve süreyi seç, önizlemede gör, URL'yi OBS'e kopyala.",
    },
    alerts: {
      title: "OBS'e Twitch ve Kick için abonelik, cheer ve raid uyarıları nasıl eklenir?",
      short: 'Yayın uyarıları ekleme',
      summary:
        "Hangi platformda hangi uyarıların çıktığı, temalar ve renkler, en az miktarlar, sesi OBS'e alma ve neden takip uyarısı olmadığı.",
      lead: "Yayın Uyarıları, Twitch ve Kick'teki her abonelik, hediye abonelik, Bits cheer'ı, Kicks hediyesi ve raid için kendi sesiyle animasyonlu bir uyarı gösterir. Kurulum sayfasında kanal adlarını yaz, bir tema seç ve URL'yi OBS'e 800 × 450 boyutunda Tarayıcı Kaynağı olarak ekle. Giriş gerekmez, tek URL iki platformu da kapsar.",
      setup: {
        title: "Yayın uyarıları OBS'e nasıl eklenir?",
        step1: '[Yayın Uyarıları kurulum sayfasını](/setup/stream-alerts) aç.',
        step2: "Twitch, Kick ya da İkisi'ni seç ve sadece kanal adlarını yaz.",
        step3: 'Bir tema ve renk seç, istemediğin uyarıları kapat.',
        step4:
          "URL'yi kopyala, OBS'e 800 × 450 boyutunda Tarayıcı Kaynağı olarak ekle ve kaynağı uyarıların çıkacağı yere taşı.",
        step5:
          'Sesin yayına gitmesi için kaynak özelliklerinde "OBS ile sesi kontrol etme" (Control audio via OBS) seçeneğini aç. Ses konusu aşağıda ayrıca anlatılıyor.',
        p1: "Uyarılar arasında kaynak boş ve şeffaftır. URL'yi kontrol etmek için bir tarayıcı sekmesinde açarsan kanalında bir şey olana kadar boş bir sayfa görürsün.",
        p2: "Sonradan değiştirmek için mevcut URL'ni kurulum sayfasındaki Widget URL alanına yapıştır. Kanalların ve ayarların geri gelir, yeni URL'yi kopyalayıp OBS'teki eskisinin yerine yapıştır.",
      },
      kinds: {
        title: 'Hangi uyarılar var?',
        caption: "Yayın Uyarıları'nın Twitch ve Kick'te gösterdiği olaylar",
        colAlert: 'Uyarı',
        sub: 'Abonelikler',
        subTwitch: 'Yeni abonelikler ve paylaşılan yenilemeler, ay sayısı ve mesajla birlikte',
        subKick:
          'Yeni abonelikler ve yenilemeler, Kick gönderdiğinde ay sayısıyla, bir de sohbette paylaşılan yenilemeler',
        gift: 'Hediye Abonelikler',
        giftBoth: 'Her hediye için tek uyarı, hediye edenin adı ve abonelik sayısıyla',
        bits: 'Bits ve Kicks',
        bitsTwitch: "Bits cheer'ları, miktar ve mesajla birlikte",
        bitsKick: 'Kicks, miktar ve mesajla birlikte',
        raid: "Raid'ler",
        raidTwitch: 'Raid atan kanal ve kaç izleyiciyle geldiği',
        raidKick: 'Raid atan kanal, Kick gönderirse izleyici sayısı da',
        p1: "50'li bir hediye abonelik 50 değil, tek uyarı olarak çıkar, hediyeyi alanlar için de ayrıca uyarı çıkmaz. Anonim hediyede isim olarak Anonim yazar. Tier'lar gösterilmez: Prime, Tier 1, Tier 2 ya da Tier 3 abonelik aynı uyarıyı alır.",
        p2: "Kick çoğu abonelikte ay sayısını gönderir ama bazı kanallara hiç göndermez, o zaman uyarıda sadece abone olduğu yazar. Kick'te bir izleyici yenilemesini sonradan sohbette paylaşırsa bunun için ay sayısı ve mesajla ayrı bir uyarı çıkar, yani tek bir Kick yenilemesi iki kez görünebilir. Twitch'te yenileme sohbete ancak izleyici paylaşınca düşer, o yüzden bir kez görünür.",
        p3: "Twitch Shared Chat oturumunda sohbeti paylaştığın diğer kanallara gelen abonelik, hediye, cheer ve raid'ler görünmez. Uyarı sadece kendi kanalın için çıkar.",
      },
      follows: {
        title: 'Neden takip ya da bağış uyarısı yok?',
        p1: 'Twitch ve Kick, giriş yapılmamış bir sayfaya yeni takipçileri göstermiyor, iki platformun da kendine ait bir bağış sistemi yok. Yayın Uyarıları sadece iki platformun her izleyiciye gönderdiği bilgileri kullanır. Bu yüzden giriş istemeden ve iki platformda da aynı şekilde çalışır.',
      },
      look: {
        title: 'Hangi temalar ve renkler var?',
        neon: 'Neon (varsayılan): synth sesleriyle köşeli, bilim kurgu tarzı bir şerit. Giderken bir neon tabela gibi titreyip söner.',
        celestial: 'Göksel: yıldızların altında lacivert bir kart, ince bir çerçeve ve çan sesleriyle.',
        p1: "Renk, uyarının vurgu rengi. Varsayılan Platform seçeneğinde Twitch uyarıları mor, Kick uyarıları yeşil görünür. İstersen bütün uyarılar için tek bir renk de seçebilirsin: mavi, mor, pembe, kırmızı, altın ya da yeşil. URL'de iki kanal da varsa küçük bir TWITCH ya da KICK etiketi uyarının nereden geldiğini gösterir.",
        p2: "Her uyarının başlığını en fazla 24 karakter olacak şekilde değiştirebilir ya da boş bırakıp Yeni Abone gibi varsayılanı kullanabilirsin. Neon başlıkları büyük harfle yazar. Uyarı Dili, uyarıdaki kelimelerin dilini belirler: İngilizce, İspanyolca, Fransızca, Almanca, Japonca, Portekizce ya da Türkçe. Bu seçim URL'de saklanır, OBS hangi dilde olursa olsun değişmez.",
      },
      min: {
        title: "Küçük hediye, cheer ve raid'ler nasıl atlanır?",
        caption: "Yayın Uyarıları'nda en az miktarlar",
        colSetting: 'Ayar',
        colDefault: 'Varsayılan',
        colRange: 'Aralık',
        gift: 'En Az Abonelik (hediye abonelik)',
        giftRange: '1 ile 100.000 arası',
        bits: 'En Az Miktar (Bits ya da Kicks)',
        bitsRange: '1 ile 100.000 arası',
        raid: "En Az İzleyici (raid'ler)",
        raidRange: '0 ile 100.000 arası',
        p1: "En az değerin altında kalanlar için uyarı çıkmaz. Tek bir En Az Miktar hem Bits hem Kicks için geçerli, aboneliklerde ise alt sınır yok. Kick bir raid'i izleyici sayısı olmadan gönderirse 0 izleyici sayılır, yani En Az İzleyici 1 ya da daha fazlaysa o raid atlanır.",
      },
      queue: {
        title: 'Aynı anda çok sayıda uyarı gelirse ne olur?',
        p1: 'Uyarılar sıralarını bekler ve geldikleri sırayla, aralarında kısa bir boşlukla tek tek gösterilir. Her birinin ne kadar kalacağını Ekranda Kalma Süresi belirler: 3 ile 20 saniye arası, varsayılan 7. Sırada en fazla 30 uyarı bekleyebilir, daha fazlası birikirse en yeni gelenler atlanır.',
        p2: "Varsayılan olarak açık olan İzleyici Mesajını Göster, izleyicinin yenilemesiyle, Bits'iyle ya da Kicks'iyle birlikte yazdığı mesajı gösterir. Linkler çıkarılır, uzun mesajlar kısaltılır, böylece kimse yayınına link koyamaz.",
      },
      sound: {
        title: "Uyarı sesi OBS'e nasıl alınır?",
        step1:
          'Yayın Uyarıları kaynağına çift tıkla, "OBS ile sesi kontrol etme" (Control audio via OBS) kutusunu işaretle ve Tamam\'a bas. Kaynak artık Ses Karıştırıcı\'da (Audio Mixer) görünür.',
        step2:
          "Üst menüden Düzenle → Gelişmiş Ses Özellikleri'ni aç (Edit → Advanced Audio Properties).",
        step3:
          'Uyarıları sen de duymak istiyorsan kaynağın Ses İzleme ayarını "İzleme Aktif Edildi" (Monitoring Enabled) yap. Eski OBS sürümlerinde bu seçeneğin adı Monitor and Output.',
        p1: "Ses Seviyesi 0 ile 100 arasında, varsayılan 50, 0 da sesi kapatır. Her uyarının temaya uyan kendi kısa sesi var: Neon'da synth, Göksel'de çan sesleri. OBS sesi kendiliğinden çalar, normal bir tarayıcı sekmesinde ise sayfaya bir kez tıklayana kadar ses çıkmaz.",
      },
      test: {
        title: 'Uyarılar yayından önce nasıl denenir?',
        p1: 'Kurulum sayfasındaki önizlemede sessiz örnek uyarılar gelir. Altındaki Dene düğmeleri abonelik, hediye, Bits/Kicks ve raid uyarısını seçtiğin ses seviyesinde, sesiyle birlikte oynatır. Böylece temayı seçmeden önce görüp duyabilirsin.',
        warnTitle: "Dene düğmeleri OBS'e ulaşmaz",
        warn: "Sadece kurulum sayfasındaki önizlemede çalışırlar. OBS'teki kaynak yalnızca kanalına gelen gerçek abonelik, hediye, cheer ve raid'leri gösterir, yani ona deneme uyarısı gönderemezsin.",
        p2: 'Kaynağın olduğu sahne açık kalsın ve "Görünür değilken kaynağı kapat" kapalı dursun. Kaynak kapalıyken gelen uyarılar kaçırılır, sonradan da gösterilmez.',
      },
      ctaTitle: "Yayın Uyarıları'nı kur",
      ctaText: "Kanallarını yaz, bir tema seç, URL'yi kopyala. Sıradaki abonen için uyarı hazır.",
    },
    reader: {
      title: "Twitch ve Kick sohbeti tek pencerede ya da OBS dock'unda nasıl okunur?",
      short: "Sohbeti OBS dock'unda okuma",
      summary:
        "Sohbet Okuyucu'yu açma, OBS'e dock olarak ekleme, bağlantı kopunca ne olduğu ve sayfayı yenileyince sohbetin nasıl korunduğu.",
      lead: "Sohbet Okuyucu, Twitch ve Kick sohbetini bir tarayıcı sekmesinde ya da OBS dock'unda tek listede gösterir, böylece yayın yaparken sohbeti okuyabilirsin. Sohbet Kutusu kurulum sayfasındaki Sohbet Okuyucu'yu Aç düğmesiyle açılır. Bağlantı koparsa kendi kendine yeniden bağlanır, her kopmayı listeye not düşer ve sayfayı yenilesen de sohbetin kaybolmaz.",
      open: {
        title: 'Sohbet Okuyucu nasıl açılır?',
        step1:
          '[Sohbet Kutusu kurulum sayfasını](/setup/chat-widget) aç ve Twitch kanalını, Kick kanalını ya da ikisini birden yaz.',
        step2: "Widget URL alanının altındaki Sohbet Okuyucu'yu Aç düğmesine tıkla. Okuyucu yeni bir sekmede açılır.",
        step3: 'Bir dahaki sefere aynı okuyucuyu açmak için sekmeyi yer imlerine ekle ya da adresini bir yere kaydet.',
        p1: "Okuyucu, kanalları ve birkaç Sohbet Kutusu ayarını da yanına alır: emote sağlayıcıları, rozetler, Botları Gizle, Komutları Gizle ve Vurgular. Yazı tipi, düzen, animasyon ve diğer görünüm ayarları overlay'de kalır, okuyucunun kendi yazı boyutu ve saat ayarı var. Aldığı ayarları değiştirmek için onları kurulum sayfasında değiştir ve okuyucuyu yeniden aç.",
      },
      dock: {
        title: "Sohbet Okuyucu OBS'e dock olarak nasıl eklenir?",
        step1: "Sohbet Okuyucu'yu aç ve adres çubuğundaki adresi kopyala.",
        step2:
          "OBS'te üst menüden Paneller → Özel Tarayıcı Yuvaları'nı aç (Docks → Custom Browser Docks). Eski sürümlerde bu menü Görünüm → Paneller (View → Docks) altında.",
        step3: "Yuva Adı sütununa Sohbet gibi bir ad yaz, adresi URL sütununa yapıştır ve Uygula'ya bas.",
        step4: "Yeni dock'u OBS penceresinde istediğin yere sürükle.",
        p1: "OBS'in kendi tarayıcı depolaması var, bu yüzden dock'un geçmişi ve ayarları normal tarayıcındakinden ayrı tutulur.",
      },
      shows: {
        title: 'Sohbet Okuyucu neler gösterir?',
        p1: "İki sohbetten gelen mesajları geldikleri sırayla tek listede gösterir. İki kanal da girildiyse her mesajın yanında nereden geldiğini gösteren bir Twitch ya da Kick simgesi olur. Emote'lar, rozetler ve kullanıcı adı renkleri Sohbet Kutusu'ndakiyle aynı görünür.",
        p2: 'Silinen mesajlar listede kalır, üstü çizilir ve yanına (silindi) yazılır, böylece neyin kaldırıldığını yine görürsün. Biri susturulur ya da banlanırsa önceki mesajları da aynı şekilde işaretlenir. Bir mod sohbeti temizlerse listeye bunu söyleyen bir satır düşer.',
        p3: 'A- ve A+ yazı boyutunu 12 ile 28 piksel arasında değiştirir, varsayılan 15. Saat düğmesi mesaj saatlerini gösterir ya da gizler, çöp kutusu düğmesi de ikinci tıklamada geçmişi temizler. Okuyucu yazı boyutunu ve saat ayarını hatırlar.',
        p4: 'Bir şey okumak için yukarı kaydırırsan liste akmayı bırakır. Alttaki düğme yeni mesajları sayar, ona tıklayınca canlı sohbete geri dönersin.',
      },
      drops: {
        title: 'Bağlantı koparsa ne olur?',
        p1: 'Her kanalın durumu en üstte yazar: Bağlanıyor, Bağlı ya da Yeniden bağlanıyor. Kick adı bulunamazsa Kanal bulunamadı yazar. Bir sohbet bağlantısı koptuğunda bir uyarı bir sonraki denemeye kalan süreyi sayar, Şimdi dene düğmesi de hemen tekrar dener. Denemeler 1 saniye arayla başlar, sonra yavaşlayıp 30 saniyede bire iner.',
        p2: 'Okuyucu, kapanmadan sessizce susan bağlantıları da yakalar. Bu, bir ağ kesintisinden sonra olabiliyor. 30 saniye boyunca hiçbir şey gelmezse sohbetin hâlâ orada olup olmadığını kontrol eder, cevap gelmezse yeniden bağlanır. Bilgisayarının internet bağlantısı giderse bunu sana söyler ve internet gelir gelmez yeniden bağlanır.',
        p3: 'Her kopma listeye yazılır, örneğin "Twitch sohbet bağlantısı koptu" ve "12 sn sonra Twitch sohbetine tekrar bağlanıldı". Böylece hangi aralıkta mesaj eksik olabileceğini tam olarak bilirsin.',
      },
      history: {
        title: 'Sayfayı yenileyince sohbet kaybolur mu?',
        p1: 'Hayır. Okuyucu son 1000 satırı tarayıcına kaydeder ve yeniden açtığında geri getirir. Ardından "Son ziyaretinden kalan mesajlar, son kayıt:" yazan ve saati gösteren bir satır gelir. 12 saatten eski satırlar silinir.',
        p2: 'Okuyucu kapalıyken yazılan mesajlar geri gelmez: o satırın üstündeki her şey son ziyaretinden, altındaki her şey yeni. Geçmiş, kanallara göre ayrı tutulur ve Geçmişi temizle o geçmişi siler.',
      },
      limits: {
        title: 'Sohbet Okuyucu neleri yapamaz?',
        send: 'Mesaj gönderemez, moderasyon yapamaz. Sohbeti giriş yapmamış bir izleyici gibi anonim olarak okur.',
        events:
          'Abonelik, hediye ya da raid bildirimlerini göstermez. Bunlar için yayınına [Yayın Uyarıları](/setup/stream-alerts) ekle.',
        missed: 'Kapalıyken yazılan mesajları iki platformda da geri getiremez.',
      },
      ctaTitle: "Sohbet Okuyucu'yu aç",
      ctaText: "Sohbet Kutusu kurulum sayfasında kanallarını yaz ve Sohbet Okuyucu'yu Aç'a tıkla.",
    },
  },
  presets: {
    classic: 'Klasik',
    classicTag: "Her widget'ın kendi görünümü",
    funTag: 'Eğlencesine',
    breadcrumb: "Preset'ler",
    eyebrow: "Preset'ler",
    title: "Yayın overlay'lerin için oyun preset'leri",
    lead:
      "Seçtiğin preset'le Sohbet Kutusu, Yayın Uyarıları, Abone Hedefi, Takipçi Hedefi, Sayaç, Etkinlik Listesi, Kapanış Jeneriği, İzleyici Sırası, Destekçi Sıralaması, Alt Bant, Görev Listesi, Öne Çıkan Mesaj, Emote Kombosu, Bits & Kicks Hedefi, Şimdi Çalıyor, Subathon Timer, Sohbet Anketi, Çekiliş kazanan overlay'i, Yayın Çerçeveleri, Yayın Geri Sayımı, Sosyal Medya ve Çark aynı çerçeveyi, yazı tiplerini ve renkleri alır. İstersen hepsinde aynısını kullan, istersen her birinde başka birini.",
    pickTitle: 'Bir preset seç',
    pickText:
      "League of Legends (LoL), World of Warcraft (WoW), Dota 2, Valorant, Counter-Strike 2 (CS2), Minecraft, Fortnite, Rocket League, PUBG: Battlegrounds, Mount & Blade ve Kingdom Come: Deliverance için hazır preset'ler, bir de eğlencesine Glitch, Operator, Conquest, Flower, Pizza, Halloween, Starway, Aftermath ve Army.",
    by: 'Hazırlayan: {author}',
    community: 'Topluluk',
    makeDefault: "{name} preset'ini her widget'ta kullan",
    isDefault: "{name} varsayılan preset'in",
    defaultHint:
      "Bu tarayıcıdaki her kurulum sayfası varsayılan preset'inle açılır. Yine de her widget'ta başka bir preset seçebilirsin.",
    previewTitle: "Her widget'ta {name}",
    setUp: '{widget} kurulumu',
    previewIframeTitle: "{name} preset'iyle {widget} önizlemesi",
    descriptions: {
      classic: "Her widget'ın kendi görünümü, seçtiğin renklerle.",
      rift: 'Koyu lacivert üstünde altın ve turkuaz, parlayan barlarla.',
      realm: 'Koyu deri üstünde bronz ve altın, ışık huzmeleriyle.',
      flower: 'Yumuşak pembeler, etrafta uçuşan küçük çiçeklerle.',
      ancient: 'Koyu demir ve ateş kırmızısı, için için yanan barlarla.',
      agent: 'Keskin kırmızı ve koyu gri, bar ilerledikçe hızlı bir kesikle.',
      defuse: 'Kehribar ve gri, yanıp sönen kırmızı bir ışıkla.',
      blocks: 'Baştan sona yeşil ve bloklu, blok blok dolan barlarla.',
      pizza: 'Hamur ve peynir renkleri, etrafta uçuşan pizza dilimleriyle.',
      halloween:
        'Gece moru üstünde balkabağı turuncusu, etrafta uçuşan balkabakları, hayaletler ve yarasalarla.',
      starway:
        'Derin uzayda mor ve altın, parıldayan yıldızlar ve barlar ilerledikçe kuyruklu yıldızlarla.',
      aftermath:
        'Paslı demir üstünde haki, barların etrafında uzun otlar, ateş böcekleri ve dönen bir dişliyle.',
      army: 'Kamuflaj üstünde asker yeşili ve haki, barların etrafında uzun otlar ve ilerledikçe kalkan tozla.',
      storm: 'Gök mavisi ve mor, teknik çizim gibi kurulan barlarla.',
      boost: 'Mavi ve turuncu, bar ilerledikçe hız çizgileri ve roketlerle.',
      airdrop: 'Zeytin yeşili ve sarı, bar ilerledikçe işaret fişeği dumanıyla.',
      conquest: 'Koyu metal üstünde turuncu, radar taramasıyla.',
      operator: 'Siyah, beyaz ve limon yeşili, bar ilerledikçe isabet işaretleriyle.',
      banner: 'Koyu ahşap üstünde eski altın ve kırmızı, demir gibi dövülen barlarla.',
      glitch: "Kırmızı, camgöbeği ve sarı; her şey glitch'leniyor.",
    },
    existingTitle: "OBS'te zaten widget'ların var mı?",
    existingText:
      "URL'lerini buraya alt alta yapıştır, {name} preset'iyle güncellenmiş hallerini kopyala. Sonra her birini OBS'te kendi tarayıcı kaynağının URL alanına yapıştır. URL'deki diğer ayarlar olduğu gibi kalır.",
    existingLabel: "Widget URL'leri",
    existingResult: "{name} preset'iyle URL'lerin",
    existingUnsupported: 'Preset desteklemiyor, olduğu gibi bırakıldı',
    existingInvalid: "Senchabot widget URL'si değil",
    communityTitle: "Kendi preset'ini yap",
    communityText:
      "Bir preset tek bir küçük JSON dosyası: dokuz renk, iki Google Fonts yazı tipi ve bir çerçeve stili. Seninkini GitHub'da pull request olarak gönder. Kabul edilince burada ve bütün kurulum sayfalarında senin adınla görünür.",
    communityLink: 'Preset nasıl yapılır?',
    communityEmpty: "Henüz topluluk preset'i yok. İlki seninki olabilir.",
    disclaimer:
      "Oyun adları, sahiplerinin markalarıdır. Bu preset'ler oyun görseli içermeyen, hayran yapımı renk, yazı tipi ve çizim stilleridir. Oyun yapımcılarıyla bir bağlantıları yok, onlar tarafından onaylanmış da değiller.",
    faqTitle: "Preset'ler hakkında sorular",
    faq1Q: "Preset'ler OBS'e eklediğim widget'ları da değiştirir mi?",
    faq1A:
      "Hayır. Widget'ın görünümü URL'sinin bir parçası, yani OBS'teki widget yeni bir URL alana kadar aynı görünür. URL'lerini yukarıdaki kutuya yapıştır, preset eklenmiş hallerini al.",
    faq2Q: "Her widget'ta farklı bir preset kullanabilir miyim?",
    faq2A:
      "Evet. Varsayılan preset sadece kurulum sayfalarının hangi preset'le açılacağını belirler. Herhangi bir widget'ın kurulum sayfasında başka bir preset seçebilirsin, o preset de o widget'ın URL'sine yazılır.",
    faq3Q: "Hangi widget'lar preset destekliyor?",
    faq3A:
      "Abone Hedefi, Bits & Kicks Hedefi, Takipçi Hedefi, Sohbet Anketi, Sohbet Kutusu, Öne Çıkan Mesaj, Emote Kombosu, Yayın Uyarıları, Sayaç, Subathon Timer, Çekiliş kazanan overlay'i, Yayın Çerçeveleri, Yayın Geri Sayımı, Sosyal Medya, Şimdi Çalıyor, Çark, Etkinlik Listesi, Kapanış Jeneriği, İzleyici Sırası, Destekçi Sıralaması, Alt Bant ve Görev Listesi. Emote Duvarı sadece emote gösterdiği, Sub Sprout da kendi bitkilerini çizdiği için ikisi kendi görünümünde kalır.",
    faq4Q: 'Bunlar oyunların resmi görünümleri mi?',
    faq4A:
      'Hayır. Renklerden, ücretsiz Google Fonts yazı tiplerinden ve sıfırdan çizilmiş süslemelerden oluşan hayran yapımı stiller. Oyun logosu ya da görseli içermezler, oyun yapımcılarıyla da bir bağlantıları yok.',
    faq5Q: "Modlarım preset'i sohbetten değiştirebilir mi?",
    faq5A:
      "Evet. Sen ve modların sohbete !preset ve bir preset'in adını ya da oyununu yazabilirsiniz, örneğin !preset blocks; sohbetini okuyan her overlay o preset'e geçer ve yenilense de öyle kalır. !preset reset her overlay'i kendi preset'ine döndürür. Sohbet okumayan overlay'ler URL'lerindeki preset'te kalır.",
    field: {
      label: 'Preset',
      tip: "Bu widget için hazır bir görünüm, yani çerçeve, yazı tipleri ve renkler. Widget'ların birbirine uysun istiyorsan hepsinde aynı preset'i seç.",
      browse: "Tüm preset'ler",
      show: "{count} preset'i göster",
      hide: "Preset'leri gizle",
      random: 'Rastgele bir preset seç',
      owns: "Renkler ve yazı tipleri {name} preset'inden geliyor.",
      makeDefault: "{name} preset'ini varsayılan yap",
      makeDefaultTip: "Bu tarayıcıdaki bütün kurulum sayfaları bu preset'le açılır.",
      isDefault: "Varsayılan preset'in",
      effects: 'Efektler',
      effectsTip:
        "{name} preset'ine özel animasyonlar: barlar dolarken, paneller ekrana gelirken ve arada bir boştayken oynar.",
      font: 'Yazı tipi',
      fontTip:
        "{name} preset'inin yazı tiplerini koru ya da bu widget'ı başka bir yazı tipiyle göster. Renkler, çerçeve ve efektler {name} preset'inden gelmeye devam eder.",
      presetFonts: "{name} preset'inin yazı tipleri",
      ownsColors: "Renkler {name} preset'inden geliyor.",
      seeMore: "{name} preset'iyle daha fazla overlay gör",
    },
  },
  faqPage: {
    breadcrumb: 'SSS',
    title: 'Sık sorulan sorular',
    lead: "Senchabot Extensions'ın ücreti, gizliliği, desteklenen platformlar ve widget adresleri hakkında kısa cevaplar. Belirli bir widget'ın kurulumu için [rehberlere](/guides) bak.",
    groups: {
      edition: 'Community Edition ve bulut sürümü',
      basics: 'Ücret ve hesap',
      platforms: 'Programlar ve platformlar',
      urls: 'Widget adresin ve gizlilik',
      help: 'Destek',
    },
    editionQ: 'Senchabot Extensions Community Edition nedir?',
    editionA:
      "Senchabot Extensions'ın açık kaynak sürümü. Kodu GPL-3.0 lisansıyla [GitHub'da](https://github.com/senchabot-opensource/monorepo) duruyor, isteyen herkes kendi sunucusunda barındırabilir. Bulut sürümü ise Senchabot ekibinin [extensions.senchabot.com](https://extensions.senchabot.com) adresinde sunduğu sürüm.",
    cloudQ: 'Community Edition ile bulut sürümü arasındaki fark ne?',
    cloudA:
      "Community Edition sana kodun kendisini veriyor: inceleyebilir, değiştirebilir, kendi sunucunda barındırabilirsin. Bulut sürümünde kuracak bir şey yok: widget'ını seçip URL'sini OBS'e yapıştırıyorsun, o kadar. TikTok LIVE sohbetini de okuyor; widget'ı, preset'i ve rehberi daha fazla. İkisi de ücretsiz.",
    botsQ: "Senchabot sohbet botu da Community Edition'a dahil mi?",
    botsA:
      "Bir kısmı dahil. Depoda bu widget'ların yanında Twitch botu, Discord botu ve Dashboard var. Kick, YouTube ve TikTok için [senchabot.com](https://senchabot.com) adresindeki bulut sürümünü kullanabilirsin.",
    freeQ: 'Senchabot Extensions ücretsiz mi?',
    freeA:
      "Evet. Tüm widget'lar ve araçlar ücretsiz; ücretli paket, filigran ya da premium hesap yok. Community Edition'ın kaynak kodu GPL-3.0 lisansıyla GitHub'da açık.",
    loginQ: '"Giriş gerektirmez" ne demek?',
    loginA:
      "Bu sitede hesap açmazsın, Twitch ya da Kick ile giriş yapmazsın ve bir şey indirmezsin. Kanal adını yazarsın, kurulum sayfası sana bir adres verir. Widget'lar herkese açık sohbeti anonim olarak okur: Twitch'e isimsiz bir izleyici gibi bağlanır, Kick'te herkese açık sohbet akışını dinler. Bu yüzden sohbete yazamaz, moderasyon yapamaz ve hesabındaki özel bilgilere erişemez. Birkaç ekstra herkese açık sohbetin ötesine geçer ve bunun yerine Senchabot bağlantını kullanır: takip uyarıları ve hedefleri, Sohbet Kutusu'ndaki YouTube sohbeti ve Klip Tekrarı'ndaki Twitch klipleri. Bunlar için kurulum sayfasını Senchabot Dashboard'dan açarsın.",
    affiliatedQ: "Senchabot Extensions'ın Twitch ya da Kick ile bir bağı var mı?",
    affiliatedA:
      "Hayır. Senchabot Extensions'ı, Twitch, Kick, YouTube, TikTok ve Discord için bir topluluk botu olan Senchabot geliştiriyor. Twitch, Kick, YouTube ya da TikTok ile resmi bir bağlantısı, ortaklığı ya da onayı yok.",
    appsQ: 'Hangi yayın programlarıyla çalışır?',
    appsA:
      'OBS Studio ve tarayıcı kaynağı (browser source) destekleyen diğer yayın programlarıyla. Her widget bir web adresi olarak çalışır, kaynağa bu adresi yapıştırırsın. Rehberlerimiz OBS Studio için yazıldı.',
    platformsQ: "Hangi widget'lar Twitch'i, hangileri Kick'i destekliyor?",
    platformsA:
      "Hepsi iki platformu da destekliyor. Sohbet Kutusu, Emote Duvarı, Sub Sprout, Subathon Timer, Yayın Uyarıları, Abone Hedefi, Takipçi Hedefi, Sayaç, Etkinlik Listesi, Kapanış Jeneriği, İzleyici Sırası, Destekçi Sıralaması, Alt Bant, Görev Listesi, Hedef Listesi, Emote Kombosu, Ban Çekici, İlk Mesaj Karşılama, Hediye Menüsü, Hype Ölçer, Halat Çekme, Paraşüt Atlayışı, Öne Çıkan Mesaj, Bits & Kicks Hedefi, Destek Hedefi, Hava Durumu, Kar Yağışı, Sohbet Anketi, Yayın Geri Sayımı, Pomodoro Sayacı, IRL HUD Overlay, Klip Tekrarı ve Çark tek adreste Twitch ve Kick kanalını birlikte dinler. OBS Bridge iki sohbetten gelen komutları dinler ve her yetkili kullanıcı kendi platformuyla eklenir. Çekiliş her seferinde tek platformda çalışır, Twitch ya da Kick. Yayın Çerçeveleri, Sosyal Medya, Komut Döngüsü ve Şimdi Çalıyor sohbeti okumaz, bu yüzden iki platformda da aynı şekilde çalışır. Sohbet Kutusu'nda 7TV emote'ları iki platformda, BTTV ve FFZ emote'ları sadece Twitch'te görünür.",
    editQ: "Widget'ı sonradan nasıl değiştiririm?",
    editA:
      "Kurulum sayfasında ayarları değiştir, yeni adresi kopyala ve OBS'te kaynağın URL alanındaki eski adresin yerine yapıştır. Sohbet Kutusu, Emote Duvarı, Sub Sprout, Subathon Timer, Yayın Uyarıları, Abone Hedefi, Takipçi Hedefi, Sayaç, Etkinlik Listesi, Kapanış Jeneriği, İzleyici Sırası, Destekçi Sıralaması, Alt Bant, Görev Listesi, Hedef Listesi, Emote Kombosu, Ban Çekici, İlk Mesaj Karşılama, Hediye Menüsü, Hype Ölçer, Halat Çekme, Paraşüt Atlayışı, Öne Çıkan Mesaj, Bits & Kicks Hedefi, Destek Hedefi, Şimdi Çalıyor, Sohbet Anketi, Yayın Çerçeveleri, Sosyal Medya, Komut Döngüsü, Yayın Geri Sayımı, Pomodoro Sayacı, IRL HUD Overlay, Hava Durumu, Kar Yağışı, Klip Tekrarı ve Çark'ta eski adresini kurulum sayfasındaki Widget URL alanına yapıştırırsan bütün ayarların geri yüklenir, baştan başlaman gerekmez.",
    oldUrlsQ: 'Eski widget adreslerim çalışmaya devam eder mi?',
    oldUrlsA:
      "Evet. Güncellemeler mevcut adresleri bozmayacak şekilde yapılır: parametre adları, değerleri ve varsayılanları değişmez. Örneğin Sohbet Kutusu'ndaki eski keep=true hâlâ Süresiz anlamına gelir ve Sub Sprout eski channel ve platform parametrelerini hâlâ okur.",
    privacyQ: 'Ayarlarım nerede duruyor, hangi veriler nereye gidiyor?',
    privacyA:
      "Ayarların bir hesapta ya da veritabanında değil, widget adresinin içinde durur. Bu yüzden adresi bilen herkes aynı widget'ı açabilir. Her sitede olduğu gibi açtığın sayfa adresi barındırma altyapımıza ulaşır ve istek kayıtlarında görünebilir. Widget'lar sohbeti doğrudan Twitch ve Kick'ten anonim olarak okur, emote'ları 7TV, BetterTTV ve FrankerFaceZ'den, Twitch kanal bilgisini ivr.fi'den alır. Çekiliş katılımcıları ve kazananları kendi tarayıcında kalır. OBS Bridge adresinde OBS WebSocket şifren bulunduğu için onu şifre gibi sakla.",
    emptyQ: "Widget'ım OBS'te neden boş görünüyor?",
    emptyA:
      'Sohbet Kutusu ve Emote Duvarı sohbette bir şey olana kadar şeffaf ve boştur, önce sohbete bir mesaj yaz. Hâlâ bir şey yoksa kanal alanına link değil sadece kanal adını yazdığından ve adın doğru olduğundan emin ol. Ayrıntılı kontrol listesi OBS rehberinde.',
    bugQ: 'Widget istemek ya da hata bildirmek için ne yapmalıyım?',
    bugA: "GitHub'daki senchabot-opensource/monorepo deposunda yeni bir issue aç. Hata bildirirken widget adresini (şifre içeriyorsa şifreyi silerek), kullandığın yayın programını ve ne gördüğünü yaz. Fikirler için GitHub Discussions'ı ya da Senchabot Discord sunucusunu da kullanabilirsin. Konu extensions.senchabot.com'daki bulut sürümüyse [iletişim sayfasından](https://senchabot.com/dashboard/contact) yaz.",
    ctaTitle: 'Cevabını bulamadın mı?',
    ctaText:
      "Rehberlerde adım adım kurulum ve sorun giderme var. Hâlâ takıldıysan GitHub'da bize yaz.",
    ctaGuides: 'Rehberlere git',
    ctaIssue: "GitHub'da issue aç",
  },
  changelog: {
    breadcrumb: 'Yenilikler',
    title: 'Yenilikler',
    lead: "Senchabot Extensions'a eklenen özellikler ve düzeltilen hatalar, en yenisi en üstte. Liste projenin [GitHub'daki](https://github.com/senchabot-opensource/monorepo/commits/dev/apps/extensions) commit geçmişinden hazırlanıyor.",
    site: 'Site',
    entries: {
      presetArmy:
        "Yeni Army preset'i: kamuflaj paneller üstünde asker yeşili ve haki, barların etrafında uzun otlar; bar her ilerlediğinde ucunda toz kalkar ve taze otlar fışkırır, bildirim kartlarında yıldızlı bir plaka belirir, hedefe ulaşınca da barın arkasında şafak söker.",
      presetAftermath:
        "Yeni Aftermath preset'i, otların geri aldığı bir şehir için: paslı, perçinli demir paneller, barların etrafında uzun otlar ve ateş böcekleri, başlarında da paslı bir dişli; bar her ilerlediğinde dişli bir tık döner, ucunda toz kalkar ve taze otlar fışkırır, hedefe ulaşınca da dişli buhar püskürterek döner ve şafak söker.",
      presetStarway:
        "Yeni Starway preset'i: barların etrafında yıldızlar parıldıyor ve arada bir yıldız kayıyor; bar her ilerlediğinde ucundan yıldız tozu bırakan bir kuyruklu yıldız fırlıyor, hedefe ulaşınca da bir galaksi dönmeye başlıyor.",
      presetBoostRockets:
        "Boost preset'ine roketler geldi: bar her ilerlediğinde ucundan bir roket kalkıyor, hedefe ulaşınca da bir roket yağmuru fırlıyor.",
      subathonSeconds:
        'Subathon Timer artık saniye de ekleyebiliyor: abonelik, hediye abonelik ya da 500 Bits veya Kicks başına eklenen süre dakika ve saniye olarak girilebiliyor, örneğin 1 dk 30 sn ya da sadece 30 sn; zamanlayıcı da eklenen süreyi +1:11 yerine +71 sn diye yazabiliyor.',
      presetHalloween:
        "Yeni Halloween preset'i: barların etrafında balkabakları, hayaletler ve yarasalar uçuşuyor; bar her ilerlediğinde ucundan bir balkabağı fırlıyor ve içinden bir hayalet yükseliyor, hedefe ulaşınca da hayaletlerle yarasalar dört bir yana uçuşuyor.",
      irlHudFollows:
        "IRL HUD Overlay'e Entegrasyonlar sekmesi geldi: kanalın Senchabot'a bağlıysa her yeni takipçi para ekler.",
      streamAlertsFollows:
        "Yayın Uyarıları artık takip uyarısı gösterebiliyor, kanalın Senchabot'a bağlıysa.",
      presetCommand:
        "Sen ve modların artık preset'i sohbetten değiştirebilirsiniz: !preset ve bir preset'in adı ya da oyunu, örneğin !preset blocks, sohbetini okuyan her overlay'i o preset'e geçirir; !preset reset her birini kendi preset'ine döndürür.",
      hudMedievalMmorpg:
        "IRL HUD Overlay ve Hava Durumu'na iki yeni stil geldi: Orta Çağ ve MMORPG. Bu stillerde HUD dolar yerine altın sikke sayar, mini harita da parşömen ya da altın çerçeveli olur.",
      presetsFont:
        "Preset seçicinin altındaki yeni Yazı tipi kutusu, widget'ı preset'in kendi yazı tipleri yerine Inter, Roboto, Nunito, JetBrains Mono, Source Serif 4 ya da sistem yazı tipinle gösterir; preset'in renkleri, çerçevesi ve efektleri aynen kalır.",
      presetsRandom:
        "Her kurulum sayfasında preset seçicinin yanındaki zar rastgele bir preset seçiyor. Ana sayfada her widget önizlemesi her ziyarette farklı bir preset'le geliyor ve kurulum sayfası o preset'le açılıyor.",
      presetsFlowerPizza:
        "İki yeni preset, Flower ve Pizza, Dynasty ile Village'ın yerini aldı: barların etrafında küçük çiçekler ve pizza dilimleri uçuşuyor, bar her ilerlediğinde ucunda bir kiraz çiçeği açıyor ya da bir dilim fırlıyor. Dynasty ya da Village seçili widget'lar klasik görünümlerine döner.",
      presetEffects:
        "Her preset'in artık kendine özel bir efekti var: barlar dolarken parlıyor, yanıyor, çiçek açıyor, inşa ediliyor ya da glitch'leniyor; paneller kendi girişleriyle geliyor, ulaşılan hedefler daha büyük bir gösteriyle kutlanıyor. Preset seçicinin altındaki Efektler anahtarıyla kapatabilirsin.",
      presetsFollowerGoal:
        "Preset sayfası artık Takipçi Hedefi'ni de gösteriyor ve oraya yapıştırılan Takipçi Hedefi URL'lerine preset ekliyor.",
      presetsConquestOperatorBannerGlitch:
        'Preset alan her widget için dört yeni preset: Conquest, Operator, Banner (Mount & Blade ve Kingdom Come) ve Glitch.',
      hudToggles:
        'IRL HUD Overlay ve Hava Durumu: mini harita, para, saat ve hava durumu artık sohbetten !h map, !h cash, !h time ve !h weather ile gizlenip yeniden gösterilebiliyor. Hava Durumu sohbeti sadece kanalını eklersen okur.',
      irlHudShortCommand:
        'IRL HUD Overlay: tüm sohbet komutları artık kısa haliyle de çalışıyor, !hud yerine !h, örneğin !h cash +500.',
      nowPlayingLaunch:
        'Yeni overlay: Şimdi Çalıyor. Dinlediğin şarkıyı kapak görseli, adı ve sanatçısıyla gösterir; şarkıyı ListenBrainz ya da Last.fm üzerinden okuduğu için Spotify ve çoğu müzik çalar çalışır. Yeni şarkılar kendiliğinden kayarak gelir, müzik durunca da kayarak çekilir.',
      emoteComboLaunch:
        "Yeni overlay: Emote Kombosu. İzleyiciler aynı emote'u art arda attığında emote yayında büyükçe belirir, yanında her yeni izleyicide zıplayan bir kombo sayısıyla. Twitch ve Kick sohbetleri birlikte sayılır, 7TV, BTTV ve FFZ emote'ları da. Altında yayının en iyi kombosu görünür, modlar da onu !combo reset ile sıfırlar.",
      featuredLaunch:
        "Yeni overlay: Öne Çıkan Mesaj, sohbeti yayına taşımak için. Modlar Twitch ya da Kick sohbetine !feature ve bir isim yazınca o izleyicinin son mesajı isim rengi, rozetleri ve emote'larıyla ekranda görünür; izleyiciler de !q ile soru sorar, modlar !q next ile soru-cevabı yürütür.",
      bitsGoalLaunch:
        "Yeni overlay: Bits & Kicks Hedefi, Twitch Bits'leri ve Kick Kicks'leriyle miktarları kadar, bire bir dolan bir hedef barı. Hedefe ulaştıran izleyicinin adı kupada yazar, sayı OBS'te kaydedilir ve modlar sayıyı Abone Hedefi'nin !goal komutundan ayrı olarak !bitsgoal ile sohbetten düzeltir.",
      tasksLaunch:
        'Yeni overlay: Görev Listesi, co-working ve ders çalışma yayınları için. İzleyiciler görevlerini Twitch ya da Kick sohbetinden !task ile ekler, !done ile tamamlar; senin görevlerin de aynı listede yer alır. Liste yayında görünür, uzayınca kayar, modlar da sohbetten temizler.',
      lowerThirdLaunch:
        "Yeni overlay: Alt Bant, seçtiğin preset'in görünümüyle adını ya da programının adını ve altında sırayla değişen satırları gösteren animasyonlu bir bant. Sürekli ekranda kalabilir ya da belirlediğin sürelerle gelip gidebilir; modlar da sohbetten !lt ile kendi satırlarını ekrana çıkarır.",
      leaderboardLaunch:
        "Yeni overlay: Destekçi Sıralaması, Twitch ve Kick'te en çok abonelik hediye edenleri ya da en çok Bits ve Kicks gönderenleri sıralayan bir tablo, ya da son abonelik, hediye abonelik, cheer ve raid için etiketler. Toplamlar OBS'te kaydedilir, modlar !top reset ile sıfırlar.",
      queueLaunch:
        'Yeni araç: İzleyici Sırası, izleyicilerinle oyun oynamak için. İzleyiciler Twitch ya da Kick sohbetine !join yazarak, oyun içi adları gibi bir notla sıraya girer; sen ya da modların !next ile sıradakileri çağırırsınız. Sıra yayında görünür, modlar da sohbetten sırayı açar, kapatır ve temizler.',
      creditsLaunch:
        "Yeni overlay: Kapanış Jeneriği, bitiş sahnen için film tarzı bir jenerik. Tarayıcı kaynağı açık kaldıkça Twitch ve Kick'te abone olan, abonelik hediye eden, Bits ya da Kicks gönderen, raid atan, moderatörlük yapan ya da sohbet eden herkesi toplar ve sahneye geçtiğinde jeneriği başlatır. Modlar da !credits ile başlatabilir.",
      eventListLaunch:
        "Yeni overlay: Etkinlik Listesi, Twitch ve Kick'ten gelen son abonelikler, yenilemeler, hediye abonelikler, Bits, Kicks ve raid'ler tek bir listede, her satır kendi platformunun rengiyle işaretli. Hangi etkinliklerin ve kaç tanesinin görüneceğini, sayılacak en küçük cheer ve raid'leri ve satırların kaybolup kaybolmayacağını sen seç.",
      counterLaunch:
        "Yeni overlay: Sayaç, Twitch ve Kick için galibiyetleri, mağlubiyetleri ya da başka her sayıyı tutar. Aynı anda dört taneye kadar, yan yana ya da alt alta, seçtiğin preset'in görünümüyle. Sen ve modların !wins +1 gibi komutlarla sohbetten değiştirirsiniz, her sayı OBS'te kaydedilir.",
      irlHudIndoor:
        'IRL HUD Overlay: modlar !hud indoor ile mini haritayı iç mekâna alır. Şehir ve Park haritalarında ok en yakın binaya girer ve harita ona yakınlaşıp gerisini karartırken duvarlarının içinde dolaşır; !hud outdoor onu yeniden sokağa çıkarır. Gerçek Yer haritaları dışarıda kalır.',
      weatherLaunch:
        "Yeni overlay: Hava Durumu, seçtiğin her yerin canlı hava durumu. Bir kart ya da tek satırlık bir şerit; simgeyi, sıcaklığı ve havayı yazıyla gösterir, altında rüzgâr, nem ve önümüzdeki saatlerin ya da günlerin tahmini olur, °C ya da °F olarak. Veri MET Norway'den ücretsiz gelir; hesap ya da API anahtarı gerekmez.",
      settingsTabs:
        "IRL HUD Overlay, Yayın Geri Sayımı, Subathon Timer, Yayın Uyarıları, Sohbet Anketi, Sohbet Kutusu ve Çark ayarlarını kanal kutularının altında sekmelere ayırıyor. Her sekme tek ekrana sığıyor, telefonda da önizleme ve widget URL'si çok daha yukarıda.",
      presetPickerFolded:
        "Kurulum sayfalarında preset'ler seçili olanın adını gösteren bir çubuğun altına katlanıyor, tek tıkla açılıp kapanıyor. Widget klasik görünümdeyken kapalı geliyor.",
      irlHudMarket:
        "IRL HUD Overlay'e market geldi: fiyatlı ürünler ekle, !hud buy su fiyatı paradan düşsün. Modlar mini haritadaki oku da !hud stay, !hud walk ve !hud run ile durdurup yürütür.",
      irlHudPlaces:
        'IRL HUD Overlay mini harita için birden çok yer kaydeder, modlar da sohbetten !hud map ile aralarında geçiş yapar. Gerçek yerler daha yakından görünür, yürüyüş de etraflarındaki yollarda kalır.',
      irlHudLaunch:
        "Yeni: IRL HUD Overlay, IRL yayınlar için oyun tarzı bir HUD. Abonelikler, hediye abonelikler, Bits, Kicks ve raid'ler belirlediğin parayı senin saat dilimindeki saatin altındaki sayaca ekler; yanında bir okun hayali bir şehirde, parkta ya da seçtiğin yerin gerçek sokaklarında yürüdüğü bir mini harita durur. Modlar parayı !hud cash ile değiştirir.",
      spinWheelTwoColors:
        "Çark dilimlerini sadece iki renkle, dilim dilim sırayla boyayabiliyor: klasik görünümde turuncu ve mor, seçili preset'te onun vurgu ve panel rengi; preset'le varsayılan olarak açık.",
      spinWheelPresets:
        "Çark'a preset geldi: çarkın kenarı, dilimleri ve yazıları, kazanan kartı ve bekleme notu preset'in renklerini, yazı tiplerini ve çerçevesini alır.",
      morePresets:
        "Preset alan her widget için dört yeni oyun preset'i: Village (Clash of Clans), Storm (Fortnite), Boost (Rocket League) ve Airdrop (PUBG).",
      socialsEdgeAlign:
        'Sosyal Medya artık ortada havada durmak yerine tarayıcı kaynağının sol ya da sağ kenarına yapışabilir; o taraftaki köşeler düz olur.',
      socialsPresets:
        "Sosyal Medya'ya preset geldi: kutu, preset'in çerçevesini, yazı tiplerini ve renklerini alır.",
      chatLeftAnimations:
        'Sohbet Kutusu’na giriş animasyonlarının soldan gelen sürümleri eklendi: Soldan kayarak gir + solma, Soldan yumuşakça kayarak gir, Soldan belirerek büyü / ölçeklen ve Soldan zıplayarak gir.',
      chatPlainLayout:
        'Sohbet Kutusu’na Sade mesaj düzeni geldi: rozetler, kullanıcı adı ve mesaj boşlukla ayrılır, addan sonra iki nokta yok.',
      countdownSounds:
        'Yayın Geri Sayımı artık son saniyelerde tikleyip sıfırda bir melodi çalabiliyor — Melodi, Zil ya da Dijital seç. Varsayılan olarak kapalı, mevcut overlay’ler sessiz kalır.',
      pollLongerDefaults:
        'Yeni Sohbet Anketleri 3 dakika oylama ve 45 saniye sonuç gösterimiyle başlıyor. OBS\'teki mevcut anketler kendi sürelerini koruyor.',
      pollLetterLabels:
        'Sohbet Anketi seçenekleri 1 2 3 yerine A B C ile gösterebiliyor; izleyiciler harfi yazarak oy veriyor.',
      presetScrollFix: 'Kurulum sayfasında preset seçmek artık sayfayı kaydırmıyor.',
      chatSharedBackground:
        'Sohbet Kutusu’na Sohbet Arka Planı geldi: her mesaja kutu koymak istemeyenler için tüm mesajların arkasında tek bir zemin.',
      spinWheelWeights:
        'Çark seçeneklerine ağırlık geldi: satıra `2x`, `3x` … ile başla, o seçenek o kadar fazla dilimle o kadar sık kazanır.',
      spinWheelChat:
        'Çark’a Twitch ve Kick kanalları geldi: izleyiciler `!spin` ile çeviriyor; herkes, sadece aboneler ya da sadece modlar seçeneği ve ekranda sayılan genel beklemeyle yeni OBS overlay’inde.',
      spinWheelAdvancedLink:
        'Çark artık Twitch ve Kick kanal puanlı gelişmiş Senchabot panel çarkına bağlıyor.',
      spinWheelLaunch:
        'Yeni Çark aracı: her satıra bir seçenek yazıp çarkı sayfada canlı çevir; ses, konfeti ve kazanan geçmişiyle.',
      countdownZoom:
        "Yayın Geri Sayımı'na Yakınlaştırma seçenekleri eklendi: %125, %150 ya da %200 ile büyük, %75 ile küçük göster.",
      countdownPomodoroScene:
        "Yayın Geri Sayımı'na dördüncü bir amaç eklendi: Pomodoro; kendi yazıları, domates ikonu ve 25 dakikalık sohbet varsayılanıyla.",
      countdownCommandAlias:
        'Yayın Geri Sayımı modları artık `!countdown` yerine kısa `!cd` komutunu kullanabilir.',
      countdownTemplates:
        'Yayın Geri Sayımı kurulumuna tek tıkla süre dolduran şablonlar eklendi: Pomodoro, kısa mola ve uzun mola.',
      subathonEmoteIcons:
        'Subathon Timer artık kalp yerine kendi ikonunu gösterebiliyor — bir emoji ya da kanal emotelarından biri — ve her süre eklenişinde bara doğru uçuyor.',
      countdownRestartOnShow:
        'Yayın Geri Sayımı artık OBS’te sahnesine her döndüğünde baştan başlıyor.',
      countdownCancel:
        'Yayın Geri Sayımı modları artık `!countdown cancel` ile geri sayımı durdurup gizleyebilir. Başka herhangi bir komut geri getirir.',
      goalEmoteIcons:
        'Abone Hedefi artık kendi ikonunu gösterebiliyor: yıldız yerine bir emoji ya da kanal emotelarından biri.',
      countdownEmoteIcons:
        'Yayın Geri Sayımı artık kanal emotelarını ikon olarak kullanabiliyor: kurulum sayfasındaki görsel seçiciden her sahne için kanallarının abone emoteları ile kendi 7TV, BTTV ve FFZ setlerinden birini seç.',
      goalCelebrationName:
        'Abone Hedefi artık hedefi kimin doldurduğunu kupada gösteriyor: hedefi tek bir abonelik ya da hediye tamamlarsa bitirenin adı beliriyor.',
      goalEndHide:
        'Abone Hedefi artık hedefe ulaşınca kendini gizleyebiliyor: Tamamlanınca kısmından Gizlensin seçeneğini işaretle ve kaç dakika kaç saniye sonra gizleneceğini ayarla.',
      moreLanguages:
        'Site artık İspanyolca, Fransızca, Almanca, Japonca ve Portekizce de var. Sohbet Anketi, Yayın Uyarıları ve Subathon Timer oranları da yazılarını bu dillerde gösterebiliyor.',
      countdownSceneIcons:
        'Yayın Geri Sayımı artık her sahne (başlangıç, mola, bitiş) için ayrı bir özel ikon destekliyor; sıfırdaki mesaj da varsayılan olarak 10 saniye sonra gizleniyor — hep kalsın istersen 0 yapman yeterli.',
      countdownDoneHoldIcon:
        'Yayın Geri Sayımı artık sıfırdaki mesajı ayarladığın süre sonunda gizleyebilir ve sahne ikonu yerine kendi ikonunu (bir emoji ya da birkaç karakter) gösterebilir.',
      countdownTextCommand:
        'Yayın Geri Sayımı modları artık başlık ve notu sohbetten değiştirebilir: `!countdown break 5m Mola | Birazdan dönüyorum`, ayrıca `!countdown title` ve `!countdown note`. Sahne komutu kurulum sayfasında da listeleniyor.',
      countdownSceneCommand:
        '`!countdown {sahne} {süre}` sohbet komutu eklendi. Modlar artık tek bir komutla geçerli sahneyi (starting, break veya ending) değiştirebilir ve süresini ayarlayabilir.',
      socialsLaunch:
        'Yeni widget: Sosyal Medya. Sosyal medya hesaplarını şık bir kaydırma animasyonuyla yayında sırayla göster.',
      thinBarReadable:
        "Subathon Timer ve Abone Hedefi'ndeki İnce Bar'ın yazıları büyüdü ve her dolgu renginde okunsun diye kontur aldı; parlaması küçüldü ve süre listesiyle arasında boşluk var.",
      thinBars:
        "Subathon Timer ve Abone Hedefi'ne İnce Bar stili geldi: başlık ile süre ya da sayı doğrudan daha ince bir ilerleme barının içinde duruyor.",
      subathonAdjustedDefaults:
        "Subathon Timer'da Oranları kalan süreye göre ayarla seçeneği artık 5 saatten ve hazır düşük oranlarla başlıyor: Twitch'te abonelik 5 dk, hediye abonelik 10 dk, 500 Bits 20 dk; Kick'te her biri 10 dk.",
      subathonDynamicRates:
        "Subathon Timer'da artık oranlar ayarlanabiliyor: saatte zaten çok süre varken bir aboneliğin ne kadar süre ekleyeceğini düşürmek için bir eşik belirle.",
      scrollHint:
        'Ekrana sığmayan kurulum panellerinin altında artık küçük bir ok var, böylece aşağıda başka ayarlar olduğu belli oluyor. Oka basınca aşağı iniyorsun, sona geldiğinde ok yön değiştirip seni başa götürüyor.',
      chatTextShadow:
        "Sohbet Kutusu'na Yazı Gölgesi seçimi geldi: Kapalı, Normal (eskisi gibi) ya da Güçlü; Güçlü koyu bir kontur çizer, açık renkli oyunlarda da sohbet okunur.",
      chatFonts:
        "Sohbet Kutusu'nda artık kullanıcı adları için ayrı, mesajlar için ayrı font kutusu var ve preset seçiliyken de ikisi açık kalıyor: preset'in getirdiği iki fontu olduğu gibi bırakabilir, başlık fontunu mesajlara da verebilir ya da ikisini Inter, Roboto, Nunito, JetBrains Mono, Source Serif 4 veya sistem fontuyla karıştırabilirsin. Kalın kullanıcı adları ve kalın mesajlar da fontu tek ağırlıkla gelen preset'lerde artık çalışıyor.",
      sproutSaved:
        "Sub Sprout artık bitkiyi OBS'te saklıyor, kaynağı yenilesen de ertesi yayında da kaldığı aşamadan devam ediyor, eskisi gibi ilk aşamadan başlamıyor. Modlar !grow reset ile bitkiyi baştan başlatabiliyor.",
      countdown:
        "Yayın Geri Sayımı geldi: başlangıç, mola ve bitiş sahnelerin için bir saat. Bir süre ya da yayına geçeceğin saati yaz, preset'ini seç, modların da sohbetten !countdown ile süreyi uzatsın.",
      deviceTheme:
        'Site artık cihazının açık ya da koyu temasıyla açılıyor, cihazın teması değişince site de değişiyor. Üst menüdeki tema düğmesine bir kez bastın mı senin seçtiğin tema hatırlanıyor, cihaz artık temayı değiştirmiyor.',
      frames:
        'Yeni Yayın Çerçeveleri: kameran, sohbetin ve bütün yayın ekranın için hazır çerçeveler, her preset için ayrı çizimlerle.',
      subathonRates:
        "Subathon Timer artık bir aboneliğin, hediye aboneliğin ve 500 Bits ya da Kicks'in ne kadar süre eklediğini sayaçta gösterebiliyor, böylece izleyiciler aboneliklerinin kaç dakika eklediğini biliyor.",
      presets:
        "Preset'ler geldi: tek bir preset seçip Sohbet Kutusu, Yayın Uyarıları, Abone Hedefi, Subathon Timer, Sohbet Anketi ve Çekiliş kazanan overlay'ine aynı görünümü veriyorsun. League of Legends, World of Warcraft, Metin2, Dota 2, Valorant, CS2 ve Minecraft için oyun preset'leri de hazır.",
      poll: "Sohbet Anketi geldi: sohbetten !poll ile anket başlatıyorsun, Twitch ve Kick'teki izleyiciler de numara yazarak oy veriyor. Canlı barlar, geri sayım, izleyici başına tek oy ve sonunda kazanan var.",
      goal: "Abone Hedefi geldi: Twitch ve Kick'teki her abonelik, yenileme ve hediye abonelik hedef barına 1 ekliyor, hedefe ulaşınca bara bir kupa iniyor. Modlar sayıyı !goal ile düzeltebiliyor.",
      streamAlerts:
        "Yayın Uyarıları geldi: Twitch ve Kick'teki her abonelik, hediye abonelik, Bits, Kicks ve raid için kendi sesiyle animasyonlu bir uyarı çıkıyor. Rengi seçebilir, başlıkları değiştirebilir ve en az miktarları belirleyebilirsin.",
      subathon:
        'Subathon Timer geldi: abonelik, hediye abonelik, Bits ve Kicks geldikçe uzayan geri sayımı can barı, saat ya da halka olarak gösteriyor. Hangisinin ne kadar süre ekleyeceğini sen seçiyorsun, modlar da sayacı !subathon ile yönetiyor.',
      chatReader:
        "Sohbet Okuyucu geldi: Twitch ve Kick sohbetini bir tarayıcı sekmesinde ya da OBS'te dock olarak okuyabiliyorsun. Bağlantı koparsa geri sayımla kendiliğinden yeniden bağlanıyor, her kopmayı sohbette işaretliyor ve sayfayı yenilesen de geçmişi kaybetmiyor.",
      chatSilentDrop:
        'Sohbet Kutusu, Emote Duvarı ve OBS Bridge, internet kesintisinden sonra sohbet bağlantısı sustuğunda bunu fark ediyor ve internet geri gelir gelmez kendiliğinden yeniden bağlanıyor. Önceden bu dakikalar sürebiliyor ya da sayfayı yenilemek gerekiyordu.',
      contentPages: 'Rehberler, sık sorulan sorular sayfası ve bu yenilikler listesi eklendi.',
      siteNav:
        'Her sayfada aynı üst menü ve alt bilgi var: widget menüsü, dil ve tema seçimi, rehber ve destek bağlantıları.',
      notFound: "Olmayan bir adrese gidersen her widget'a bağlantı veren bir 404 sayfası açılıyor.",
      geist:
        "Site sayfaları senchabot.com ile aynı yazı tipi olan Geist'i kullanıyor. Overlay'lerin yazı tipleri değişmedi.",
      chatNextSteps:
        "Sohbet Kutusu adresini kopyaladığında kurulum sayfası OBS'e ekleme adımlarını önerilen boyutla gösteriyor.",
      raffleMonthsInput:
        "Çekiliş'te En Az Abonelik (ay) alanı yazarken silinebiliyor, 6 yazmak isterken 16 çıkmıyor.",
      raffleKeywordRequired:
        'Çekiliş, katılım kelimesi boşken başlatılamıyor. Önceden kimsenin katılamayacağı bir çekiliş açılabiliyordu.',
      raffleMonthsSubsOnly:
        'En Az Abonelik (ay) yalnızca Sadece Aboneler açıkken uygulanıyor ve yayıncı kendi çekilişine girebiliyor.',
      sproutPreviewSimulate:
        'Sub Sprout kurulum önizlemesi kanal yazdıktan sonra da büyümeyi canlandırıyor, seçtiğin bitkiyi ve efektleri hemen görüyorsun.',
      sproutPreviewTint:
        'Sub Sprout önizleme alanı düz siyah yerine olması gereken hafif şeffaf zeminle görünüyor.',
      emoteWallUrl:
        'Emote Duvarı kurulumu, boş bırakılan Süre ve Maks. alanları için adrese yanlış değer yazmıyor ve kanalsız adres üretmiyor.',
      bridgePassword:
        "OBS Bridge, WebSocket URL'si boşken de şifreyi gönderiyor. OBS aynı bilgisayardayken şifreli bağlantı artık kuruluyor.",
      chatFilters:
        'Sohbet Kutusu botları ve ! ile başlayan komutları gizleyebiliyor, mesajları 10 saniyeden 5 dakikaya kadar ya da süresiz tutabiliyor, emote sağlayıcılarını tek tek seçebiliyorsun.',
      chatEmoteProviders:
        "Sohbet Kutusu Twitch mesajlarında 7TV, BTTV ve FFZ emote'larını, Kick mesajlarında 7TV emote'larını gösteriyor.",
      sproutKickGifts:
        "Sub Sprout Kick'teki hediye aboneliklerle büyüyor, hediye edilen her abonelik bir aşama sayılıyor.",
      bridgeUserPlatform:
        'OBS Bridge yetkili kullanıcıları platformuyla birlikte kaydediyor. Diğer platformda aynı adı alan biri artık komut kullanamıyor.',
      sevenTvActiveSet:
        "Sohbet Kutusu ve Emote Duvarı 7TV emote'larını kanalın kendi aktif setinden alıyor. Önceden benzer isimli başka bir hesabın emote'ları görünebiliyordu.",
      chatColorCrash:
        'Sohbet Kutusu, alışılmadık bir renk değeri taşıyan mesajlarda artık hata ekranına düşmüyor.',
      bridgeReconnect:
        'OBS Bridge, OBS kapalıyken ya da şifre yanlışken 5 saniyede bir tek deneme yapıyor. Bağlantı denemeleri artık katlanarak artmıyor.',
      raffleFakeEntries:
        'Çekiliş, abonelik mesajlarına gizlenmiş sahte satırları katılım saymıyor. Bu yolla Sadece Aboneler kuralı aşılamıyor.',
      chatIrcParsing:
        "Sohbete yazılan bir metin artık Sohbet Kutusu'nu temizleyemiyor. Bir susturma ya da ban sadece o kişinin mesajlarını kaldırıyor.",
      chatHighlights:
        'Sohbet Kutusu seni etiketleyen mesajları, yanıtları, sohbete ilk katılanları, duyuruları ve Mesajımı Vurgula mesajlarını vurguluyor. Hangilerinin açık olacağını kurulumda seçiyorsun.',
      chatPasteUrl:
        'Sohbet Kutusu kurulumuna mevcut widget adresini yapıştırınca bütün ayarlar geri yükleniyor.',
      chatSingleScreen:
        'Sohbet Kutusu kurulum sayfası tek ekrana sığan yeni bir düzene geçti. Ayarlar Kanal, Görünüm ve Mesajlar başlıklarında toplandı.',
      chatIconAlign: "Sohbet Kutusu'ndaki Twitch ve Kick simgeleri aynı boyutta ve aynı hizada.",
      chatHideIndicator:
        "Sohbet Kutusu'nda platform göstergesi tamamen gizlenebiliyor, renk şeridi tek başına yeterliyse.",
      chatSmoothSpeed:
        "Sohbet Kutusu'na Sağdan yumuşakça kayarak gir animasyonu, kurulum önizlemesine de sohbet hızı ayarı eklendi.",
      chatAdaptiveAnimations:
        'Sohbet Kutusu animasyonları sohbet hızlandıkça kısalıyor. Varsayılan Sağdan kayarak gir eskisi gibi görünüyor.',
      chatTypewriter:
        "Sohbet Kutusu'na Daktilo animasyonu geldi. Yeni mesaj gelince eski mesajlar zıplamak yerine kayarak yer açıyor.",
      chatPlatformStripe:
        "Sohbet Kutusu'nda platform simgeleri büyüdü ve her mesajın soluna platform renginde bir şerit eklenebiliyor.",
      emoteWallModes:
        "Emote Duvarı'na kenarlardan seken Sekme modu, sadece hype modu ve emote spam engeli eklendi.",
      emoteWallGlide:
        "Emote Duvarı'na emote'ları ekranın üstünden aşağı süzülen Süzülme modu eklendi.",
      emoteWallSpin:
        "Emote Duvarı'na emote'ları belirip kendi etrafında bir iki tur döndükten sonra solduran Dönme modu eklendi, Süzülme emote'ları düşerken artık iki yana sallanıyor.",
      emoteWallBurst:
        "Emote Duvarı'na emote'ların süresi dolmadan patlayıp parçalara ve kıvılcımlara ayrıldığı Patlama modu eklendi.",
      emoteWallRandom:
        "Emote Duvarı'na altı animasyonu karıştıran Rastgele modu eklendi.",
      emoteWallSubEmotes:
        "Emote Duvarı'na sadece kanallarının abone emote'larını gösteren Sadece Abone Emote'ları Göster seçeneği eklendi.",
      emoteWallBttvFfz:
        "Emote Duvarı Twitch kanalındaki BTTV ve FFZ emote'larını gösterebiliyor. Kurulumda Emote'lar başlığından işaretle; işaretlemedikçe kapalı kalırlar.",
      sproutPotLabel: 'Sub Sprout saksının üstünde 3/10 gibi bir aşama etiketi gösterebiliyor.',
      sproutVarietyCards:
        'Sub Sprout bitki çeşidi artık her çeşidi tam büyümüş haliyle gösteren bir kart seçici.',
      emoteWallLaunch:
        "Emote Duvarı geldi: sadece emote'tan oluşan Twitch ve Kick mesajları Sakin ya da Kaos modunda ekranda uçuşuyor.",
      sproutBothPlatforms:
        'Sub Sprout tek adreste Twitch ve Kick kanalını birlikte dinliyor. Eski channel ve platform adresleri çalışmaya devam ediyor.',
      chatPreviewMock:
        'Sohbet Kutusu önizlemesi kanal yazdıktan sonra da örnek sohbet oynatıyor, ayarlarını kimse yazmadan görebiliyorsun.',
      siteLanguages:
        'Site Türkçe ve İngilizce kullanılabiliyor, açık ve koyu tema arasında geçiş yapılabiliyor.',
      bridgeSceneCommand:
        "OBS Bridge'e !scene komutu geldi, adı eşleşen herhangi bir sahneye geçiliyor. Her komutun adı da değiştirilebiliyor.",
      raffleBots: 'Çekiliş bilinen botların katılımlarını otomatik olarak yok sayıyor.',
      chatReadableColors:
        'Sohbet Kutusu koyu zeminde okunması zor kullanıcı adı renklerini açıyor, mesaj gölgeleri de daha hafif.',
      chatBoldBadges:
        "Sohbet Kutusu'na Kalın Mesajlar ve rozetleri gizleme seçeneği eklendi. Rozetler yazı boyutuyla birlikte büyüyor.",
      sproutWatering: "Sub Sprout'a yağmur ve parıltı sulama efektleri eklendi.",
      chatItemBackground:
        "Sohbet Kutusu'na her mesaj için ayrı arka plan kutusu ve kalın kullanıcı adı seçenekleri eklendi. Bağlantı koparsa sohbete kendiliğinden yeniden bağlanıyor.",
      bridgeLaunch:
        'OBS Bridge geldi: yetkili kullanıcılar sohbet komutlarıyla BRB ve Ana sahneye geçebiliyor, yayını ve kaydı başlatıp durdurabiliyor.',
      chatFade: "Sohbet Kutusu'na Solarak belir animasyonu eklendi.",
      sproutVarieties:
        "Sub Sprout'a gül, ayçiçeği, kaktüs, lale ve lotus gibi yeni bitki çeşitleri eklendi.",
      chatFontsLayouts:
        "Sohbet Kutusu'na yazı tipi, mesaj düzeni ve animasyon seçimi geldi. Silinen mesajlar ve banlanan kullanıcıların mesajları overlay'den de kalkıyor.",
      raffleHardening:
        'Çekiliş kazananı güvenli bir rastgele seçimle çekiyor, çekiliş başlayınca kuralları kilitliyor ve En Kısa Süre dolmadan kazanan çekilmesine izin vermiyor.',
      siteTutorial:
        'Kurulum sayfalarına video anlatım bağlantısı eklendi. Çekiliş sayfasında overlay adresi tek tıkla kopyalanıyor.',
      chatPlatformPick:
        "Sohbet Kutusu'nda sohbetin Twitch'ten, Kick'ten ya da ikisinden birden alınacağı seçilebiliyor.",
      chatSevenTv: "Sohbet Kutusu 7TV emote'larını gösteriyor.",
      chatTimestamp:
        "Sohbet Kutusu'nda platform adı ya da simgesi seçilebiliyor ve mesaj saati gösterilebiliyor.",
      siteSetupPages: "Yeni ana sayfa geldi ve her widget'ın artık kendi kurulum sayfası var.",
      raffleLaunch:
        'Çekiliş geldi: izleyiciler sohbete bir anahtar kelime yazarak katılıyor, kullanıcı başına kazanç sınırı konabiliyor ve kazanan yayında konfetiyle gösteriliyor.',
      chatBgOpacity: "Sohbet Kutusu'nun koyu arka planının saydamlığı ayarlanabiliyor.",
      chatEmotesBadges:
        "Sohbet Kutusu Twitch emote'larını ve Twitch ile Kick rozetlerini gösteriyor.",
      chatOrientation:
        'Sohbet Kutusu yatay da kullanılabiliyor, ekranın altına şerit olarak koymak için.',
      sitePreview: "Kurulum sayfası ayarların yanında widget'ın canlı önizlemesini gösteriyor.",
      sproutKick: 'Sub Sprout Kick aboneliklerini de sayıyor.',
      launch:
        'Senchabot Extensions yayında: Twitch ve Kick sohbetini birleştiren bir sohbet kutusu ve Twitch abonelikleriyle büyüyen Sub Sprout ile.',
    },
  },
  socials: {
    breadcrumb: 'Sosyal Medya Kurulumu',
    title: 'Sosyal Medya Kurulumu',
    intro: 'Sosyal medya hesaplarını yayında göster. Widget, doldurduğun platformları kayan bir animasyonla sırayla, tek tek gösterir.',
    sectionPlatforms: 'Platformlar',
    platformsTip: 'Göstermek istediğin her platform için kullanıcı adını yaz. Diğerlerini boş bırak.',
    sectionAppearance: 'Görünüm',
    rotationInterval: 'Geçiş Aralığı',
    intervalSeconds: '{seconds} saniye',
    textColor: 'Yazı Rengi',
        animation: 'Animasyon',
    animSlideUp: 'Yukarı Kaydır',
    animSlideLeft: 'Sola Kaydır',
    animScale: 'Büyüt',
    animFade: 'Soldur',
    pillColor: 'Kutu Arka Plan Rengi',
    align: 'Konum',
    alignTip:
      'Orta, kutuyu ortada havada gösterir. Sol ve Sağ, kutuyu tarayıcı kaynağının o kenarına yapıştırır ve o taraftaki köşeleri düz yapar; kaynağı sahnenin kenarına koyduğunda kullan.',
    aligns: {
      center: 'Orta',
      left: 'Sol',
      right: 'Sağ',
    },
    previewTitle: 'Sosyal Medya Önizleme',
    previewIframeTitle: 'Sosyal Medya Önizleme',
    previewHint: "Sosyal medya widget'ının canlı önizlemesi.",
    widgetUrlTip: "Daha önce bir widget oluşturduysan URL'sini buraya yapıştır. Ayarların geri yüklenir, istediğini değiştirebilirsin.",
    widgetUrlPlaceholder: "Düzenlemek için widget URL'sini yapıştır",
    widgetUrlInvalid: "Bu bir Sosyal Medya widget URL'si değil.",
    browserSourceHintSize: ' (önerilen boyut: 600×120).',
    guideTitle: 'Yayın Yazılımı Kurulumu (OBS, Streamlabs, XSplit vb.)',
    guideStep1: 'Yayın yazılımında (OBS Studio, Streamlabs Desktop, XSplit, vMix, Lightstream, PRISM Live Studio vb.) bir Tarayıcı Kaynağı ekle.',
    guideStep2: "Kopyaladığın Sosyal Medya URL'sini yapıştır.",
    guideStep3: 'Genişliği 600 ve yüksekliği 120 olarak ayarla.',
    faq1Q: 'Kullanıcı adımı değiştirirsem widget güncellenir mi?',
    faq1A: "URL'ni güncellemen gerekir. Bu sayfaya geri dön, ayarlarını yüklemek için mevcut URL'ni yapıştır, yeni kullanıcı adlarını yaz ve yeni URL'yi yayın programına kopyala.",
  },
};
