import type { Language } from "@/i18n/languages";

// Small SVG flags for the language picker. Drawn as SVG so they look the same on every
// device (emoji flags show as letters on Windows).
const LanguageFlag = ({ lang, className = "h-4 w-6" }: { lang: Language; className?: string }) => {
  const box = `${className} shrink-0 rounded-[3px] ring-1 ring-black/10 overflow-hidden`;
  const nordic = (bg: string, cross: string, inner?: string) => (
    <svg viewBox="0 0 30 20" className={box} aria-hidden="true">
      <rect width="30" height="20" fill={bg} />
      <rect x="8" width="5" height="20" fill={cross} />
      <rect y="7.5" width="30" height="5" fill={cross} />
      {inner && <rect x="9.25" width="2.5" height="20" fill={inner} />}
      {inner && <rect y="8.75" width="30" height="2.5" fill={inner} />}
    </svg>
  );
  const tricolorV = (a: string, b: string, c: string) => (
    <svg viewBox="0 0 30 20" className={box} aria-hidden="true">
      <rect width="10" height="20" fill={a} />
      <rect x="10" width="10" height="20" fill={b} />
      <rect x="20" width="10" height="20" fill={c} />
    </svg>
  );
  const tricolorH = (a: string, b: string, c: string) => (
    <svg viewBox="0 0 30 20" className={box} aria-hidden="true">
      <rect width="30" height="7" fill={a} />
      <rect y="6.66" width="30" height="6.67" fill={b} />
      <rect y="13.33" width="30" height="6.67" fill={c} />
    </svg>
  );
  switch (lang) {
    case "en":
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
    case "de": return tricolorH("#000", "#DD0000", "#FFCE00");
    case "fr": return tricolorV("#002395", "#fff", "#ED2939");
    case "it": return tricolorV("#009246", "#fff", "#CE2B37");
    case "pt":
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
    case "zh":
      return (
        <svg viewBox="0 0 30 20" className={box} aria-hidden="true">
          <rect width="30" height="20" fill="#DE2910" />
          <polygon points="5,2.5 5.9,5.2 8.8,5.2 6.5,6.9 7.3,9.6 5,8 2.7,9.6 3.5,6.9 1.2,5.2 4.1,5.2" fill="#FFDE00" />
          {[[10, 2], [12, 4], [12, 7], [10, 9]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="0.8" fill="#FFDE00" />)}
        </svg>
      );
    case "sv": return nordic("#006AA7", "#FECC00");
    case "no": return nordic("#BA0C2F", "#fff", "#00205B");
    case "da": return nordic("#C8102E", "#fff");
    case "ru": return tricolorH("#fff", "#0039A6", "#D52B1E");
  }
  return null;
};

export default LanguageFlag;
