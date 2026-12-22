import type { Language } from "@/i18n/languages";

// Texts for the saved delivery address (checkout and My Page) and the country picker.
export type AddressText = {
  countryFirst: string; search: string; noResults: string; notShipped: string;
  saveAddr: string; deliverTo: string; savedNote: string; myAddress: string;
  noAddress: string; addrSaved: string; add: string;
};

const T: Record<Language, AddressText> = {
  en: {
    countryFirst: "Choose your country first: the shipping fee is set from it.",
    search: "Search country", noResults: "No country found", notShipped: "Not available yet",
    saveAddr: "Save this address for my next orders", deliverTo: "Deliver to",
    savedNote: "Your saved address", myAddress: "Shipping address",
    noAddress: "No saved address yet. Add it here, or save it with your first order.",
    addrSaved: "Address saved", add: "Add address",
  },
  es: {
    countryFirst: "Elige primero tu país: el envío se calcula a partir de él.",
    search: "Buscar país", noResults: "No se encontró el país", notShipped: "Aún no disponible",
    saveAddr: "Guardar esta dirección para mis próximos pedidos", deliverTo: "Enviar a",
    savedNote: "Tu dirección guardada", myAddress: "Dirección de envío",
    noAddress: "Aún no tienes una dirección guardada. Añádela aquí o guárdala con tu primer pedido.",
    addrSaved: "Dirección guardada", add: "Añadir dirección",
  },
  de: {
    countryFirst: "Wählen Sie zuerst Ihr Land: Danach richten sich die Versandkosten.",
    search: "Land suchen", noResults: "Kein Land gefunden", notShipped: "Noch nicht verfügbar",
    saveAddr: "Diese Adresse für meine nächsten Bestellungen speichern", deliverTo: "Lieferung an",
    savedNote: "Ihre gespeicherte Adresse", myAddress: "Lieferadresse",
    noAddress: "Noch keine Adresse gespeichert. Fügen Sie sie hier hinzu oder speichern Sie sie bei Ihrer ersten Bestellung.",
    addrSaved: "Adresse gespeichert", add: "Adresse hinzufügen",
  },
  fr: {
    countryFirst: "Choisissez d'abord votre pays : les frais de livraison en dépendent.",
    search: "Rechercher un pays", noResults: "Aucun pays trouvé", notShipped: "Pas encore disponible",
    saveAddr: "Enregistrer cette adresse pour mes prochaines commandes", deliverTo: "Livrer à",
    savedNote: "Votre adresse enregistrée", myAddress: "Adresse de livraison",
    noAddress: "Aucune adresse enregistrée. Ajoutez-la ici ou enregistrez-la lors de votre première commande.",
    addrSaved: "Adresse enregistrée", add: "Ajouter une adresse",
  },
  pt: {
    countryFirst: "Escolha primeiro o seu país: o frete é calculado a partir dele.",
    search: "Pesquisar país", noResults: "Nenhum país encontrado", notShipped: "Ainda não disponível",
    saveAddr: "Salvar este endereço para os próximos pedidos", deliverTo: "Entregar para",
    savedNote: "Seu endereço salvo", myAddress: "Endereço de entrega",
    noAddress: "Nenhum endereço salvo ainda. Adicione aqui ou salve no seu primeiro pedido.",
    addrSaved: "Endereço salvo", add: "Adicionar endereço",
  },
  it: {
    countryFirst: "Scegli prima il tuo paese: la spedizione viene calcolata in base a questo.",
    search: "Cerca paese", noResults: "Nessun paese trovato", notShipped: "Non ancora disponibile",
    saveAddr: "Salva questo indirizzo per i prossimi ordini", deliverTo: "Consegna a",
    savedNote: "Il tuo indirizzo salvato", myAddress: "Indirizzo di spedizione",
    noAddress: "Nessun indirizzo salvato. Aggiungilo qui o salvalo con il tuo primo ordine.",
    addrSaved: "Indirizzo salvato", add: "Aggiungi indirizzo",
  },
  ja: {
    countryFirst: "まず国を選んでください。送料は国によって自動で決まります。",
    search: "国を検索", noResults: "該当する国がありません", notShipped: "現在お届け不可",
    saveAddr: "この住所を次回以降の注文用に保存する", deliverTo: "お届け先",
    savedNote: "保存済みの住所", myAddress: "お届け先住所",
    noAddress: "保存された住所はまだありません。ここで追加するか、初回注文時に保存できます。",
    addrSaved: "住所を保存しました", add: "住所を追加",
  },
  zh: {
    countryFirst: "请先选择国家，运费将据此自动计算。",
    search: "搜索国家", noResults: "未找到该国家", notShipped: "暂不配送",
    saveAddr: "保存此地址，用于以后的订单", deliverTo: "收货地址",
    savedNote: "已保存的地址", myAddress: "收货地址",
    noAddress: "还没有保存的地址。可以在这里添加，或在首次下单时保存。",
    addrSaved: "地址已保存", add: "添加地址",
  },
  sv: {
    countryFirst: "Välj land först: fraktkostnaden beräknas utifrån det.",
    search: "Sök land", noResults: "Inget land hittades", notShipped: "Inte tillgängligt än",
    saveAddr: "Spara adressen till mina nästa beställningar", deliverTo: "Leverera till",
    savedNote: "Din sparade adress", myAddress: "Leveransadress",
    noAddress: "Ingen sparad adress än. Lägg till den här eller spara den vid din första beställning.",
    addrSaved: "Adressen har sparats", add: "Lägg till adress",
  },
  no: {
    countryFirst: "Velg land først: fraktprisen beregnes ut fra det.",
    search: "Søk etter land", noResults: "Fant ikke landet", notShipped: "Ikke tilgjengelig ennå",
    saveAddr: "Lagre adressen til mine neste bestillinger", deliverTo: "Lever til",
    savedNote: "Din lagrede adresse", myAddress: "Leveringsadresse",
    noAddress: "Ingen lagret adresse ennå. Legg den til her, eller lagre den ved første bestilling.",
    addrSaved: "Adressen er lagret", add: "Legg til adresse",
  },
  da: {
    countryFirst: "Vælg land først: fragtprisen beregnes ud fra det.",
    search: "Søg efter land", noResults: "Intet land fundet", notShipped: "Ikke tilgængeligt endnu",
    saveAddr: "Gem adressen til mine næste ordrer", deliverTo: "Lever til",
    savedNote: "Din gemte adresse", myAddress: "Leveringsadresse",
    noAddress: "Ingen gemt adresse endnu. Tilføj den her, eller gem den ved din første ordre.",
    addrSaved: "Adressen er gemt", add: "Tilføj adresse",
  },
  ru: {
    countryFirst: "Сначала выберите страну: стоимость доставки зависит от неё.",
    search: "Поиск страны", noResults: "Страна не найдена", notShipped: "Пока недоступно",
    saveAddr: "Сохранить этот адрес для следующих заказов", deliverTo: "Доставить",
    savedNote: "Ваш сохранённый адрес", myAddress: "Адрес доставки",
    noAddress: "Сохранённого адреса пока нет. Добавьте его здесь или сохраните при первом заказе.",
    addrSaved: "Адрес сохранён", add: "Добавить адрес",
  },
};

export const addressTexts = (lang: Language): AddressText => T[lang] || T.en;
