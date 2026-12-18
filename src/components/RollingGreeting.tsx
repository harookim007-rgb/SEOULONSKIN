import { useEffect, useState } from "react";

// The top bar: one short line at a time — a welcome or a fun fact about Seoul and Korea —
// in a random language with its flag. Only languages written in the Latin alphabet are
// used, so every line shows in the same typeface (the site's body font); flags are drawn
// as small SVGs so they look the same on every device (emoji flags show as letters on Windows).

type Lang = "en" | "es" | "fr" | "de" | "it" | "pt" | "vi" | "id";
const LANGS: Lang[] = ["en", "es", "fr", "de", "it", "pt", "vi", "id"];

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
    case "it":
      return (
        <svg viewBox="0 0 30 20" className={box} aria-hidden="true">
          <rect width="10" height="20" fill="#009246" />
          <rect x="10" width="10" height="20" fill="#fff" />
          <rect x="20" width="10" height="20" fill="#CE2B37" />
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
    it: "Siamo SEOUL ON SKIN. Scopri la cosmetica coreana a prezzi convenienti.",
    pt: "Somos a SEOUL ON SKIN. Aproveite cosméticos coreanos a preços acessíveis.",
    vi: "Đây là SEOUL ON SKIN – mỹ phẩm Hàn Quốc với giá phải chăng.",
    id: "Ini SEOUL ON SKIN. Nikmati kosmetik Korea dengan harga terjangkau.",
  },
  // Seoul
  {
    en: "Did you know that Seoul is surrounded by mountains?",
    es: "¿Sabías que Seúl está rodeada de montañas?",
    fr: "Saviez-vous que Séoul est entourée de montagnes ?",
    de: "Wusstest du, dass Seoul von Bergen umgeben ist?",
    it: "Lo sapevi che Seul è circondata dalle montagne?",
    pt: "Você sabia que Seul é cercada por montanhas?",
    vi: "Bạn có biết Seoul được bao quanh bởi núi non?",
    id: "Tahukah kamu bahwa Seoul dikelilingi pegunungan?",
  },
  {
    en: "You can go hiking without even leaving Seoul.",
    es: "Puedes hacer senderismo sin salir de Seúl.",
    fr: "On peut faire de la randonnée sans quitter Séoul.",
    de: "Man kann wandern gehen, ohne Seoul zu verlassen.",
    it: "Puoi fare trekking senza nemmeno uscire da Seul.",
    pt: "Dá para fazer trilha sem nem sair de Seul.",
    vi: "Bạn có thể leo núi mà không cần rời khỏi Seoul.",
    id: "Kamu bisa mendaki gunung tanpa keluar dari Seoul.",
  },
  {
    en: "Seoul has a really convenient public transportation system.",
    es: "Seúl tiene un transporte público muy cómodo.",
    fr: "Séoul a un réseau de transports en commun très pratique.",
    de: "Seoul hat ein sehr praktisches öffentliches Verkehrsnetz.",
    it: "Seul ha un sistema di trasporti pubblici davvero comodo.",
    pt: "Seul tem um transporte público muito prático.",
    vi: "Seoul có hệ thống giao thông công cộng rất tiện lợi.",
    id: "Seoul punya transportasi umum yang sangat praktis.",
  },
  {
    en: "In Seoul, there are convenience stores almost everywhere.",
    es: "En Seúl hay tiendas de conveniencia casi en cada esquina.",
    fr: "À Séoul, il y a des supérettes presque à chaque coin de rue.",
    de: "In Seoul gibt es fast überall einen Convenience Store.",
    it: "A Seul ci sono minimarket quasi ovunque.",
    pt: "Em Seul há lojas de conveniência em quase todo lugar.",
    vi: "Ở Seoul, cửa hàng tiện lợi có ở gần như khắp mọi nơi.",
    id: "Di Seoul, minimarket ada hampir di mana-mana.",
  },
  {
    en: "You can even get food delivered to a park along the Han River.",
    es: "Incluso puedes pedir comida a domicilio en los parques del río Han.",
    fr: "On peut même se faire livrer à manger dans les parcs au bord du fleuve Han.",
    de: "Man kann sich sogar Essen in die Parks am Han-Fluss liefern lassen.",
    it: "Puoi persino farti consegnare il cibo nei parchi lungo il fiume Han.",
    pt: "Dá até para pedir delivery nos parques à beira do rio Han.",
    vi: "Bạn thậm chí có thể gọi đồ ăn giao đến công viên ven sông Hàn.",
    id: "Kamu bahkan bisa pesan antar makanan ke taman di tepi Sungai Han.",
  },
  {
    en: "Seoul mixes traditional palaces with modern skyscrapers.",
    es: "En Seúl conviven palacios tradicionales y rascacielos modernos.",
    fr: "À Séoul, palais traditionnels et gratte-ciel modernes se côtoient.",
    de: "In Seoul stehen traditionelle Paläste neben modernen Wolkenkratzern.",
    it: "A Seul palazzi tradizionali e grattacieli moderni convivono.",
    pt: "Em Seul, palácios tradicionais convivem com arranha-céus modernos.",
    vi: "Ở Seoul, cung điện truyền thống và nhà chọc trời hiện đại cùng tồn tại.",
    id: "Di Seoul, istana tradisional berdampingan dengan gedung pencakar langit modern.",
  },
  {
    en: "Some cafés in Seoul are open 24 hours a day.",
    es: "Algunas cafeterías de Seúl abren las 24 horas.",
    fr: "Certains cafés de Séoul sont ouverts 24 h/24.",
    de: "Manche Cafés in Seoul haben rund um die Uhr geöffnet.",
    it: "Alcuni caffè di Seul sono aperti 24 ore su 24.",
    pt: "Alguns cafés de Seul ficam abertos 24 horas.",
    vi: "Một số quán cà phê ở Seoul mở cửa 24/24.",
    id: "Beberapa kafe di Seoul buka 24 jam.",
  },
  {
    en: "Seoul feels like a completely different city at night.",
    es: "De noche, Seúl parece una ciudad completamente distinta.",
    fr: "La nuit, Séoul ressemble à une tout autre ville.",
    de: "Nachts wirkt Seoul wie eine ganz andere Stadt.",
    it: "Di notte Seul sembra una città completamente diversa.",
    pt: "À noite, Seul parece uma cidade completamente diferente.",
    vi: "Về đêm, Seoul như một thành phố hoàn toàn khác.",
    id: "Di malam hari, Seoul terasa seperti kota yang sama sekali berbeda.",
  },
  {
    en: "Seoul has been Korea's capital for more than 600 years.",
    es: "Seúl es la capital de Corea desde hace más de 600 años.",
    fr: "Séoul est la capitale de la Corée depuis plus de 600 ans.",
    de: "Seoul ist seit über 600 Jahren die Hauptstadt Koreas.",
    it: "Seul è la capitale della Corea da oltre 600 anni.",
    pt: "Seul é a capital da Coreia há mais de 600 anos.",
    vi: "Seoul đã là thủ đô của Hàn Quốc hơn 600 năm.",
    id: "Seoul sudah menjadi ibu kota Korea selama lebih dari 600 tahun.",
  },
  {
    en: "Namsan Tower offers one of the best night views of Seoul.",
    es: "La Torre Namsan ofrece una de las mejores vistas nocturnas de Seúl.",
    fr: "La tour Namsan offre l'une des plus belles vues de Séoul la nuit.",
    de: "Der Namsan-Turm bietet einen der schönsten Nachtblicke auf Seoul.",
    it: "La Namsan Tower offre una delle viste notturne più belle di Seul.",
    pt: "A Torre Namsan tem uma das vistas noturnas mais bonitas de Seul.",
    vi: "Tháp Namsan là một trong những nơi ngắm Seoul về đêm đẹp nhất.",
    id: "Menara Namsan menawarkan salah satu pemandangan malam terbaik di Seoul.",
  },
  {
    en: "Bukchon Hanok Village keeps hundreds of traditional Korean houses.",
    es: "El pueblo de Bukchon Hanok conserva cientos de casas tradicionales coreanas.",
    fr: "Le village de Bukchon Hanok abrite des centaines de maisons traditionnelles.",
    de: "Im Bukchon Hanok Village stehen Hunderte traditionelle koreanische Häuser.",
    it: "Il villaggio di Bukchon Hanok conserva centinaia di case tradizionali coreane.",
    pt: "A vila Bukchon Hanok preserva centenas de casas tradicionais coreanas.",
    vi: "Làng Bukchon Hanok còn lưu giữ hàng trăm ngôi nhà truyền thống của Hàn Quốc.",
    id: "Desa Bukchon Hanok masih menyimpan ratusan rumah tradisional Korea.",
  },
  // Korean culture
  {
    en: "Koreans usually take off their shoes before entering a home.",
    es: "En Corea se suelen quitar los zapatos antes de entrar en una casa.",
    fr: "En Corée, on enlève généralement ses chaussures avant d'entrer chez quelqu'un.",
    de: "In Korea zieht man vor dem Betreten einer Wohnung meist die Schuhe aus.",
    it: "In Corea di solito ci si toglie le scarpe prima di entrare in casa.",
    pt: "Na Coreia, as pessoas costumam tirar os sapatos antes de entrar em casa.",
    vi: "Người Hàn thường cởi giày trước khi vào nhà người khác.",
    id: "Orang Korea biasanya melepas sepatu sebelum masuk ke rumah orang.",
  },
  {
    en: "Many Korean restaurants serve side dishes for free.",
    es: "Muchos restaurantes coreanos sirven guarniciones gratis.",
    fr: "Beaucoup de restaurants coréens offrent les accompagnements.",
    de: "Viele koreanische Restaurants servieren Beilagen gratis.",
    it: "Molti ristoranti coreani servono i contorni gratis.",
    pt: "Muitos restaurantes coreanos servem acompanhamentos de graça.",
    vi: "Nhiều nhà hàng Hàn Quốc phục vụ món ăn kèm miễn phí.",
    id: "Banyak restoran Korea menyajikan lauk pendamping gratis.",
  },
  {
    en: "In Korea, people usually share food at the table.",
    es: "En Corea, la comida se suele compartir en la mesa.",
    fr: "En Corée, on partage généralement les plats à table.",
    de: "In Korea teilt man sich das Essen meist am Tisch.",
    it: "In Corea a tavola di solito si condivide il cibo.",
    pt: "Na Coreia, é comum dividir a comida na mesa.",
    vi: "Ở Hàn Quốc, mọi người thường ăn chung các món trên bàn.",
    id: "Di Korea, orang biasanya berbagi makanan di meja.",
  },
  {
    en: "Korea has a strong food delivery culture.",
    es: "Corea tiene una gran cultura de comida a domicilio.",
    fr: "La Corée a une vraie culture de la livraison de repas.",
    de: "Korea hat eine ausgeprägte Lieferkultur für Essen.",
    it: "La Corea ha una forte cultura del cibo a domicilio.",
    pt: "A Coreia tem uma forte cultura de delivery.",
    vi: "Hàn Quốc có văn hóa giao đồ ăn rất phát triển.",
    id: "Korea punya budaya pesan antar makanan yang kuat.",
  },
  {
    en: "Many Korean apartments have heated floors.",
    es: "Muchos pisos coreanos tienen suelo radiante.",
    fr: "Beaucoup d'appartements coréens ont un plancher chauffant.",
    de: "Viele koreanische Wohnungen haben Fußbodenheizung.",
    it: "Molti appartamenti coreani hanno il riscaldamento a pavimento.",
    pt: "Muitos apartamentos coreanos têm piso aquecido.",
    vi: "Nhiều căn hộ ở Hàn Quốc có sàn sưởi.",
    id: "Banyak apartemen di Korea punya lantai berpemanas.",
  },
  {
    en: "In Korea, age can shape how people speak to each other.",
    es: "En Corea, la edad influye en cómo se habla la gente.",
    fr: "En Corée, l'âge influence la façon dont on se parle.",
    de: "In Korea beeinflusst das Alter, wie man miteinander spricht.",
    it: "In Corea l'età influenza il modo in cui ci si parla.",
    pt: "Na Coreia, a idade influencia a forma como as pessoas se falam.",
    vi: "Ở Hàn Quốc, tuổi tác ảnh hưởng đến cách mọi người xưng hô với nhau.",
    id: "Di Korea, usia memengaruhi cara orang berbicara satu sama lain.",
  },
  {
    en: "Korean summers are humid, and winters can be freezing.",
    es: "En Corea, los veranos son húmedos y los inviernos, muy fríos.",
    fr: "En Corée, les étés sont humides et les hivers glaciaux.",
    de: "In Korea sind die Sommer schwül und die Winter eisig.",
    it: "In Corea le estati sono umide e gli inverni gelidi.",
    pt: "Na Coreia, o verão é úmido e o inverno pode ser congelante.",
    vi: "Mùa hè ở Hàn Quốc khá oi ẩm, còn mùa đông thì rất lạnh.",
    id: "Musim panas di Korea lembap, dan musim dinginnya bisa sangat dingin.",
  },
  {
    en: "Iced Americanos are popular in Korea even in winter.",
    es: "En Corea, el americano con hielo triunfa incluso en invierno.",
    fr: "En Corée, l'americano glacé est populaire même en hiver.",
    de: "In Korea ist eiskalter Americano sogar im Winter beliebt.",
    it: "In Corea l'americano con ghiaccio va di moda anche d'inverno.",
    pt: "Na Coreia, o americano gelado faz sucesso até no inverno.",
    vi: "Ở Hàn Quốc, Americano đá được ưa chuộng ngay cả vào mùa đông.",
    id: "Di Korea, es Americano tetap populer bahkan di musim dingin.",
  },
  {
    en: "Korea has a “ppalli-ppalli” culture — doing things quickly.",
    es: "En Corea existe la cultura del “ppalli-ppalli”: hacerlo todo rápido.",
    fr: "La Corée a la culture du « ppalli-ppalli » : tout faire vite.",
    de: "In Korea gibt es die „Ppalli-ppalli“-Kultur: alles schnell erledigen.",
    it: "In Corea c'è la cultura del “ppalli-ppalli”: fare tutto in fretta.",
    pt: "A Coreia tem a cultura do “ppalli-ppalli”: fazer tudo rápido.",
    vi: "Hàn Quốc có văn hóa “ppalli-ppalli” – làm gì cũng nhanh.",
    id: "Korea punya budaya “ppalli-ppalli”, yaitu serba cepat.",
  },
  {
    en: "In Korea, it's common for couples to wear matching outfits.",
    es: "En Corea es habitual que las parejas vistan a juego.",
    fr: "En Corée, il est courant que les couples s'habillent de façon assortie.",
    de: "In Korea ist Partnerlook bei Paaren ganz normal.",
    it: "In Corea è comune che le coppie si vestano coordinate.",
    pt: "Na Coreia, é comum casais usarem roupas combinando.",
    vi: "Ở Hàn Quốc, các cặp đôi mặc đồ đôi là chuyện khá phổ biến.",
    id: "Di Korea, pasangan yang memakai baju kembar itu hal biasa.",
  },
  {
    en: "Before eating, Koreans say “jal meokgesseumnida” — “I'll enjoy this meal.”",
    es: "Antes de comer, en Corea se dice “jal meokgesseumnida”: “¡que aproveche!”.",
    fr: "Avant de manger, les Coréens disent « jal meokgesseumnida » : « je vais bien manger ».",
    de: "Vor dem Essen sagt man in Korea „jal meokgesseumnida“ – „Ich werde es genießen“.",
    it: "Prima di mangiare, in Corea si dice “jal meokgesseumnida”: “mangerò con gusto”.",
    pt: "Antes de comer, os coreanos dizem “jal meokgesseumnida”: “vou comer bem”.",
    vi: "Trước bữa ăn, người Hàn nói “jal meokgesseumnida” – “tôi sẽ ăn ngon miệng”.",
    id: "Sebelum makan, orang Korea berkata “jal meokgesseumnida” – “saya akan makan dengan nikmat”.",
  },
  // K-beauty
  {
    en: "Many Koreans wear sunscreen every day, even in winter.",
    es: "Muchos coreanos usan protector solar a diario, incluso en invierno.",
    fr: "Beaucoup de Coréens mettent de la crème solaire tous les jours, même en hiver.",
    de: "Viele Koreaner tragen täglich Sonnencreme – sogar im Winter.",
    it: "Molti coreani mettono la crema solare ogni giorno, anche d'inverno.",
    pt: "Muitos coreanos usam protetor solar todos os dias, até no inverno.",
    vi: "Nhiều người Hàn bôi kem chống nắng mỗi ngày, kể cả mùa đông.",
    id: "Banyak orang Korea memakai tabir surya setiap hari, bahkan di musim dingin.",
  },
  {
    en: "A Korean skincare routine often has several gentle steps.",
    es: "La rutina coreana de cuidado facial suele tener varios pasos suaves.",
    fr: "La routine de soin coréenne comporte souvent plusieurs étapes douces.",
    de: "Koreanische Hautpflege besteht oft aus mehreren sanften Schritten.",
    it: "La skincare coreana prevede spesso diversi passaggi delicati.",
    pt: "A rotina de skincare coreana costuma ter várias etapas suaves.",
    vi: "Quy trình dưỡng da kiểu Hàn thường gồm nhiều bước nhẹ nhàng.",
    id: "Rutinitas skincare Korea biasanya terdiri dari beberapa langkah lembut.",
  },
  {
    en: "Sheet masks became a global favorite thanks to K-beauty.",
    es: "Las mascarillas de tela conquistaron el mundo gracias a la K-beauty.",
    fr: "Les masques en tissu sont devenus incontournables grâce à la K-beauty.",
    de: "Tuchmasken wurden dank K-Beauty weltweit beliebt.",
    it: "Le maschere in tessuto sono diventate amatissime nel mondo grazie al K-beauty.",
    pt: "As máscaras de tecido viraram febre no mundo graças ao K-beauty.",
    vi: "Mặt nạ giấy trở nên phổ biến toàn cầu nhờ K-beauty.",
    id: "Masker wajah lembaran jadi favorit dunia berkat K-beauty.",
  },
];

const SHOW_MS = 5500;
const STORE_KEY = "top-greeting";
type Shown = { line: number; lang: Lang; at: number; recent: number[] };

// Kept in memory (and in sessionStorage for reloads) so that moving to another page
// carries on with the same line and timing instead of starting over.
let current: Shown | null = null;
const load = (): Shown | null => {
  if (current) return current;
  try {
    const s = JSON.parse(sessionStorage.getItem(STORE_KEY) || "null");
    if (s && LINES[s.line] && LANGS.includes(s.lang)) current = s;
  } catch { /* storage blocked: start fresh */ }
  return current;
};
const save = (s: Shown) => {
  current = s;
  try { sessionStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch { /* ignore */ }
  return s;
};
const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

const first = (): Shown => ({ line: 0, lang: pick(LANGS), at: Date.now(), recent: [0] });
// Random language (never the same twice in a row) and a random line not shown recently.
const next = (prev: Shown): Shown => {
  const lang = pick(LANGS.filter(l => l !== prev.lang));
  const fresh = LINES.map((_, i) => i).filter(i => !prev.recent.includes(i));
  const line = pick(fresh.length ? fresh : LINES.map((_, i) => i).filter(i => i !== prev.line));
  return { line, lang, at: Date.now(), recent: [...prev.recent, line].slice(-12) };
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

  const text = LINES[shown.line][shown.lang];
  return (
    <div className="border-b border-border/70 bg-[hsl(var(--secondary-soft))]">
      <div className="mx-auto flex h-10 md:h-9 max-w-[1100px] items-center justify-center px-3">
        <p
          key={shown.at}
          lang={shown.lang}
          className={`${animate ? "greeting-in " : ""}flex min-w-0 items-center justify-center gap-2 text-center font-sans font-medium text-[11.5px] md:text-[13px] leading-snug tracking-[0.01em] text-foreground/80`}
        >
          <Flag lang={shown.lang} />
          <span className="line-clamp-2 md:line-clamp-1">{text}</span>
        </p>
      </div>
    </div>
  );
};

export default RollingGreeting;
