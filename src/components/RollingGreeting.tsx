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
    en: "Seoul is surrounded by mountains.",
    es: "Seúl está rodeada de montañas.",
    fr: "Séoul est entourée de montagnes.",
    de: "Seoul ist von Bergen umgeben.",
    pt: "Seul é cercada por montanhas.",
    vi: "Seoul được bao quanh bởi núi.",
    id: "Seoul dikelilingi oleh pegunungan.",
    ja: "ソウルは山に囲まれた街です。",
    tr: "Seul dağlarla çevrilidir.",
    sv: "Seoul är omgivet av berg.",
    da: "Seoul er omgivet af bjerge.",
    nl: "Seoul is omringd door bergen.",
    ru: "Сеул окружён горами.",
    no: "Seoul er omgitt av fjell.",
    fi: "Soulia ympäröivät vuoret.",
    pl: "Seul otaczają góry.",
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
  // More fun facts: food, daily life, culture, special days
  {
    en: "Koreans traditionally eat seaweed soup on their birthdays.",
    fr: "Les Coréens mangent traditionnellement une soupe aux algues le jour de leur anniversaire.",
    de: "In Korea isst man traditionell an seinem Geburtstag Algensuppe.",
    es: "Los coreanos tradicionalmente toman sopa de algas en su cumpleaños.",
    ja: "韓国では誕生日にわかめスープを食べるのが伝統です。",
    tr: "Koreliler doğum günlerinde geleneksel olarak deniz yosunu çorbası içer.",
    pt: "Os coreanos tradicionalmente tomam sopa de algas no aniversário.",
    sv: "Koreaner äter traditionellt sjögrässoppa på sin födelsedag.",
    da: "Koreanere spiser traditionelt tangsuppe på deres fødselsdag.",
    nl: "Koreanen eten traditioneel zeewiersoep op hun verjaardag.",
    id: "Orang Korea biasanya makan sup rumput laut saat berulang tahun.",
    ru: "По традиции корейцы едят суп из морской капусты в свой день рождения.",
    no: "Koreanere spiser tradisjonelt tangsuppe på bursdagen sin.",
    fi: "Korealaiset syövät perinteisesti merilevakeittoa syntymäpäivänään.",
    vi: "Người Hàn thường ăn canh rong biển vào ngày sinh nhật.",
    pl: "Koreańczycy tradycyjnie jedzą zupę z wodorostów w swoje urodziny.",
  },
  {
    en: "Many Korean families have a separate refrigerator just for kimchi.",
    fr: "Beaucoup de familles coréennes ont un réfrigérateur réservé au kimchi.",
    de: "Viele koreanische Familien haben einen eigenen Kühlschrank nur für Kimchi.",
    es: "Muchas familias coreanas tienen un refrigerador solo para el kimchi.",
    ja: "韓国の多くの家庭には、キムチ専用の冷蔵庫があります。",
    tr: "Birçok Koreli ailenin sadece kimchi için ayrı bir buzdolabı vardır.",
    pt: "Muitas famílias coreanas têm uma geladeira só para kimchi.",
    sv: "Många koreanska familjer har ett eget kylskåp bara för kimchi.",
    da: "Mange koreanske familier har et separat køleskab kun til kimchi.",
    nl: "Veel Koreaanse gezinnen hebben een aparte koelkast alleen voor kimchi.",
    id: "Banyak keluarga Korea punya kulkas khusus untuk kimchi.",
    ru: "Во многих корейских семьях есть отдельный холодильник только для кимчи.",
    no: "Mange koreanske familier har et eget kjøleskap bare for kimchi.",
    fi: "Monilla korealaisperheillä on oma jääkaappi pelkälle kimchille.",
    vi: "Nhiều gia đình Hàn Quốc có tủ lạnh riêng chỉ để đựng kimchi.",
    pl: "Wiele koreańskich rodzin ma osobną lodówkę tylko na kimchi.",
  },
  {
    en: "There are hundreds of kinds of kimchi, and not all of them are spicy.",
    fr: "Il existe des centaines de sortes de kimchi, et elles ne sont pas toutes épicées.",
    de: "Es gibt Hunderte Kimchi-Sorten – und nicht alle sind scharf.",
    es: "Hay cientos de tipos de kimchi y no todos son picantes.",
    ja: "キムチには何百もの種類があり、すべてが辛いわけではありません。",
    tr: "Yüzlerce çeşit kimchi vardır ve hepsi acı değildir.",
    pt: "Existem centenas de tipos de kimchi, e nem todos são picantes.",
    sv: "Det finns hundratals sorters kimchi, och alla är inte starka.",
    da: "Der findes hundredvis af slags kimchi, og de er ikke alle stærke.",
    nl: "Er bestaan honderden soorten kimchi, en ze zijn niet allemaal pittig.",
    id: "Ada ratusan jenis kimchi, dan tidak semuanya pedas.",
    ru: "Существуют сотни видов кимчи, и далеко не все из них острые.",
    no: "Det finnes hundrevis av typer kimchi, og ikke alle er sterke.",
    fi: "Kimchiä on satoja eri lajeja, eivätkä kaikki ole tulisia.",
    vi: "Có hàng trăm loại kimchi, và không phải loại nào cũng cay.",
    pl: "Istnieją setki rodzajów kimchi i nie wszystkie są ostre.",
  },
  {
    en: "Koreans eat rice cake soup on New Year's Day to mark turning a year older.",
    fr: "Au Nouvel An, les Coréens mangent une soupe de gâteaux de riz pour marquer qu'ils ont pris un an.",
    de: "An Neujahr essen Koreaner Reiskuchensuppe – als Zeichen dafür, ein Jahr älter zu werden.",
    es: "En Año Nuevo, los coreanos comen sopa de pastel de arroz para celebrar que cumplen un año más.",
    ja: "韓国ではお正月にトックク（餅スープ）を食べて、ひとつ年をとったことを祝います。",
    tr: "Koreliler yeni yılda bir yaş büyüdüklerini simgelemek için pirinç keki çorbası içer.",
    pt: "No Ano-Novo, os coreanos comem sopa de bolinho de arroz para marcar que ficaram um ano mais velhos.",
    sv: "På nyårsdagen äter koreaner riskakssoppa för att markera att de blivit ett år äldre.",
    da: "På nytårsdag spiser koreanere riskagesuppe for at markere, at de er blevet et år ældre.",
    nl: "Op nieuwjaarsdag eten Koreanen rijstcakesoep om te vieren dat ze een jaar ouder worden.",
    id: "Saat Tahun Baru, orang Korea makan sup kue beras sebagai tanda bertambah satu tahun usia.",
    ru: "На Новый год корейцы едят суп с рисовыми клёцками — в знак того, что стали на год старше.",
    no: "På nyttårsdag spiser koreanere riskakesuppe for å markere at de har blitt ett år eldre.",
    fi: "Uudenvuodenpäivänä korealaiset syövät riisikakkukeittoa merkiksi siitä, että ovat vuoden vanhempia.",
    vi: "Vào ngày Tết, người Hàn ăn canh bánh gạo để đánh dấu mình thêm một tuổi.",
    pl: "W Nowy Rok Koreańczycy jedzą zupę z ciastkami ryżowymi na znak, że są o rok starsi.",
  },
  {
    en: "In Seoul, you can enter the royal palaces for free if you wear a hanbok.",
    fr: "À Séoul, l'entrée des palais royaux est gratuite si vous portez un hanbok.",
    de: "In Seoul kommt man im Hanbok kostenlos in die Königspaläste.",
    es: "En Seúl, puedes entrar gratis a los palacios reales si llevas un hanbok.",
    ja: "ソウルでは韓服を着ていると古宮に無料で入れます。",
    tr: "Seul'de hanbok giyerseniz kraliyet saraylarına ücretsiz girebilirsiniz.",
    pt: "Em Seul, você entra de graça nos palácios reais se estiver usando hanbok.",
    sv: "I Seoul kommer du in gratis på de kungliga palatsen om du bär hanbok.",
    da: "I Seoul kommer du gratis ind på de kongelige paladser, hvis du har hanbok på.",
    nl: "In Seoul mag je gratis de koninklijke paleizen in als je een hanbok draagt.",
    id: "Di Seoul, kamu bisa masuk istana kerajaan gratis jika memakai hanbok.",
    ru: "В Сеуле в королевские дворцы можно пройти бесплатно, если вы в ханбоке.",
    no: "I Seoul kommer du gratis inn i de kongelige palassene hvis du har på deg hanbok.",
    fi: "Soulissa pääsee kuninkaallisiin palatseihin ilmaiseksi, jos on pukeutunut hanbokiin.",
    vi: "Ở Seoul, bạn được vào cung điện miễn phí nếu mặc hanbok.",
    pl: "W Seulu do pałaców królewskich wejdziesz za darmo, jeśli masz na sobie hanbok.",
  },
  {
    en: "Some Korean convenience stores have machines that cook instant noodles for you.",
    fr: "Certaines supérettes coréennes ont des machines qui vous préparent des nouilles instantanées.",
    de: "Manche koreanische Convenience-Stores haben Automaten, die Instantnudeln für dich kochen.",
    es: "Algunas tiendas de conveniencia coreanas tienen máquinas que te cocinan los fideos instantáneos.",
    ja: "韓国のコンビニには、インスタントラーメンを調理してくれる機械があるお店もあります。",
    tr: "Bazı Kore marketlerinde hazır eriştenizi sizin için pişiren makineler var.",
    pt: "Algumas lojas de conveniência coreanas têm máquinas que cozinham o lámen instantâneo para você.",
    sv: "Vissa koreanska närbutiker har maskiner som lagar snabbnudlar åt dig.",
    da: "Nogle koreanske nærbutikker har maskiner, der koger instant-nudler for dig.",
    nl: "Sommige Koreaanse buurtsupers hebben machines die instantnoedels voor je koken.",
    id: "Beberapa minimarket di Korea punya mesin yang memasakkan mi instan untukmu.",
    ru: "В некоторых корейских магазинах у дома есть аппараты, которые сами варят лапшу быстрого приготовления.",
    no: "Noen koreanske nærbutikker har maskiner som koker nudler for deg.",
    fi: "Joissakin korealaisissa lähikaupoissa on koneita, jotka keittävät pikanuudelit puolestasi.",
    vi: "Một số cửa hàng tiện lợi ở Hàn có máy nấu mì gói giúp bạn.",
    pl: "W niektórych koreańskich sklepach całodobowych są maszyny, które same ugotują ci zupkę błyskawiczną.",
  },
  {
    en: "People in Korea often leave their laptops on café tables while they go to the restroom.",
    fr: "En Corée, on laisse souvent son ordinateur sur la table du café en allant aux toilettes.",
    de: "In Korea lässt man den Laptop im Café oft auf dem Tisch, während man zur Toilette geht.",
    es: "En Corea, la gente suele dejar el portátil en la mesa del café mientras va al baño.",
    ja: "韓国では、トイレに行く間ノートパソコンをカフェのテーブルに置いたままにする人も多いです。",
    tr: "Kore'de insanlar tuvalete giderken dizüstü bilgisayarlarını kafe masasında bırakır.",
    pt: "Na Coreia, as pessoas costumam deixar o notebook na mesa do café enquanto vão ao banheiro.",
    sv: "I Korea lämnar folk ofta sin laptop på kafébordet när de går på toaletten.",
    da: "I Korea lader folk ofte deres bærbare ligge på cafébordet, mens de går på toilettet.",
    nl: "In Korea laten mensen hun laptop vaak op het cafétafeltje liggen als ze naar het toilet gaan.",
    id: "Di Korea, orang sering meninggalkan laptop di meja kafe saat pergi ke toilet.",
    ru: "В Корее люди часто оставляют ноутбук на столике в кафе, когда отходят в туалет.",
    no: "I Korea lar folk ofte laptopen ligge på kafébordet mens de går på toalettet.",
    fi: "Koreassa ihmiset jättävät usein läppärinsä kahvilan pöydälle käydessään vessassa.",
    vi: "Ở Hàn, mọi người thường để laptop trên bàn quán cà phê khi đi vệ sinh.",
    pl: "W Korei ludzie często zostawiają laptopa na stoliku w kawiarni, idąc do toalety.",
  },
  {
    en: "Koreans cheer each other on with the English word “fighting!”",
    fr: "Les Coréens s'encouragent avec le mot anglais « fighting ! »",
    de: "Koreaner feuern sich gegenseitig mit dem englischen Wort „Fighting!“ an.",
    es: "Los coreanos se animan entre sí con la palabra inglesa «fighting!».",
    ja: "韓国では、英語の「ファイティン（fighting）！」で相手を応援します。",
    tr: "Koreliler birbirlerini İngilizce “fighting!” diyerek cesaretlendirir.",
    pt: "Os coreanos se incentivam com a palavra em inglês “fighting!”.",
    sv: "Koreaner peppar varandra med det engelska ordet ”fighting!”.",
    da: "Koreanere hepper på hinanden med det engelske ord “fighting!”.",
    nl: "Koreanen moedigen elkaar aan met het Engelse woord “fighting!”.",
    id: "Orang Korea saling menyemangati dengan kata bahasa Inggris “fighting!”.",
    ru: "Корейцы подбадривают друг друга английским словом «fighting!».",
    no: "Koreanere heier på hverandre med det engelske ordet «fighting!».",
    fi: "Korealaiset kannustavat toisiaan englanninkielisellä sanalla ”fighting!”.",
    vi: "Người Hàn cổ vũ nhau bằng từ tiếng Anh “fighting!”.",
    pl: "Koreańczycy dopingują się nawzajem angielskim słowem „fighting!”.",
  },
  {
    en: "Some Korean elevators show “F” instead of 4, because “four” sounds like “death.”",
    fr: "Certains ascenseurs coréens affichent « F » au lieu du 4, car « quatre » se prononce comme « mort ».",
    de: "Manche koreanische Aufzüge zeigen „F“ statt der 4, weil „vier“ wie „Tod“ klingt.",
    es: "Algunos ascensores coreanos muestran «F» en lugar del 4, porque «cuatro» suena como «muerte».",
    ja: "韓国のエレベーターには、4の代わりに「F」と表示するものがあります。「四（サ）」が「死」と同じ発音だからです。",
    tr: "Bazı Kore asansörlerinde 4 yerine “F” yazar, çünkü “dört” kelimesi “ölüm” gibi okunur.",
    pt: "Alguns elevadores coreanos mostram “F” em vez de 4, porque “quatro” soa como “morte”.",
    sv: "Vissa koreanska hissar visar ”F” i stället för 4, eftersom ”fyra” låter som ”död”.",
    da: "Nogle koreanske elevatorer viser “F” i stedet for 4, fordi “fire” lyder som “død”.",
    nl: "Sommige Koreaanse liften tonen “F” in plaats van 4, omdat “vier” klinkt als “dood”.",
    id: "Beberapa lift di Korea memakai “F” sebagai ganti angka 4, karena “empat” terdengar seperti “mati”.",
    ru: "В некоторых корейских лифтах вместо 4 стоит «F», потому что «четыре» звучит как «смерть».",
    no: "Noen koreanske heiser viser «F» i stedet for 4, fordi «fire» høres ut som «død».",
    fi: "Joissakin korealaisissa hisseissä on ”F” numeron 4 tilalla, koska ”neljä” kuulostaa sanalta ”kuolema”.",
    vi: "Một số thang máy ở Hàn ghi “F” thay cho số 4, vì “bốn” phát âm giống “chết”.",
    pl: "W niektórych koreańskich windach zamiast 4 jest „F”, bo „cztery” brzmi jak „śmierć”.",
  },
  {
    en: "On April 14, “Black Day,” singles in Korea eat black bean noodles.",
    fr: "Le 14 avril, le « Black Day », les célibataires coréens mangent des nouilles à la sauce aux haricots noirs.",
    de: "Am 14. April, dem „Black Day“, essen Singles in Korea Nudeln mit schwarzer Bohnensauce.",
    es: "El 14 de abril, el «Black Day», los solteros coreanos comen fideos con salsa de soja negra.",
    ja: "4月14日の「ブラックデー」には、恋人のいない人がチャジャン麺を食べます。",
    tr: "14 Nisan “Black Day”de Kore'deki bekarlar siyah fasulye soslu erişte yer.",
    pt: "Em 14 de abril, o “Black Day”, os solteiros coreanos comem macarrão com molho de feijão preto.",
    sv: "Den 14 april, ”Black Day”, äter singlar i Korea nudlar med svart bönsås.",
    da: "Den 14. april, “Black Day”, spiser singler i Korea nudler med sort bønnesauce.",
    nl: "Op 14 april, “Black Day”, eten singles in Korea noedels met zwarte bonensaus.",
    id: "Setiap 14 April, “Black Day”, para jomblo di Korea makan mi saus kacang hitam.",
    ru: "14 апреля, в «Чёрный день», одинокие корейцы едят лапшу с соусом из чёрных бобов.",
    no: "14. april, «Black Day», spiser singler i Korea nudler med svart bønnesaus.",
    fi: "Huhtikuun 14. päivänä, ”Black Daynä”, korealaiset sinkut syövät mustapapukastikenuudeleita.",
    vi: "Ngày 14/4 là “Black Day”, người độc thân ở Hàn ăn mì tương đen.",
    pl: "14 kwietnia, w „Black Day”, single w Korei jedzą makaron z sosem z czarnej fasoli.",
  },
  {
    en: "November 11 is “Pepero Day,” because 11/11 looks like chocolate-dipped biscuit sticks.",
    fr: "Le 11 novembre est le « Pepero Day », car 11/11 ressemble à des bâtonnets de biscuit au chocolat.",
    de: "Der 11. November ist „Pepero Day“, weil 11/11 wie Schoko-Keksstangen aussieht.",
    es: "El 11 de noviembre es el «Pepero Day», porque 11/11 parece palitos de galleta con chocolate.",
    ja: "11月11日は「ペペロデー」。11/11がチョコがけのスティック菓子に見えるからです。",
    tr: "11 Kasım “Pepero Day”dir, çünkü 11/11 çikolatalı bisküvi çubuklarına benzer.",
    pt: "11 de novembro é o “Pepero Day”, porque 11/11 parece palitos de biscoito com chocolate.",
    sv: "Den 11 november är ”Pepero Day”, eftersom 11/11 ser ut som chokladdoppade kexpinnar.",
    da: "Den 11. november er “Pepero Day”, fordi 11/11 ligner chokoladeovertrukne kiksestænger.",
    nl: "11 november is “Pepero Day”, omdat 11/11 eruitziet als koekjesstokjes met chocolade.",
    id: "11 November disebut “Pepero Day”, karena 11/11 mirip stik biskuit berlapis cokelat.",
    ru: "11 ноября — «День Пеперо»: дата 11/11 похожа на палочки печенья в шоколаде.",
    no: "11. november er «Pepero Day», fordi 11/11 ligner sjokoladedyppede kjekspinner.",
    fi: "Marraskuun 11. on ”Pepero Day”, koska 11/11 näyttää suklaakuorrutetuilta keksitikuilta.",
    vi: "Ngày 11/11 là “Pepero Day”, vì 11/11 trông giống những que bánh phủ sô-cô-la.",
    pl: "11 listopada to „Pepero Day”, bo 11/11 wygląda jak paluszki w czekoladzie.",
  },
  {
    en: "Korean couples often celebrate their 100th day together.",
    fr: "Les couples coréens fêtent souvent leurs 100 jours ensemble.",
    de: "Koreanische Paare feiern oft ihren 100. gemeinsamen Tag.",
    es: "Las parejas coreanas suelen celebrar sus 100 días juntos.",
    ja: "韓国のカップルは、付き合って100日目をお祝いすることが多いです。",
    tr: "Koreli çiftler birlikteliklerinin 100. gününü sıkça kutlar.",
    pt: "Casais coreanos costumam comemorar 100 dias de namoro.",
    sv: "Koreanska par firar ofta sin 100:e dag tillsammans.",
    da: "Koreanske par fejrer ofte deres 100. dag sammen.",
    nl: "Koreaanse stellen vieren vaak hun 100e dag samen.",
    id: "Pasangan di Korea sering merayakan hari ke-100 mereka bersama.",
    ru: "Корейские пары часто отмечают свой сотый день вместе.",
    no: "Koreanske par feirer ofte sin 100. dag sammen.",
    fi: "Korealaiset pariskunnat juhlivat usein 100. yhteistä päiväänsä.",
    vi: "Các cặp đôi Hàn Quốc thường kỷ niệm 100 ngày yêu nhau.",
    pl: "Koreańskie pary często świętują swój setny dzień razem.",
  },
  {
    en: "Koreans celebrate New Year twice — by the solar and by the lunar calendar.",
    fr: "Les Coréens fêtent le Nouvel An deux fois : selon le calendrier solaire et selon le calendrier lunaire.",
    de: "Koreaner feiern zweimal Neujahr – nach dem Sonnen- und nach dem Mondkalender.",
    es: "Los coreanos celebran el Año Nuevo dos veces: según el calendario solar y según el lunar.",
    ja: "韓国ではお正月を2回祝います。新暦と旧暦のお正月です。",
    tr: "Koreliler yeni yılı iki kez kutlar: güneş takvimine ve ay takvimine göre.",
    pt: "Os coreanos comemoram o Ano-Novo duas vezes: pelo calendário solar e pelo lunar.",
    sv: "Koreaner firar nyår två gånger – enligt sol- och månkalendern.",
    da: "Koreanere fejrer nytår to gange – efter sol- og månekalenderen.",
    nl: "Koreanen vieren twee keer Nieuwjaar: volgens de zonne- en de maankalender.",
    id: "Orang Korea merayakan Tahun Baru dua kali — menurut kalender Masehi dan kalender lunar.",
    ru: "Корейцы встречают Новый год дважды — по солнечному и по лунному календарю.",
    no: "Koreanere feirer nyttår to ganger – etter sol- og månekalenderen.",
    fi: "Korealaiset juhlivat uutta vuotta kahdesti – aurinko- ja kuukalenterin mukaan.",
    vi: "Người Hàn đón năm mới hai lần — theo dương lịch và âm lịch.",
    pl: "Koreańczycy obchodzą Nowy Rok dwa razy — według kalendarza słonecznego i księżycowego.",
  },
  {
    en: "Korea has a national holiday just for its alphabet, Hangul — October 9.",
    fr: "La Corée a un jour férié rien que pour son alphabet, le hangeul : le 9 octobre.",
    de: "Korea hat einen eigenen Feiertag für sein Alphabet Hangeul – den 9. Oktober.",
    es: "Corea tiene un día festivo solo para su alfabeto, el hangul: el 9 de octubre.",
    ja: "韓国には文字をたたえる祝日があります。10月9日の「ハングルの日」です。",
    tr: "Kore'nin sadece alfabesi Hangıl için bir resmi tatili var: 9 Ekim.",
    pt: "A Coreia tem um feriado nacional só para o seu alfabeto, o hangul: 9 de outubro.",
    sv: "Korea har en nationell helgdag bara för sitt alfabet hangul – den 9 oktober.",
    da: "Korea har en national helligdag kun for sit alfabet, hangul – den 9. oktober.",
    nl: "Korea heeft een nationale feestdag alleen voor zijn alfabet, het hangul: 9 oktober.",
    id: "Korea punya hari libur nasional khusus untuk alfabetnya, Hangul — 9 Oktober.",
    ru: "В Корее есть государственный праздник в честь своего алфавита хангыль — 9 октября.",
    no: "Korea har en nasjonal helligdag bare for alfabetet sitt, hangul – 9. oktober.",
    fi: "Korealla on kansallinen vapaapäivä pelkästään sen aakkosille, hangulille – 9. lokakuuta.",
    vi: "Hàn Quốc có hẳn một ngày lễ dành cho bảng chữ cái Hangul — ngày 9/10.",
    pl: "Korea ma święto państwowe poświęcone tylko swojemu alfabetowi, hangul — 9 października.",
  },
  {
    en: "During the English listening test of Korea's college entrance exam, flights are rescheduled so planes don't disturb students.",
    fr: "Pendant l'épreuve d'écoute d'anglais du concours d'entrée à l'université, les vols sont décalés pour ne pas déranger les élèves.",
    de: "Während des englischen Hörverstehens der koreanischen Uni-Aufnahmeprüfung werden Flüge verschoben, damit kein Flugzeug stört.",
    es: "Durante la prueba auditiva de inglés del examen de acceso a la universidad, se reprograman los vuelos para no molestar a los estudiantes.",
    ja: "韓国の大学入試の英語リスニング中は、受験生の邪魔にならないよう飛行機の離着陸が調整されます。",
    tr: "Kore'deki üniversite sınavının İngilizce dinleme bölümünde, öğrenciler rahatsız olmasın diye uçuşlar yeniden planlanır.",
    pt: "Durante a prova de áudio de inglês do vestibular coreano, os voos são remarcados para não atrapalhar os alunos.",
    sv: "Under engelska hörförståelsen i Koreas högskoleprov flyttas flygen så att planen inte stör eleverna.",
    da: "Under den engelske lytteprøve ved Koreas universitetsoptagelse flyttes fly, så de ikke forstyrrer eleverne.",
    nl: "Tijdens het Engelse luistergedeelte van het Koreaanse toelatingsexamen worden vluchten verschoven zodat vliegtuigen niet storen.",
    id: "Saat tes mendengarkan bahasa Inggris dalam ujian masuk universitas Korea, jadwal penerbangan diubah agar tidak mengganggu siswa.",
    ru: "Во время аудирования по английскому на корейском вступительном экзамене в вузы рейсы переносят, чтобы самолёты не мешали.",
    no: "Under engelsk lytteprøve på Koreas opptaksprøve til universitetet flyttes flyavganger så flyene ikke forstyrrer elevene.",
    fi: "Korean yliopistojen pääsykokeen englannin kuuntelun ajaksi lentoja siirretään, jotta koneet eivät häiritse.",
    vi: "Trong phần nghe tiếng Anh của kỳ thi đại học ở Hàn, các chuyến bay được điều chỉnh để không làm phiền thí sinh.",
    pl: "Podczas części ze słuchania po angielsku na koreańskim egzaminie na studia loty są przesuwane, by samoloty nie przeszkadzały.",
  },
  {
    en: "Jeju Island's haenyeo are women divers who gather seafood without oxygen tanks.",
    fr: "Sur l'île de Jeju, les haenyeo sont des plongeuses qui pêchent les fruits de mer sans bouteille d'oxygène.",
    de: "Die Haenyeo auf Jeju sind Taucherinnen, die ohne Sauerstoffflasche Meeresfrüchte sammeln.",
    es: "En la isla de Jeju, las haenyeo son buceadoras que recogen marisco sin tanques de oxígeno.",
    ja: "済州島の「海女（ヘニョ）」は、酸素ボンベを使わずに海産物を採る女性ダイバーです。",
    tr: "Jeju Adası'ndaki haenyeo'lar, oksijen tüpü olmadan deniz ürünü toplayan kadın dalgıçlardır.",
    pt: "Na ilha de Jeju, as haenyeo são mergulhadoras que colhem frutos do mar sem cilindro de oxigênio.",
    sv: "På Jejuön finns haenyeo – kvinnliga dykare som samlar skaldjur utan syrgastuber.",
    da: "På Jeju-øen findes haenyeo – kvindelige dykkere, der samler skaldyr uden iltflasker.",
    nl: "Op het eiland Jeju verzamelen de haenyeo, vrouwelijke duikers, zeevruchten zonder zuurstoftank.",
    id: "Di Pulau Jeju ada haenyeo, para penyelam perempuan yang mengumpulkan hasil laut tanpa tabung oksigen.",
    ru: "На острове Чеджу живут хэнё — женщины-ныряльщицы, которые добывают морепродукты без кислородных баллонов.",
    no: "På Jeju-øya finnes haenyeo – kvinnelige dykkere som henter sjømat uten oksygenflasker.",
    fi: "Jejun saarella haenyeot ovat naissukeltajia, jotka keräävät mereneläviä ilman happipulloja.",
    vi: "Ở đảo Jeju có các haenyeo — những nữ thợ lặn bắt hải sản mà không cần bình dưỡng khí.",
    pl: "Na wyspie Jeju żyją haenyeo — nurkujące kobiety, które zbierają owoce morza bez butli z tlenem.",
  },
  {
    en: "Some Korean food waste bins weigh your scraps and charge you by weight.",
    fr: "Certaines poubelles coréennes pour déchets alimentaires pèsent vos restes et vous facturent au poids.",
    de: "Manche koreanische Biomülltonnen wiegen deine Essensreste und berechnen nach Gewicht.",
    es: "Algunos contenedores coreanos de restos de comida pesan tus desperdicios y cobran por peso.",
    ja: "韓国には、生ごみの重さを量って料金を請求するごみ箱があります。",
    tr: "Kore'de bazı yemek atığı kutuları çöpünüzü tartar ve ağırlığa göre ücret alır.",
    pt: "Algumas lixeiras coreanas de restos de comida pesam o lixo e cobram pelo peso.",
    sv: "Vissa koreanska matavfallskärl väger dina matrester och tar betalt efter vikt.",
    da: "Nogle koreanske skraldespande til madaffald vejer dine madrester og tager betaling efter vægt.",
    nl: "Sommige Koreaanse gft-bakken wegen je etensresten en rekenen af per gewicht.",
    id: "Beberapa tempat sampah makanan di Korea menimbang sisa makananmu dan menagih biaya sesuai beratnya.",
    ru: "Некоторые корейские контейнеры для пищевых отходов взвешивают мусор и берут плату по весу.",
    no: "Noen koreanske matavfallsdunker veier matrestene dine og tar betalt etter vekt.",
    fi: "Jotkin korealaiset biojäteastiat punnitsevat ruoantähteet ja laskuttavat painon mukaan.",
    vi: "Một số thùng rác thực phẩm ở Hàn cân rác của bạn và tính phí theo cân nặng.",
    pl: "Niektóre koreańskie pojemniki na odpady spożywcze ważą resztki i naliczają opłatę według wagi.",
  },
  {
    en: "In Korea, asking “Have you eaten?” is a warm way of saying “I care about you.”",
    fr: "En Corée, demander « Tu as mangé ? » est une façon chaleureuse de dire « Je tiens à toi ».",
    de: "In Korea ist „Hast du schon gegessen?“ eine herzliche Art zu sagen: „Du bist mir wichtig.“",
    es: "En Corea, preguntar «¿Ya comiste?» es una forma cariñosa de decir «me importas».",
    ja: "韓国で「ご飯食べた？」と聞くのは、「あなたを気にかけているよ」という温かい気持ちの表れです。",
    tr: "Kore'de “Yemek yedin mi?” diye sormak, “Seni önemsiyorum” demenin sıcak bir yoludur.",
    pt: "Na Coreia, perguntar “Já comeu?” é um jeito carinhoso de dizer “eu me importo com você”.",
    sv: "I Korea är ”Har du ätit?” ett varmt sätt att säga ”Jag bryr mig om dig”.",
    da: "I Korea er “Har du spist?” en varm måde at sige “Jeg holder af dig” på.",
    nl: "In Korea is “Heb je al gegeten?” een warme manier om te zeggen: “Ik geef om je.”",
    id: "Di Korea, bertanya “Sudah makan?” adalah cara hangat untuk bilang “Aku peduli padamu.”",
    ru: "В Корее вопрос «Ты уже поел?» — тёплый способ сказать «Я о тебе забочусь».",
    no: "I Korea er «Har du spist?» en varm måte å si «Jeg bryr meg om deg» på.",
    fi: "Koreassa kysymys ”Oletko jo syönyt?” on lämmin tapa sanoa ”Välitän sinusta”.",
    vi: "Ở Hàn, hỏi “Ăn cơm chưa?” là một cách ấm áp để nói “Mình quan tâm đến bạn”.",
    pl: "W Korei pytanie „Jadłeś już?” to ciepły sposób, by powiedzieć „Zależy mi na tobie”.",
  },
  {
    en: "Most of the games in “Squid Game” are real Korean childhood games.",
    fr: "La plupart des jeux de « Squid Game » sont de vrais jeux d'enfance coréens.",
    de: "Die meisten Spiele aus „Squid Game“ sind echte koreanische Kinderspiele.",
    es: "La mayoría de los juegos de «El juego del calamar» son juegos infantiles coreanos reales.",
    ja: "「イカゲーム」に出てくるゲームのほとんどは、韓国で実際に子どもたちが遊ぶ遊びです。",
    tr: "“Squid Game”deki oyunların çoğu gerçek Kore çocuk oyunlarıdır.",
    pt: "A maioria das brincadeiras de “Round 6” são brincadeiras infantis coreanas de verdade.",
    sv: "De flesta lekarna i ”Squid Game” är riktiga koreanska barnlekar.",
    da: "De fleste lege i “Squid Game” er rigtige koreanske børnelege.",
    nl: "De meeste spellen in “Squid Game” zijn echte Koreaanse kinderspelletjes.",
    id: "Sebagian besar permainan di “Squid Game” adalah permainan masa kecil asli di Korea.",
    ru: "Большинство игр из «Игры в кальмара» — настоящие корейские детские игры.",
    no: "De fleste lekene i «Squid Game» er ekte koreanske barneleker.",
    fi: "Useimmat ”Squid Gamen” peleistä ovat oikeita korealaisia lastenleikkejä.",
    vi: "Hầu hết các trò chơi trong “Trò chơi con mực” là trò chơi tuổi thơ có thật ở Hàn.",
    pl: "Większość gier ze „Squid Game” to prawdziwe koreańskie zabawy z dzieciństwa.",
  },
  {
    en: "Some Korean movie theaters sell dried squid alongside popcorn.",
    fr: "Certains cinémas coréens vendent du calamar séché en plus du pop-corn.",
    de: "In manchen koreanischen Kinos gibt es neben Popcorn auch getrockneten Tintenfisch.",
    es: "Algunos cines coreanos venden calamar seco además de palomitas.",
    ja: "韓国の映画館では、ポップコーンと一緒に干しイカを売っているところもあります。",
    tr: "Bazı Kore sinemalarında patlamış mısırın yanında kurutulmuş kalamar da satılır.",
    pt: "Alguns cinemas coreanos vendem lula seca junto com a pipoca.",
    sv: "Vissa koreanska biografer säljer torkad bläckfisk vid sidan av popcorn.",
    da: "Nogle koreanske biografer sælger tørret blæksprutte ved siden af popcorn.",
    nl: "Sommige Koreaanse bioscopen verkopen naast popcorn ook gedroogde inktvis.",
    id: "Beberapa bioskop di Korea menjual cumi kering selain popcorn.",
    ru: "В некоторых корейских кинотеатрах вместе с попкорном продают сушёного кальмара.",
    no: "Noen koreanske kinoer selger tørket blekksprut ved siden av popkorn.",
    fi: "Joissakin korealaisissa elokuvateattereissa myydään popcornin lisäksi kuivattua kalmaria.",
    vi: "Một số rạp chiếu phim ở Hàn bán mực khô bên cạnh bỏng ngô.",
    pl: "W niektórych koreańskich kinach obok popcornu sprzedaje się suszone kałamarnice.",
  },
  {
    en: "In Korea, people often ask your MBTI type when they first meet you.",
    fr: "En Corée, on demande souvent votre type MBTI dès la première rencontre.",
    de: "In Korea wird man beim Kennenlernen oft nach seinem MBTI-Typ gefragt.",
    es: "En Corea, la gente suele preguntar tu tipo MBTI la primera vez que te conoce.",
    ja: "韓国では、初対面でMBTIを聞かれることがよくあります。",
    tr: "Kore'de insanlar sizinle ilk tanıştıklarında genellikle MBTI tipinizi sorar.",
    pt: "Na Coreia, é comum perguntarem seu tipo de MBTI logo no primeiro encontro.",
    sv: "I Korea frågar folk ofta efter din MBTI-typ när ni träffas första gången.",
    da: "I Korea spørger folk ofte om din MBTI-type, første gang I mødes.",
    nl: "In Korea vragen mensen vaak naar je MBTI-type als ze je voor het eerst ontmoeten.",
    id: "Di Korea, orang sering menanyakan tipe MBTI-mu saat pertama kali bertemu.",
    ru: "В Корее при первой встрече часто спрашивают ваш тип MBTI.",
    no: "I Korea spør folk ofte om MBTI-typen din første gang dere møtes.",
    fi: "Koreassa ihmiset kysyvät usein MBTI-tyyppiäsi jo ensitapaamisella.",
    vi: "Ở Hàn, mọi người thường hỏi MBTI của bạn ngay lần đầu gặp mặt.",
    pl: "W Korei ludzie często pytają o twój typ MBTI już przy pierwszym spotkaniu.",
  },
];

// Every fun fact (all lines but the welcome) starts with this, in the same language.
const DID_YOU_KNOW: Record<Lang, string> = {
  en: "Did you know?",
  fr: "Le saviez-vous ?",
  de: "Wussten Sie schon?",
  es: "¿Lo sabías?",
  ja: "知っていますか？",
  tr: "Biliyor muydunuz?",
  pt: "Você sabia?",
  sv: "Visste du?",
  da: "Vidste du det?",
  nl: "Wist je het?",
  id: "Tahukah kamu?",
  ru: "А вы знали?",
  no: "Visste du?",
  fi: "Tiesitkö?",
  vi: "Bạn có biết?",
  pl: "Czy wiesz?",
};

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
  const fact = LINES[shown.line][lang];
  const text = shown.line === 0 ? fact : `${DID_YOU_KNOW[lang]} ${fact}`;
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
