import type { Language } from "@/i18n/languages";

// Checkout texts for the shipping country found from the address and the fee confirmation.
type ShipText = {
  shipTo: string; detecting: string; enterAddress: string; notFound: string; noShip: string;
  change: string; choose: string; auto: string; agree: string; errAgree: string;
};

const T: Record<Language, ShipText> = {
  en: {
    shipTo: "Shipping to", detecting: "Finding the country from your address…",
    enterAddress: "Enter your address: the country and shipping fee are set automatically.",
    notFound: "We couldn't tell the country from this address. Please choose it.",
    noShip: "We don't ship to {country} yet. Please contact us.",
    change: "Change", choose: "Choose country", auto: "Found from your address",
    agree: "I have checked the shipping fee ({fee}, {country}) and agree to place this order.",
    errAgree: "Please check the shipping fee and tick the box.",
  },
  es: {
    shipTo: "Envío a", detecting: "Buscando el país de tu dirección…",
    enterAddress: "Escribe tu dirección: el país y el envío se calculan solos.",
    notFound: "No pudimos saber el país con esta dirección. Elígelo, por favor.",
    noShip: "Aún no enviamos a {country}. Contáctanos, por favor.",
    change: "Cambiar", choose: "Elegir país", auto: "Según tu dirección",
    agree: "He revisado el costo de envío ({fee}, {country}) y acepto realizar el pedido.",
    errAgree: "Revisa el costo de envío y marca la casilla.",
  },
  de: {
    shipTo: "Versand nach", detecting: "Land wird aus der Adresse ermittelt…",
    enterAddress: "Geben Sie Ihre Adresse ein: Land und Versandkosten werden automatisch gesetzt.",
    notFound: "Das Land konnte aus dieser Adresse nicht ermittelt werden. Bitte wählen Sie es.",
    noShip: "Nach {country} liefern wir noch nicht. Bitte kontaktieren Sie uns.",
    change: "Ändern", choose: "Land wählen", auto: "Aus Ihrer Adresse ermittelt",
    agree: "Ich habe die Versandkosten ({fee}, {country}) geprüft und stimme der Bestellung zu.",
    errAgree: "Bitte prüfen Sie die Versandkosten und setzen Sie das Häkchen.",
  },
  fr: {
    shipTo: "Livraison vers", detecting: "Recherche du pays à partir de l'adresse…",
    enterAddress: "Saisissez votre adresse : le pays et les frais de livraison sont définis automatiquement.",
    notFound: "Impossible de trouver le pays avec cette adresse. Veuillez le choisir.",
    noShip: "Nous ne livrons pas encore en/au {country}. Contactez-nous.",
    change: "Modifier", choose: "Choisir le pays", auto: "Trouvé d'après votre adresse",
    agree: "J'ai vérifié les frais de livraison ({fee}, {country}) et j'accepte de passer la commande.",
    errAgree: "Vérifiez les frais de livraison et cochez la case.",
  },
  pt: {
    shipTo: "Envio para", detecting: "Identificando o país pelo endereço…",
    enterAddress: "Digite seu endereço: o país e o frete são definidos automaticamente.",
    notFound: "Não conseguimos identificar o país por este endereço. Escolha-o, por favor.",
    noShip: "Ainda não enviamos para {country}. Fale conosco.",
    change: "Alterar", choose: "Escolher país", auto: "Identificado pelo endereço",
    agree: "Verifiquei o frete ({fee}, {country}) e concordo em fazer o pedido.",
    errAgree: "Verifique o frete e marque a caixa.",
  },
  it: {
    shipTo: "Spedizione in", detecting: "Ricerca del paese dall'indirizzo…",
    enterAddress: "Inserisci l'indirizzo: paese e spese di spedizione vengono impostati automaticamente.",
    notFound: "Non riusciamo a capire il paese da questo indirizzo. Sceglilo, per favore.",
    noShip: "Non spediamo ancora in {country}. Contattaci.",
    change: "Cambia", choose: "Scegli il paese", auto: "Trovato dal tuo indirizzo",
    agree: "Ho verificato le spese di spedizione ({fee}, {country}) e accetto di effettuare l'ordine.",
    errAgree: "Verifica le spese di spedizione e spunta la casella.",
  },
  ja: {
    shipTo: "お届け先の国", detecting: "住所から国を確認しています…",
    enterAddress: "住所を入力すると、国と送料が自動で設定されます。",
    notFound: "この住所から国を判別できませんでした。国を選択してください。",
    noShip: "{country}への配送はまだ行っていません。お問い合わせください。",
    change: "変更", choose: "国を選択", auto: "住所から自動判別",
    agree: "送料（{fee}・{country}）を確認し、注文に同意します。",
    errAgree: "送料を確認し、チェックを入れてください。",
  },
  zh: {
    shipTo: "配送至", detecting: "正在根据地址识别国家…",
    enterAddress: "输入地址后，国家和运费会自动设置。",
    notFound: "无法从该地址识别国家，请手动选择。",
    noShip: "暂不支持配送至{country}，请联系我们。",
    change: "更改", choose: "选择国家", auto: "根据地址识别",
    agree: "我已确认运费（{fee}，{country}）并同意下单。",
    errAgree: "请确认运费并勾选。",
  },
  sv: {
    shipTo: "Leverans till", detecting: "Hittar landet från din adress…",
    enterAddress: "Fyll i din adress: land och frakt ställs in automatiskt.",
    notFound: "Vi kunde inte avgöra landet från adressen. Välj det, tack.",
    noShip: "Vi skickar inte till {country} ännu. Kontakta oss.",
    change: "Ändra", choose: "Välj land", auto: "Hittat från din adress",
    agree: "Jag har kontrollerat fraktkostnaden ({fee}, {country}) och godkänner beställningen.",
    errAgree: "Kontrollera fraktkostnaden och kryssa i rutan.",
  },
  no: {
    shipTo: "Levering til", detecting: "Finner landet fra adressen din…",
    enterAddress: "Skriv inn adressen din: land og frakt settes automatisk.",
    notFound: "Vi kunne ikke finne landet fra denne adressen. Velg det, takk.",
    noShip: "Vi sender ikke til {country} ennå. Kontakt oss.",
    change: "Endre", choose: "Velg land", auto: "Funnet fra adressen din",
    agree: "Jeg har sjekket fraktkostnaden ({fee}, {country}) og godtar bestillingen.",
    errAgree: "Sjekk fraktkostnaden og huk av i boksen.",
  },
  da: {
    shipTo: "Levering til", detecting: "Finder landet ud fra din adresse…",
    enterAddress: "Indtast din adresse: land og fragt indstilles automatisk.",
    notFound: "Vi kunne ikke finde landet ud fra adressen. Vælg det venligst.",
    noShip: "Vi sender endnu ikke til {country}. Kontakt os.",
    change: "Skift", choose: "Vælg land", auto: "Fundet ud fra din adresse",
    agree: "Jeg har tjekket fragtprisen ({fee}, {country}) og accepterer bestillingen.",
    errAgree: "Tjek fragtprisen og sæt flueben i feltet.",
  },
  ru: {
    shipTo: "Доставка в", detecting: "Определяем страну по адресу…",
    enterAddress: "Введите адрес: страна и стоимость доставки определятся автоматически.",
    notFound: "Не удалось определить страну по этому адресу. Выберите её.",
    noShip: "Пока мы не доставляем в {country}. Свяжитесь с нами.",
    change: "Изменить", choose: "Выбрать страну", auto: "Определено по адресу",
    agree: "Я проверил(а) стоимость доставки ({fee}, {country}) и согласен(на) оформить заказ.",
    errAgree: "Проверьте стоимость доставки и поставьте отметку.",
  },
};

export const shipTexts = (language: Language) => T[language] || T.en;
