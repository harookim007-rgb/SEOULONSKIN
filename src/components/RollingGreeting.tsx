import { useEffect, useState } from "react";

// The top bar: one short line at a time — a welcome or a fun fact about Seoul and Korea —
// with its flag. Languages always come in the owner's fixed order (LANGS) and start over
// after the last one; the line itself is picked at random. Flags are drawn as small SVGs so
// they look the same on every device (emoji flags show as letters on Windows).

type Lang = "en" | "fr" | "de" | "es" | "ja" | "tr" | "pt" | "sv" | "da" | "nl" | "id" | "ru" | "no" | "fi" | "vi" | "pl";
const LANGS: Lang[] = ["en", "fr", "de", "es", "ja", "tr", "pt", "sv", "da", "nl", "id", "ru", "no", "fi", "vi", "pl"];

const Flag = ({ lang }: { lang: Lang }) => {
  const box = "h-3 w-[18px] md:h-[13px] md:w-5 shrink-0 rounded-[2px] ring-1 ring-black/10 overflow-hidden";
  switch (lang) {
    case "en": // United States (simplified stars)
      return (
        <svg viewBox="0 0 30 20" className={box} aria-hidden="true">
          <rect width="30" height="20" fill="#B22234" />
          {[1, 3, 5, 7, 9, 11].map(i => <rect key={i} y={(20 / 13) * i} width="30" height={20 / 13} fill="#fff" />)}
          <rect width="12" height={(20 / 13) * 7} fill="#3C3B6E" />
          {[0, 1, 2].flatMap(r => [0, 1, 2, 3].map(c => <circle key={`${r}-${c}`} cx={1.8 + c * 2.8} cy={2 + r * 3.3} r="0.6" fill="#fff" />))}
        </svg>
      );
    case "es":
      return (
        <svg viewBox="0 0 30 20" className={box} aria-hidden="true">
          <rect width="30" height="20" fill="#AA151B" />
          <rect y="5" width="30" height="10" fill="#F1BF00" />
        </svg>
      );
    case "fr":
      return (
        <svg viewBox="0 0 30 20" className={box} aria-hidden="true">
          <rect width="10" height="20" fill="#002395" />
          <rect x="10" width="10" height="20" fill="#fff" />
          <rect x="20" width="10" height="20" fill="#ED2939" />
        </svg>
      );
    case "de":
      return (
        <svg viewBox="0 0 30 20" className={box} aria-hidden="true">
          <rect width="30" height="7" fill="#000" />
          <rect y="6.66" width="30" height="6.67" fill="#DD0000" />
          <rect y="13.33" width="30" height="6.67" fill="#FFCE00" />
        </svg>
      );
    case "pt": // Brazil
      return (
        <svg viewBox="0 0 30 20" className={box} aria-hidden="true">
          <rect width="30" height="20" fill="#009C3B" />
          <polygon points="3,10 15,2 27,10 15,18" fill="#FFDF00" />
          <circle cx="15" cy="10" r="4.4" fill="#002776" />
        </svg>
      );
    case "ja":
      return (
        <svg viewBox="0 0 30 20" className={box} aria-hidden="true">
          <rect width="30" height="20" fill="#fff" />
          <circle cx="15" cy="10" r="6" fill="#BC002D" />
        </svg>
      );
    case "tr":
      return (
        <svg viewBox="0 0 30 20" className={box} aria-hidden="true">
          <rect width="30" height="20" fill="#E30A17" />
          <circle cx="11" cy="10" r="5" fill="#fff" />
          <circle cx="12.3" cy="10" r="4" fill="#E30A17" />
          <polygon points="19,10 16.6,10.8 18.1,8.7 18.1,11.3 16.6,9.2" fill="#fff" />
        </svg>
      );
    case "sv":
      return (
        <svg viewBox="0 0 30 20" className={box} aria-hidden="true">
          <rect width="30" height="20" fill="#006AA7" />
          <rect x="8" width="5" height="20" fill="#FECC00" />
          <rect y="7.5" width="30" height="5" fill="#FECC00" />
        </svg>
      );
    case "da":
      return (
        <svg viewBox="0 0 30 20" className={box} aria-hidden="true">
          <rect width="30" height="20" fill="#C8102E" />
          <rect x="8" width="5" height="20" fill="#fff" />
          <rect y="7.5" width="30" height="5" fill="#fff" />
        </svg>
      );
    case "nl":
      return (
        <svg viewBox="0 0 30 20" className={box} aria-hidden="true">
          <rect width="30" height="7" fill="#AE1C28" />
          <rect y="6.66" width="30" height="6.67" fill="#fff" />
          <rect y="13.33" width="30" height="6.67" fill="#21468B" />
        </svg>
      );
    case "ru":
      return (
        <svg viewBox="0 0 30 20" className={box} aria-hidden="true">
          <rect width="30" height="7" fill="#fff" />
          <rect y="6.66" width="30" height="6.67" fill="#0039A6" />
          <rect y="13.33" width="30" height="6.67" fill="#D52B1E" />
        </svg>
      );
    case "no":
      return (
        <svg viewBox="0 0 30 20" className={box} aria-hidden="true">
          <rect width="30" height="20" fill="#BA0C2F" />
          <rect x="8" width="5" height="20" fill="#fff" />
          <rect y="7.5" width="30" height="5" fill="#fff" />
          <rect x="9.25" width="2.5" height="20" fill="#00205B" />
          <rect y="8.75" width="30" height="2.5" fill="#00205B" />
        </svg>
      );
    case "fi":
      return (
        <svg viewBox="0 0 30 20" className={box} aria-hidden="true">
          <rect width="30" height="20" fill="#fff" />
          <rect x="8" width="5" height="20" fill="#002F6C" />
          <rect y="7.5" width="30" height="5" fill="#002F6C" />
        </svg>
      );
    case "pl":
      return (
        <svg viewBox="0 0 30 20" className={box} aria-hidden="true">
          <rect width="30" height="10" fill="#fff" />
          <rect y="10" width="30" height="10" fill="#DC143C" />
        </svg>
      );
    case "vi": // Vietnam
      return (
        <svg viewBox="0 0 30 20" className={box} aria-hidden="true">
          <rect width="30" height="20" fill="#DA251D" />
          <polygon points="15,4 16.4,8.3 20.9,8.3 17.3,11 18.7,15.3 15,12.6 11.3,15.3 12.7,11 9.1,8.3 13.6,8.3" fill="#FFFF00" />
        </svg>
      );
    case "id": // Indonesia
      return (
        <svg viewBox="0 0 30 20" className={box} aria-hidden="true">
          <rect width="30" height="10" fill="#CE1126" />
          <rect y="10" width="30" height="10" fill="#fff" />
        </svg>
      );
  }
};

// Line 0 is the welcome; it is always the first line a visitor sees.
const LINES: Record<Lang, string>[] = [
  {
    en: "This is SEOUL ON SKIN. Enjoy Korean cosmetics at great prices.",
    es: "Somos SEOUL ON SKIN. Disfruta de la cosmética coreana a buen precio.",
    fr: "Ici SEOUL ON SKIN. Profitez des cosmétiques coréens à petits prix.",
    de: "Hier ist SEOUL ON SKIN. Koreanische Kosmetik zu günstigen Preisen.",
    pt: "Somos a SEOUL ON SKIN. Aproveite cosméticos coreanos a preços acessíveis.",
    vi: "Đây là SEOUL ON SKIN – mỹ phẩm Hàn Quốc với giá phải chăng.",
    id: "Ini SEOUL ON SKIN. Nikmati kosmetik Korea dengan harga terjangkau.",
    ja: "SEOUL ON SKINです。韓国コスメをお手頃価格でどうぞ。",
    tr: "Biz SEOUL ON SKIN. Kore kozmetiğini uygun fiyatlarla keşfedin.",
    sv: "Det här är SEOUL ON SKIN. Koreansk kosmetik till bra priser.",
    da: "Det her er SEOUL ON SKIN. Få koreansk kosmetik til gode priser.",
    nl: "Dit is SEOUL ON SKIN. Koreaanse cosmetica voor een goede prijs.",
    ru: "Это SEOUL ON SKIN. Корейская косметика по доступным ценам.",
    no: "Dette er SEOUL ON SKIN. Koreansk kosmetikk til gode priser.",
    fi: "Tämä on SEOUL ON SKIN. Korealaista kosmetiikkaa edullisesti.",
    pl: "To jest SEOUL ON SKIN. Koreańskie kosmetyki w przystępnych cenach.",
  },
  // Seoul
  {
    en: "Did you know that Seoul is surrounded by mountains?",
    es: "¿Sabías que Seúl está rodeada de montañas?",
    fr: "Saviez-vous que Séoul est entourée de montagnes ?",
    de: "Wusstest du, dass Seoul von Bergen umgeben ist?",
    pt: "Você sabia que Seul é cercada por montanhas?",
    vi: "Bạn có biết Seoul được bao quanh bởi núi non?",
    id: "Tahukah kamu bahwa Seoul dikelilingi pegunungan?",
    ja: "ソウルが山に囲まれているって知っていましたか？",
    tr: "Seul'ün dağlarla çevrili olduğunu biliyor muydunuz?",
    sv: "Visste du att Seoul är omgivet av berg?",
    da: "Vidste du, at Seoul er omgivet af bjerge?",
    nl: "Wist je dat Seoul omringd is door bergen?",
    ru: "А вы знали, что Сеул окружён горами?",
    no: "Visste du at Seoul er omgitt av fjell?",
    fi: "Tiesitkö, että Soulia ympäröivät vuoret?",
    pl: "Czy wiesz, że Seul otaczają góry?",
  },
  {
    en: "You can go hiking without even leaving Seoul.",
    es: "Puedes hacer senderismo sin salir de Seúl.",
    fr: "On peut faire de la randonnée sans quitter Séoul.",
    de: "Man kann wandern gehen, ohne Seoul zu verlassen.",
    pt: "Dá para fazer trilha sem nem sair de Seul.",
    vi: "Bạn có thể leo núi mà không cần rời khỏi Seoul.",
    id: "Kamu bisa mendaki gunung tanpa keluar dari Seoul.",
    ja: "ソウルの中でも気軽にハイキングが楽しめます。",
    tr: "Seul'den çıkmadan doğa yürüyüşü yapabilirsiniz.",
    sv: "Du kan vandra i bergen utan att lämna Seoul.",
    da: "Du kan tage på vandretur uden at forlade Seoul.",
    nl: "Je kunt wandelen in de bergen zonder Seoul te verlaten.",
    ru: "В походы можно ходить, даже не выезжая из Сеула.",
    no: "Du kan gå fjelltur uten å forlate Seoul.",
    fi: "Vaeltamaan pääsee lähtemättä Soulista.",
    pl: "Na górskie wędrówki można iść bez wyjeżdżania z Seulu.",
  },
  {
    en: "Seoul has a really convenient public transportation system.",
    es: "Seúl tiene un transporte público muy cómodo.",
    fr: "Séoul a un réseau de transports en commun très pratique.",
    de: "Seoul hat ein sehr praktisches öffentliches Verkehrsnetz.",
    pt: "Seul tem um transporte público muito prático.",
    vi: "Seoul có hệ thống giao thông công cộng rất tiện lợi.",
    id: "Seoul punya transportasi umum yang sangat praktis.",
    ja: "ソウルの公共交通機関はとても便利です。",
    tr: "Seul'ün toplu taşıma sistemi son derece kullanışlı.",
    sv: "Seoul har en väldigt smidig kollektivtrafik.",
    da: "Seoul har en virkelig praktisk offentlig transport.",
    nl: "Seoul heeft een heel handig openbaar vervoer.",
    ru: "В Сеуле очень удобный общественный транспорт.",
    no: "Seoul har svært praktisk kollektivtransport.",
    fi: "Soulin julkinen liikenne on todella kätevää.",
    pl: "Seul ma bardzo wygodną komunikację miejską.",
  },
  {
    en: "In Seoul, there are convenience stores almost everywhere.",
    es: "En Seúl hay tiendas de conveniencia casi en cada esquina.",
    fr: "À Séoul, il y a des supérettes presque à chaque coin de rue.",
    de: "In Seoul gibt es fast überall einen Convenience Store.",
    pt: "Em Seul há lojas de conveniência em quase todo lugar.",
    vi: "Ở Seoul, cửa hàng tiện lợi có ở gần như khắp mọi nơi.",
    id: "Di Seoul, minimarket ada hampir di mana-mana.",
    ja: "ソウルにはほぼどこにでもコンビニがあります。",
    tr: "Seul'de neredeyse her köşede bir market var.",
    sv: "I Seoul finns det närbutiker nästan överallt.",
    da: "I Seoul er der nærbutikker næsten overalt.",
    nl: "In Seoul vind je bijna overal een buurtsuper.",
    ru: "В Сеуле магазины у дома есть почти на каждом шагу.",
    no: "I Seoul finnes det nærbutikker nesten overalt.",
    fi: "Soulissa on lähikauppoja lähes joka kulmassa.",
    pl: "W Seulu sklepy całodobowe są niemal na każdym rogu.",
  },
  {
    en: "You can even get food delivered to a park along the Han River.",
    es: "Incluso puedes pedir comida a domicilio en los parques del río Han.",
    fr: "On peut même se faire livrer à manger dans les parcs au bord du fleuve Han.",
    de: "Man kann sich sogar Essen in die Parks am Han-Fluss liefern lassen.",
    pt: "Dá até para pedir delivery nos parques à beira do rio Han.",
    vi: "Bạn thậm chí có thể gọi đồ ăn giao đến công viên ven sông Hàn.",
    id: "Kamu bahkan bisa pesan antar makanan ke taman di tepi Sungai Han.",
    ja: "漢江沿いの公園にまでデリバリーを頼めます。",
    tr: "Han Nehri kıyısındaki parka bile yemek siparişi verebilirsiniz.",
    sv: "Du kan till och med få mat levererad till en park vid Hanfloden.",
    da: "Du kan endda få mad leveret til en park ved Han-floden.",
    nl: "Je kunt zelfs eten laten bezorgen in een park aan de Han-rivier.",
    ru: "Еду можно заказать даже в парк на берегу реки Ханган.",
    no: "Du kan til og med få mat levert til en park ved Han-elven.",
    fi: "Ruokaa voi tilata jopa Han-joen rantapuistoon.",
    pl: "Jedzenie można zamówić nawet do parku nad rzeką Han.",
  },
  {
    en: "Seoul mixes traditional palaces with modern skyscrapers.",
    es: "En Seúl conviven palacios tradicionales y rascacielos modernos.",
    fr: "À Séoul, palais traditionnels et gratte-ciel modernes se côtoient.",
    de: "In Seoul stehen traditionelle Paläste neben modernen Wolkenkratzern.",
    pt: "Em Seul, palácios tradicionais convivem com arranha-céus modernos.",
    vi: "Ở Seoul, cung điện truyền thống và nhà chọc trời hiện đại cùng tồn tại.",
    id: "Di Seoul, istana tradisional berdampingan dengan gedung pencakar langit modern.",
    ja: "ソウルでは伝統的な宮殿と高層ビルが共存しています。",
    tr: "Seul, geleneksel sarayları modern gökdelenlerle bir araya getirir.",
    sv: "I Seoul möts traditionella palats och moderna skyskrapor.",
    da: "Seoul blander traditionelle paladser med moderne skyskrabere.",
    nl: "Seoul combineert traditionele paleizen met moderne wolkenkrabbers.",
    ru: "В Сеуле старинные дворцы соседствуют с современными небоскрёбами.",
    no: "Seoul blander tradisjonelle palasser med moderne skyskrapere.",
    fi: "Soulissa perinteiset palatsit ja modernit pilvenpiirtäjät kohtaavat.",
    pl: "Seul łączy tradycyjne pałace z nowoczesnymi wieżowcami.",
  },
  {
    en: "Some cafés in Seoul are open 24 hours a day.",
    es: "Algunas cafeterías de Seúl abren las 24 horas.",
    fr: "Certains cafés de Séoul sont ouverts 24 h/24.",
    de: "Manche Cafés in Seoul haben rund um die Uhr geöffnet.",
    pt: "Alguns cafés de Seul ficam abertos 24 horas.",
    vi: "Một số quán cà phê ở Seoul mở cửa 24/24.",
    id: "Beberapa kafe di Seoul buka 24 jam.",
    ja: "ソウルには24時間営業のカフェもあります。",
    tr: "Seul'de 24 saat açık kafeler bile var.",
    sv: "Vissa kaféer i Seoul har öppet dygnet runt.",
    da: "Nogle caféer i Seoul har åbent døgnet rundt.",
    nl: "Sommige cafés in Seoul zijn 24 uur per dag open.",
    ru: "Некоторые кафе в Сеуле работают круглосуточно.",
    no: "Noen kafeer i Seoul har åpent døgnet rundt.",
    fi: "Osa Soulin kahviloista on auki ympäri vuorokauden.",
    pl: "Niektóre kawiarnie w Seulu są otwarte całą dobę.",
  },
  {
    en: "Seoul feels like a completely different city at night.",
    es: "De noche, Seúl parece una ciudad completamente distinta.",
    fr: "La nuit, Séoul ressemble à une tout autre ville.",
    de: "Nachts wirkt Seoul wie eine ganz andere Stadt.",
    pt: "À noite, Seul parece uma cidade completamente diferente.",
    vi: "Về đêm, Seoul như một thành phố hoàn toàn khác.",
    id: "Di malam hari, Seoul terasa seperti kota yang sama sekali berbeda.",
    ja: "夜のソウルはまるで別の街のようです。",
    tr: "Seul geceleri bambaşka bir şehre dönüşür.",
    sv: "På natten känns Seoul som en helt annan stad.",
    da: "Om natten føles Seoul som en helt anden by.",
    nl: "'s Nachts voelt Seoul als een totaal andere stad.",
    ru: "Ночью Сеул кажется совсем другим городом.",
    no: "Om natten føles Seoul som en helt annen by.",
    fi: "Yöllä Soul tuntuu aivan eri kaupungilta.",
    pl: "Nocą Seul wydaje się zupełnie innym miastem.",
  },
  {
    en: "Seoul has been Korea's capital for more than 600 years.",
    es: "Seúl es la capital de Corea desde hace más de 600 años.",
    fr: "Séoul est la capitale de la Corée depuis plus de 600 ans.",
    de: "Seoul ist seit über 600 Jahren die Hauptstadt Koreas.",
    pt: "Seul é a capital da Coreia há mais de 600 anos.",
    vi: "Seoul đã là thủ đô của Hàn Quốc hơn 600 năm.",
    id: "Seoul sudah menjadi ibu kota Korea selama lebih dari 600 tahun.",
    ja: "ソウルは600年以上も韓国の首都です。",
    tr: "Seul, 600 yılı aşkın süredir Kore'nin başkenti.",
    sv: "Seoul har varit Koreas huvudstad i över 600 år.",
    da: "Seoul har været Koreas hovedstad i over 600 år.",
    nl: "Seoul is al meer dan 600 jaar de hoofdstad van Korea.",
    ru: "Сеул — столица Кореи уже более 600 лет.",
    no: "Seoul har vært Koreas hovedstad i over 600 år.",
    fi: "Soul on ollut Korean pääkaupunki yli 600 vuotta.",
    pl: "Seul jest stolicą Korei od ponad 600 lat.",
  },
  {
    en: "Namsan Tower offers one of the best night views of Seoul.",
    es: "La Torre Namsan ofrece una de las mejores vistas nocturnas de Seúl.",
    fr: "La tour Namsan offre l'une des plus belles vues de Séoul la nuit.",
    de: "Der Namsan-Turm bietet einen der schönsten Nachtblicke auf Seoul.",
    pt: "A Torre Namsan tem uma das vistas noturnas mais bonitas de Seul.",
    vi: "Tháp Namsan là một trong những nơi ngắm Seoul về đêm đẹp nhất.",
    id: "Menara Namsan menawarkan salah satu pemandangan malam terbaik di Seoul.",
    ja: "南山タワーからはソウル屈指の夜景が楽しめます。",
    tr: "Namsan Kulesi, Seul'ün en güzel gece manzaralarından birini sunar.",
    sv: "Namsan Tower bjuder på en av Seouls bästa nattutsikter.",
    da: "Namsan Tower byder på en af Seouls bedste aftenudsigter.",
    nl: "De Namsan Tower biedt een van de mooiste nachtzichten op Seoul.",
    ru: "С башни Намсан открывается один из лучших ночных видов на Сеул.",
    no: "Namsan Tower byr på en av Seouls flotteste nattutsikter.",
    fi: "Namsan Towerista avautuu yksi Soulin upeimmista yönäkymistä.",
    pl: "Z wieży Namsan rozciąga się jeden z najpiękniejszych nocnych widoków Seulu.",
  },
  {
    en: "Bukchon Hanok Village keeps hundreds of traditional Korean houses.",
    es: "El pueblo de Bukchon Hanok conserva cientos de casas tradicionales coreanas.",
    fr: "Le village de Bukchon Hanok abrite des centaines de maisons traditionnelles.",
    de: "Im Bukchon Hanok Village stehen Hunderte traditionelle koreanische Häuser.",
    pt: "A vila Bukchon Hanok preserva centenas de casas tradicionais coreanas.",
    vi: "Làng Bukchon Hanok còn lưu giữ hàng trăm ngôi nhà truyền thống của Hàn Quốc.",
    id: "Desa Bukchon Hanok masih menyimpan ratusan rumah tradisional Korea.",
    ja: "北村韓屋村には数百軒の伝統家屋が残っています。",
    tr: "Bukchon Hanok Köyü yüzlerce geleneksel Kore evini barındırır.",
    sv: "Bukchon Hanok Village bevarar hundratals traditionella koreanska hus.",
    da: "Bukchon Hanok Village rummer hundredvis af traditionelle koreanske huse.",
    nl: "Bukchon Hanok Village telt honderden traditionele Koreaanse huizen.",
    ru: "В деревне Букчон Ханок сохранились сотни традиционных корейских домов.",
    no: "Bukchon Hanok Village har hundrevis av tradisjonelle koreanske hus.",
    fi: "Bukchon Hanok Villagessa on säilynyt satoja perinteisiä korealaistaloja.",
    pl: "W wiosce Bukchon Hanok zachowały się setki tradycyjnych koreańskich domów.",
  },
  // Korean culture
  {
    en: "Koreans usually take off their shoes before entering a home.",
    es: "En Corea se suelen quitar los zapatos antes de entrar en una casa.",
    fr: "En Corée, on enlève généralement ses chaussures avant d'entrer chez quelqu'un.",
    de: "In Korea zieht man vor dem Betreten einer Wohnung meist die Schuhe aus.",
    pt: "Na Coreia, as pessoas costumam tirar os sapatos antes de entrar em casa.",
    vi: "Người Hàn thường cởi giày trước khi vào nhà người khác.",
    id: "Orang Korea biasanya melepas sepatu sebelum masuk ke rumah orang.",
    ja: "韓国では家に入るとき靴を脱ぐのが一般的です。",
    tr: "Koreliler eve girmeden önce genellikle ayakkabılarını çıkarır.",
    sv: "Koreaner tar oftast av sig skorna innan de går in i ett hem.",
    da: "Koreanere tager som regel skoene af, før de går ind i et hjem.",
    nl: "Koreanen trekken meestal hun schoenen uit voordat ze een huis binnengaan.",
    ru: "Корейцы обычно снимают обувь, прежде чем войти в дом.",
    no: "Koreanere tar som regel av seg skoene før de går inn i et hjem.",
    fi: "Korealaiset riisuvat yleensä kengät ennen kuin astuvat kotiin.",
    pl: "Koreańczycy zwykle zdejmują buty przed wejściem do domu.",
  },
  {
    en: "Many Korean restaurants serve side dishes for free.",
    es: "Muchos restaurantes coreanos sirven guarniciones gratis.",
    fr: "Beaucoup de restaurants coréens offrent les accompagnements.",
    de: "Viele koreanische Restaurants servieren Beilagen gratis.",
    pt: "Muitos restaurantes coreanos servem acompanhamentos de graça.",
    vi: "Nhiều nhà hàng Hàn Quốc phục vụ món ăn kèm miễn phí.",
    id: "Banyak restoran Korea menyajikan lauk pendamping gratis.",
    ja: "韓国の多くの飲食店ではおかずが無料で出てきます。",
    tr: "Birçok Kore restoranında yan yemekler ücretsiz gelir.",
    sv: "Många koreanska restauranger bjuder på sidorätter.",
    da: "Mange koreanske restauranter serverer gratis tilbehør.",
    nl: "Veel Koreaanse restaurants serveren gratis bijgerechten.",
    ru: "Во многих корейских ресторанах закуски подают бесплатно.",
    no: "Mange koreanske restauranter serverer gratis småretter.",
    fi: "Monissa korealaisissa ravintoloissa lisukkeet ovat ilmaisia.",
    pl: "W wielu koreańskich restauracjach przystawki są za darmo.",
  },
  {
    en: "In Korea, people usually share food at the table.",
    es: "En Corea, la comida se suele compartir en la mesa.",
    fr: "En Corée, on partage généralement les plats à table.",
    de: "In Korea teilt man sich das Essen meist am Tisch.",
    pt: "Na Coreia, é comum dividir a comida na mesa.",
    vi: "Ở Hàn Quốc, mọi người thường ăn chung các món trên bàn.",
    id: "Di Korea, orang biasanya berbagi makanan di meja.",
    ja: "韓国では料理をみんなでシェアして食べるのが一般的です。",
    tr: "Kore'de sofradaki yemekler genellikle paylaşılır.",
    sv: "I Korea delar man ofta på maten vid bordet.",
    da: "I Korea deler man som regel maden ved bordet.",
    nl: "In Korea deel je het eten meestal samen aan tafel.",
    ru: "В Корее блюда за столом обычно делят на всех.",
    no: "I Korea deler man vanligvis maten ved bordet.",
    fi: "Koreassa ruoka jaetaan yleensä yhteisesti pöydässä.",
    pl: "W Korei jedzenie przy stole zwykle się dzieli.",
  },
  {
    en: "Korea has a strong food delivery culture.",
    es: "Corea tiene una gran cultura de comida a domicilio.",
    fr: "La Corée a une vraie culture de la livraison de repas.",
    de: "Korea hat eine ausgeprägte Lieferkultur für Essen.",
    pt: "A Coreia tem uma forte cultura de delivery.",
    vi: "Hàn Quốc có văn hóa giao đồ ăn rất phát triển.",
    id: "Korea punya budaya pesan antar makanan yang kuat.",
    ja: "韓国はデリバリー文化がとても発達しています。",
    tr: "Kore'de yemek siparişi kültürü çok gelişmiştir.",
    sv: "Korea har en stark kultur av hemleverans av mat.",
    da: "Korea har en stærk kultur for madlevering.",
    nl: "Korea heeft een sterke bezorgcultuur voor eten.",
    ru: "В Корее очень развита культура доставки еды.",
    no: "Korea har en sterk kultur for matlevering.",
    fi: "Koreassa ruoan kotiinkuljetus on hyvin suosittua.",
    pl: "Korea ma bardzo rozwiniętą kulturę dostaw jedzenia.",
  },
  {
    en: "Many Korean apartments have heated floors.",
    es: "Muchos pisos coreanos tienen suelo radiante.",
    fr: "Beaucoup d'appartements coréens ont un plancher chauffant.",
    de: "Viele koreanische Wohnungen haben Fußbodenheizung.",
    pt: "Muitos apartamentos coreanos têm piso aquecido.",
    vi: "Nhiều căn hộ ở Hàn Quốc có sàn sưởi.",
    id: "Banyak apartemen di Korea punya lantai berpemanas.",
    ja: "韓国の多くのマンションには床暖房があります。",
    tr: "Kore'deki birçok dairede yerden ısıtma vardır.",
    sv: "Många koreanska lägenheter har golvvärme.",
    da: "Mange koreanske lejligheder har gulvvarme.",
    nl: "Veel Koreaanse appartementen hebben vloerverwarming.",
    ru: "Во многих корейских квартирах есть тёплые полы.",
    no: "Mange koreanske leiligheter har varmekabler i gulvet.",
    fi: "Monissa korealaisissa asunnoissa on lattialämmitys.",
    pl: "Wiele koreańskich mieszkań ma ogrzewanie podłogowe.",
  },
  {
    en: "In Korea, age can shape how people speak to each other.",
    es: "En Corea, la edad influye en cómo se habla la gente.",
    fr: "En Corée, l'âge influence la façon dont on se parle.",
    de: "In Korea beeinflusst das Alter, wie man miteinander spricht.",
    pt: "Na Coreia, a idade influencia a forma como as pessoas se falam.",
    vi: "Ở Hàn Quốc, tuổi tác ảnh hưởng đến cách mọi người xưng hô với nhau.",
    id: "Di Korea, usia memengaruhi cara orang berbicara satu sama lain.",
    ja: "韓国では年齢によって話し方が変わることがあります。",
    tr: "Kore'de yaş, insanların birbirleriyle konuşma biçimini etkileyebilir.",
    sv: "I Korea kan åldern påverka hur man pratar med varandra.",
    da: "I Korea kan alder præge, hvordan man taler til hinanden.",
    nl: "In Korea kan leeftijd bepalen hoe mensen tegen elkaar praten.",
    ru: "В Корее от возраста может зависеть, как люди обращаются друг к другу.",
    no: "I Korea kan alder påvirke hvordan folk snakker til hverandre.",
    fi: "Koreassa ikä voi vaikuttaa siihen, miten ihmiset puhuttelevat toisiaan.",
    pl: "W Korei wiek może wpływać na to, jak ludzie się do siebie zwracają.",
  },
  {
    en: "Korean summers are humid, and winters can be freezing.",
    es: "En Corea, los veranos son húmedos y los inviernos, muy fríos.",
    fr: "En Corée, les étés sont humides et les hivers glaciaux.",
    de: "In Korea sind die Sommer schwül und die Winter eisig.",
    pt: "Na Coreia, o verão é úmido e o inverno pode ser congelante.",
    vi: "Mùa hè ở Hàn Quốc khá oi ẩm, còn mùa đông thì rất lạnh.",
    id: "Musim panas di Korea lembap, dan musim dinginnya bisa sangat dingin.",
    ja: "韓国の夏は蒸し暑く、冬は凍えるほど寒くなります。",
    tr: "Kore'de yazlar nemli, kışlar ise dondurucu olabilir.",
    sv: "Koreanska somrar är fuktiga och vintrarna kan vara iskalla.",
    da: "Koreanske somre er fugtige, og vintrene kan være iskolde.",
    nl: "Koreaanse zomers zijn vochtig en de winters kunnen ijskoud zijn.",
    ru: "Лето в Корее влажное, а зима бывает морозной.",
    no: "Koreanske somre er fuktige, og vintrene kan være iskalde.",
    fi: "Korean kesät ovat kosteita ja talvet voivat olla pakkasisia.",
    pl: "Koreańskie lata są wilgotne, a zimy potrafią być mroźne.",
  },
  {
    en: "Iced Americanos are popular in Korea even in winter.",
    es: "En Corea, el americano con hielo triunfa incluso en invierno.",
    fr: "En Corée, l'americano glacé est populaire même en hiver.",
    de: "In Korea ist eiskalter Americano sogar im Winter beliebt.",
    pt: "Na Coreia, o americano gelado faz sucesso até no inverno.",
    vi: "Ở Hàn Quốc, Americano đá được ưa chuộng ngay cả vào mùa đông.",
    id: "Di Korea, es Americano tetap populer bahkan di musim dingin.",
    ja: "韓国では冬でもアイスアメリカーノが人気です。",
    tr: "Kore'de buzlu americano kışın bile çok sevilir.",
    sv: "Iced americano är populärt i Korea även på vintern.",
    da: "Iced americano er populær i Korea selv om vinteren.",
    nl: "Iced americano is in Korea zelfs in de winter populair.",
    ru: "Айс-американо в Корее популярен даже зимой.",
    no: "Iced americano er populært i Korea selv om vinteren.",
    fi: "Jääamericano on Koreassa suosittu jopa talvella.",
    pl: "Mrożone americano jest w Korei popularne nawet zimą.",
  },
  {
    en: "Korea has a “ppalli-ppalli” culture — doing things quickly.",
    es: "En Corea existe la cultura del “ppalli-ppalli”: hacerlo todo rápido.",
    fr: "La Corée a la culture du « ppalli-ppalli » : tout faire vite.",
    de: "In Korea gibt es die „Ppalli-ppalli“-Kultur: alles schnell erledigen.",
    pt: "A Coreia tem a cultura do “ppalli-ppalli”: fazer tudo rápido.",
    vi: "Hàn Quốc có văn hóa “ppalli-ppalli” – làm gì cũng nhanh.",
    id: "Korea punya budaya “ppalli-ppalli”, yaitu serba cepat.",
    ja: "韓国には「パリパリ（早く早く）」という文化があります。",
    tr: "Kore'de “ppalli-ppalli”, yani her şeyi hızlı yapma kültürü vardır.",
    sv: "Korea har en ”ppalli-ppalli”-kultur — att göra saker snabbt.",
    da: "Korea har en “ppalli-ppalli”-kultur — man gør tingene hurtigt.",
    nl: "Korea kent een “ppalli-ppalli”-cultuur — alles snel doen.",
    ru: "В Корее есть культура «ppalli-ppalli» — делать всё быстро.",
    no: "Korea har en «ppalli-ppalli»-kultur — å gjøre ting raskt.",
    fi: "Koreassa vallitsee ”ppalli-ppalli”-kulttuuri — asiat tehdään nopeasti.",
    pl: "W Korei panuje kultura „ppalli-ppalli” — wszystko robi się szybko.",
  },
  {
    en: "In Korea, it's common for couples to wear matching outfits.",
    es: "En Corea es habitual que las parejas vistan a juego.",
    fr: "En Corée, il est courant que les couples s'habillent de façon assortie.",
    de: "In Korea ist Partnerlook bei Paaren ganz normal.",
    pt: "Na Coreia, é comum casais usarem roupas combinando.",
    vi: "Ở Hàn Quốc, các cặp đôi mặc đồ đôi là chuyện khá phổ biến.",
    id: "Di Korea, pasangan yang memakai baju kembar itu hal biasa.",
    ja: "韓国ではカップルがペアルックを着るのはよくあることです。",
    tr: "Kore'de çiftlerin aynı kıyafetleri giymesi yaygındır.",
    sv: "I Korea är det vanligt att par bär matchande kläder.",
    da: "I Korea er det almindeligt, at par går i matchende tøj.",
    nl: "In Korea dragen stelletjes vaak bij elkaar passende outfits.",
    ru: "В Корее пары часто носят одинаковую одежду.",
    no: "I Korea er det vanlig at par går i like klær.",
    fi: "Koreassa pariskunnat pukeutuvat usein samanlaisiin asuihin.",
    pl: "W Korei pary często noszą takie same stroje.",
  },
  {
    en: "Before eating, Koreans say “jal meokgesseumnida” — “I'll enjoy this meal.”",
    es: "Antes de comer, en Corea se dice “jal meokgesseumnida”: “¡que aproveche!”.",
    fr: "Avant de manger, les Coréens disent « jal meokgesseumnida » : « je vais bien manger ».",
    de: "Vor dem Essen sagt man in Korea „jal meokgesseumnida“ – „Ich werde es genießen“.",
    pt: "Antes de comer, os coreanos dizem “jal meokgesseumnida”: “vou comer bem”.",
    vi: "Trước bữa ăn, người Hàn nói “jal meokgesseumnida” – “tôi sẽ ăn ngon miệng”.",
    id: "Sebelum makan, orang Korea berkata “jal meokgesseumnida” – “saya akan makan dengan nikmat”.",
    ja: "韓国では食事の前に「チャル モッケスムニダ（いただきます）」と言います。",
    tr: "Koreliler yemekten önce “jal meokgesseumnida” — “Afiyetle yiyeceğim” der.",
    sv: "Före maten säger koreaner ”jal meokgesseumnida” — ”Jag ska njuta av maten.”",
    da: "Før maden siger koreanere “jal meokgesseumnida” — “Jeg vil nyde maden.”",
    nl: "Voor het eten zeggen Koreanen “jal meokgesseumnida” — “Ik ga ervan genieten.”",
    ru: "Перед едой корейцы говорят «jal meokgesseumnida» — «Приятного мне аппетита».",
    no: "Før maten sier koreanere «jal meokgesseumnida» — «Jeg skal nyte maten.»",
    fi: "Ennen ruokailua korealaiset sanovat ”jal meokgesseumnida” — ”Nautin tästä ateriasta.”",
    pl: "Przed jedzeniem Koreańczycy mówią „jal meokgesseumnida” — „Z przyjemnością zjem”.",
  },
  // K-beauty
  {
    en: "Many Koreans wear sunscreen every day, even in winter.",
    es: "Muchos coreanos usan protector solar a diario, incluso en invierno.",
    fr: "Beaucoup de Coréens mettent de la crème solaire tous les jours, même en hiver.",
    de: "Viele Koreaner tragen täglich Sonnencreme – sogar im Winter.",
    pt: "Muitos coreanos usam protetor solar todos os dias, até no inverno.",
    vi: "Nhiều người Hàn bôi kem chống nắng mỗi ngày, kể cả mùa đông.",
    id: "Banyak orang Korea memakai tabir surya setiap hari, bahkan di musim dingin.",
    ja: "韓国では冬でも毎日日焼け止めを塗る人が多いです。",
    tr: "Birçok Koreli kışın bile her gün güneş kremi kullanır.",
    sv: "Många koreaner använder solskydd varje dag, även på vintern.",
    da: "Mange koreanere bruger solcreme hver dag, også om vinteren.",
    nl: "Veel Koreanen smeren elke dag zonnebrand, zelfs in de winter.",
    ru: "Многие корейцы пользуются солнцезащитным кремом каждый день, даже зимой.",
    no: "Mange koreanere bruker solkrem hver dag, også om vinteren.",
    fi: "Moni korealainen käyttää aurinkovoidetta joka päivä, myös talvella.",
    pl: "Wielu Koreańczyków używa kremu z filtrem codziennie, nawet zimą.",
  },
  {
    en: "A Korean skincare routine often has several gentle steps.",
    es: "La rutina coreana de cuidado facial suele tener varios pasos suaves.",
    fr: "La routine de soin coréenne comporte souvent plusieurs étapes douces.",
    de: "Koreanische Hautpflege besteht oft aus mehreren sanften Schritten.",
    pt: "A rotina de skincare coreana costuma ter várias etapas suaves.",
    vi: "Quy trình dưỡng da kiểu Hàn thường gồm nhiều bước nhẹ nhàng.",
    id: "Rutinitas skincare Korea biasanya terdiri dari beberapa langkah lembut.",
    ja: "韓国式スキンケアは、やさしいステップをいくつも重ねるのが特徴です。",
    tr: "Kore cilt bakım rutini genellikle birkaç nazik adımdan oluşur.",
    sv: "En koreansk hudvårdsrutin har ofta flera milda steg.",
    da: "En koreansk hudplejerutine har ofte flere skånsomme trin.",
    nl: "Een Koreaanse huidverzorgingsroutine bestaat vaak uit meerdere milde stappen.",
    ru: "Корейский уход за кожей обычно состоит из нескольких мягких этапов.",
    no: "En koreansk hudpleierutine har ofte flere milde trinn.",
    fi: "Korealaisessa ihonhoitorutiinissa on usein monta hellävaraista vaihetta.",
    pl: "Koreańska pielęgnacja skóry zwykle składa się z kilku delikatnych etapów.",
  },
  {
    en: "Sheet masks became a global favorite thanks to K-beauty.",
    es: "Las mascarillas de tela conquistaron el mundo gracias a la K-beauty.",
    fr: "Les masques en tissu sont devenus incontournables grâce à la K-beauty.",
    de: "Tuchmasken wurden dank K-Beauty weltweit beliebt.",
    pt: "As máscaras de tecido viraram febre no mundo graças ao K-beauty.",
    vi: "Mặt nạ giấy trở nên phổ biến toàn cầu nhờ K-beauty.",
    id: "Masker wajah lembaran jadi favorit dunia berkat K-beauty.",
    ja: "シートマスクはK-ビューティーのおかげで世界中で人気になりました。",
    tr: "Kağıt maskeler K-beauty sayesinde dünyanın favorisi oldu.",
    sv: "Arkmasker blev en global favorit tack vare K-beauty.",
    da: "Sheetmasker blev en global favorit takket være K-beauty.",
    nl: "Sheetmaskers werden wereldwijd populair dankzij K-beauty.",
    ru: "Тканевые маски стали популярны во всём мире благодаря K-beauty.",
    no: "Arkmasker ble en global favoritt takket være K-beauty.",
    fi: "Kangasnaamioista tuli maailmanlaajuinen suosikki K-beautyn ansiosta.",
    pl: "Maski w płachcie stały się światowym hitem dzięki K-beauty.",
  },
];

const SHOW_MS = 5500;
const STORE_KEY = "top-greeting";
// step counts every line shown; its language is LANGS[step % LANGS.length].
type Shown = { line: number; step: number; at: number; recent: number[] };

// Kept in memory (and in sessionStorage for reloads) so that moving to another page
// carries on with the same line and timing instead of starting over.
let current: Shown | null = null;
const load = (): Shown | null => {
  if (current) return current;
  try {
    const s = JSON.parse(sessionStorage.getItem(STORE_KEY) || "null");
    if (s && LINES[s.line] && Number.isInteger(s.step) && Array.isArray(s.recent)) current = s;
  } catch { /* storage blocked: start fresh */ }
  return current;
};
const save = (s: Shown) => {
  current = s;
  try { sessionStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch { /* ignore */ }
  return s;
};
const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

// The welcome in English comes first.
const first = (): Shown => ({ line: 0, step: 0, at: Date.now(), recent: [0] });
// Next language in the fixed order, and a random line not shown recently.
const next = (prev: Shown): Shown => {
  const fresh = LINES.map((_, i) => i).filter(i => !prev.recent.includes(i));
  const line = pick(fresh.length ? fresh : LINES.map((_, i) => i).filter(i => i !== prev.line));
  return { line, step: (prev.step + 1) % LANGS.length, at: Date.now(), recent: [...prev.recent, line].slice(-12) };
};

const RollingGreeting = () => {
  const [shown, setShown] = useState<Shown>(() => load() ?? save(first()));
  // No entrance animation when a page opens mid-line: the line simply continues.
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const wait = Math.max(0, SHOW_MS - (Date.now() - shown.at));
    const t = window.setTimeout(() => { setAnimate(true); setShown(save(next(shown))); }, wait);
    return () => window.clearTimeout(t);
  }, [shown]);

  const lang = LANGS[shown.step % LANGS.length];
  const text = LINES[shown.line][lang];
  return (
    <div className="border-b border-border/70 bg-[hsl(var(--secondary-soft))]">
      <div className="mx-auto flex h-10 md:h-9 max-w-[1100px] items-center justify-center px-3">
        <p
          key={shown.at}
          lang={lang}
          className={`${animate ? "greeting-in " : ""}flex min-w-0 items-center justify-center gap-2 text-center font-sans font-medium text-[11.5px] md:text-[13px] leading-snug tracking-[0.01em] text-foreground/80`}
        >
          <Flag lang={lang} />
          <span className="line-clamp-2 md:line-clamp-1">{text}</span>
        </p>
      </div>
    </div>
  );
};

export default RollingGreeting;
