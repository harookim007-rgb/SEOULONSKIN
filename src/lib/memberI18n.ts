import type { Language } from "@/i18n/languages";

// Texts for the member's phone number (profile, checkout) and the inquiry conversation
// (support chat, entry buttons). Every language has the same keys; {email}, {id}, {time}
// are filled in by the caller.
const en = {
  edit: "Edit", save: "Save", cancel: "Cancel",
  phoneSaved: "Your phone number has been saved.",
  phoneInvalid: "Please enter a valid phone number with the country code (e.g. +82 10 1234 5678).",
  phoneHint: "Include your country code, e.g. +82 10 1234 5678.",
  phoneEmpty: "Not saved yet",
  savePhone: "Save this number to my profile for next time",
  phoneFromProfile: "Filled in from your profile.",
  contactUs: "Contact us", myInquiries: "My inquiries", needHelp: "Questions about this order?",
  replyTo: "We'll reply by email to {email}.",
  noSms: "Replies arrive by email and here. We don't send text messages (SMS).",
  received: "Inquiry {id} received · {time}",
  followUp: "Reply in this inquiry", followUpTo: "Replying to inquiry {id}", followUpPh: "Write a follow-up message...",
  changeTopic: "Change topic", inquiry: "Inquiry", you: "You", waiting: "We'll reply soon",
};
export type MemberTexts = typeof en;

const texts: Record<Language, MemberTexts> = {
  en,
  es: {
    edit: "Editar", save: "Guardar", cancel: "Cancelar",
    phoneSaved: "Tu número de teléfono se ha guardado.",
    phoneInvalid: "Introduce un número válido con el prefijo del país (p. ej. +34 612 345 678).",
    phoneHint: "Incluye el prefijo del país, p. ej. +34 612 345 678.",
    phoneEmpty: "Aún no guardado",
    savePhone: "Guardar este número en mi perfil para la próxima vez",
    phoneFromProfile: "Completado desde tu perfil.",
    contactUs: "Contáctanos", myInquiries: "Mis consultas", needHelp: "¿Dudas sobre este pedido?",
    replyTo: "Te responderemos por correo a {email}.",
    noSms: "Las respuestas llegan por correo y aquí. No enviamos mensajes de texto (SMS).",
    received: "Consulta {id} recibida · {time}",
    followUp: "Responder en esta consulta", followUpTo: "Respondiendo a la consulta {id}", followUpPh: "Escribe un mensaje de seguimiento...",
    changeTopic: "Cambiar tema", inquiry: "Consulta", you: "Tú", waiting: "Responderemos pronto",
  },
  de: {
    edit: "Bearbeiten", save: "Speichern", cancel: "Abbrechen",
    phoneSaved: "Deine Telefonnummer wurde gespeichert.",
    phoneInvalid: "Bitte gib eine gültige Nummer mit Ländervorwahl ein (z. B. +49 151 2345 6789).",
    phoneHint: "Mit Ländervorwahl, z. B. +49 151 2345 6789.",
    phoneEmpty: "Noch nicht gespeichert",
    savePhone: "Diese Nummer für das nächste Mal in meinem Profil speichern",
    phoneFromProfile: "Aus deinem Profil übernommen.",
    contactUs: "Kontakt", myInquiries: "Meine Anfragen", needHelp: "Fragen zu dieser Bestellung?",
    replyTo: "Wir antworten per E-Mail an {email}.",
    noSms: "Antworten kommen per E-Mail und hier. Wir versenden keine SMS.",
    received: "Anfrage {id} eingegangen · {time}",
    followUp: "In dieser Anfrage antworten", followUpTo: "Antwort auf Anfrage {id}", followUpPh: "Nachricht ergänzen...",
    changeTopic: "Thema ändern", inquiry: "Anfrage", you: "Du", waiting: "Wir antworten bald",
  },
  fr: {
    edit: "Modifier", save: "Enregistrer", cancel: "Annuler",
    phoneSaved: "Votre numéro de téléphone a été enregistré.",
    phoneInvalid: "Saisissez un numéro valide avec l'indicatif du pays (ex. +33 6 12 34 56 78).",
    phoneHint: "Avec l'indicatif du pays, ex. +33 6 12 34 56 78.",
    phoneEmpty: "Pas encore enregistré",
    savePhone: "Enregistrer ce numéro dans mon profil pour la prochaine fois",
    phoneFromProfile: "Repris de votre profil.",
    contactUs: "Nous contacter", myInquiries: "Mes demandes", needHelp: "Une question sur cette commande ?",
    replyTo: "Nous vous répondrons par e-mail à {email}.",
    noSms: "Les réponses arrivent par e-mail et ici. Nous n'envoyons pas de SMS.",
    received: "Demande {id} reçue · {time}",
    followUp: "Répondre dans cette demande", followUpTo: "Réponse à la demande {id}", followUpPh: "Écrivez un message de suivi...",
    changeTopic: "Changer de sujet", inquiry: "Demande", you: "Vous", waiting: "Nous répondons bientôt",
  },
  pt: {
    edit: "Editar", save: "Salvar", cancel: "Cancelar",
    phoneSaved: "Seu número de telefone foi salvo.",
    phoneInvalid: "Digite um número válido com o código do país (ex. +55 11 91234 5678).",
    phoneHint: "Inclua o código do país, ex. +55 11 91234 5678.",
    phoneEmpty: "Ainda não salvo",
    savePhone: "Salvar este número no meu perfil para a próxima vez",
    phoneFromProfile: "Preenchido a partir do seu perfil.",
    contactUs: "Fale conosco", myInquiries: "Minhas mensagens", needHelp: "Dúvidas sobre este pedido?",
    replyTo: "Responderemos por e-mail para {email}.",
    noSms: "As respostas chegam por e-mail e aqui. Não enviamos mensagens de texto (SMS).",
    received: "Mensagem {id} recebida · {time}",
    followUp: "Responder nesta conversa", followUpTo: "Respondendo à mensagem {id}", followUpPh: "Escreva uma mensagem complementar...",
    changeTopic: "Mudar assunto", inquiry: "Mensagem", you: "Você", waiting: "Responderemos em breve",
  },
  it: {
    edit: "Modifica", save: "Salva", cancel: "Annulla",
    phoneSaved: "Il tuo numero di telefono è stato salvato.",
    phoneInvalid: "Inserisci un numero valido con il prefisso internazionale (es. +39 312 345 6789).",
    phoneHint: "Includi il prefisso internazionale, es. +39 312 345 6789.",
    phoneEmpty: "Non ancora salvato",
    savePhone: "Salva questo numero nel mio profilo per la prossima volta",
    phoneFromProfile: "Inserito dal tuo profilo.",
    contactUs: "Contattaci", myInquiries: "Le mie richieste", needHelp: "Domande su questo ordine?",
    replyTo: "Ti risponderemo via email a {email}.",
    noSms: "Le risposte arrivano via email e qui. Non inviamo SMS.",
    received: "Richiesta {id} ricevuta · {time}",
    followUp: "Rispondi in questa richiesta", followUpTo: "Risposta alla richiesta {id}", followUpPh: "Scrivi un messaggio di seguito...",
    changeTopic: "Cambia argomento", inquiry: "Richiesta", you: "Tu", waiting: "Ti risponderemo presto",
  },
  ja: {
    edit: "編集", save: "保存", cancel: "キャンセル",
    phoneSaved: "電話番号を保存しました。",
    phoneInvalid: "国番号付きの正しい電話番号を入力してください（例：+81 90 1234 5678）。",
    phoneHint: "国番号を含めて入力してください（例：+81 90 1234 5678）。",
    phoneEmpty: "未登録",
    savePhone: "次回のためにこの番号をプロフィールに保存する",
    phoneFromProfile: "プロフィールから入力しました。",
    contactUs: "お問い合わせ", myInquiries: "お問い合わせ履歴", needHelp: "このご注文についてのご質問",
    replyTo: "{email} 宛てにメールでご返信します。",
    noSms: "返信はメールとこの画面に届きます。SMS（ショートメッセージ）は送信していません。",
    received: "お問い合わせ {id} を受け付けました · {time}",
    followUp: "このお問い合わせに返信", followUpTo: "お問い合わせ {id} への返信", followUpPh: "追加のメッセージを入力...",
    changeTopic: "種類を変更", inquiry: "お問い合わせ", you: "あなた", waiting: "まもなくご返信します",
  },
  zh: {
    edit: "编辑", save: "保存", cancel: "取消",
    phoneSaved: "已保存您的电话号码。",
    phoneInvalid: "请输入带国家区号的有效电话号码（例如 +86 138 0013 8000）。",
    phoneHint: "请包含国家区号，例如 +86 138 0013 8000。",
    phoneEmpty: "尚未保存",
    savePhone: "将此号码保存到我的资料，下次自动填写",
    phoneFromProfile: "已从您的资料中填写。",
    contactUs: "联系我们", myInquiries: "我的咨询", needHelp: "对此订单有疑问？",
    replyTo: "我们将通过邮件回复至 {email}。",
    noSms: "回复会通过邮件发送，并显示在这里。我们不发送短信（SMS）。",
    received: "已收到咨询 {id} · {time}",
    followUp: "在此咨询中回复", followUpTo: "回复咨询 {id}", followUpPh: "输入补充信息...",
    changeTopic: "更改类型", inquiry: "咨询", you: "您", waiting: "我们会尽快回复",
  },
  sv: {
    edit: "Ändra", save: "Spara", cancel: "Avbryt",
    phoneSaved: "Ditt telefonnummer har sparats.",
    phoneInvalid: "Ange ett giltigt nummer med landsnummer (t.ex. +46 70 123 45 67).",
    phoneHint: "Ange landsnummer, t.ex. +46 70 123 45 67.",
    phoneEmpty: "Inte sparat än",
    savePhone: "Spara numret i min profil till nästa gång",
    phoneFromProfile: "Hämtat från din profil.",
    contactUs: "Kontakta oss", myInquiries: "Mina frågor", needHelp: "Frågor om den här beställningen?",
    replyTo: "Vi svarar via e-post till {email}.",
    noSms: "Svar kommer via e-post och här. Vi skickar inga sms.",
    received: "Fråga {id} mottagen · {time}",
    followUp: "Svara i den här frågan", followUpTo: "Svar på fråga {id}", followUpPh: "Skriv ett tillägg...",
    changeTopic: "Byt ämne", inquiry: "Fråga", you: "Du", waiting: "Vi svarar snart",
  },
  no: {
    edit: "Endre", save: "Lagre", cancel: "Avbryt",
    phoneSaved: "Telefonnummeret ditt er lagret.",
    phoneInvalid: "Skriv inn et gyldig nummer med landskode (f.eks. +47 412 34 567).",
    phoneHint: "Ta med landskode, f.eks. +47 412 34 567.",
    phoneEmpty: "Ikke lagret ennå",
    savePhone: "Lagre nummeret i profilen min til neste gang",
    phoneFromProfile: "Hentet fra profilen din.",
    contactUs: "Kontakt oss", myInquiries: "Mine henvendelser", needHelp: "Spørsmål om denne bestillingen?",
    replyTo: "Vi svarer på e-post til {email}.",
    noSms: "Svar kommer på e-post og her. Vi sender ikke SMS.",
    received: "Henvendelse {id} mottatt · {time}",
    followUp: "Svar i denne henvendelsen", followUpTo: "Svar på henvendelse {id}", followUpPh: "Skriv en oppfølging...",
    changeTopic: "Bytt emne", inquiry: "Henvendelse", you: "Du", waiting: "Vi svarer snart",
  },
  da: {
    edit: "Ret", save: "Gem", cancel: "Annuller",
    phoneSaved: "Dit telefonnummer er gemt.",
    phoneInvalid: "Indtast et gyldigt nummer med landekode (f.eks. +45 20 12 34 56).",
    phoneHint: "Medtag landekode, f.eks. +45 20 12 34 56.",
    phoneEmpty: "Ikke gemt endnu",
    savePhone: "Gem nummeret i min profil til næste gang",
    phoneFromProfile: "Hentet fra din profil.",
    contactUs: "Kontakt os", myInquiries: "Mine henvendelser", needHelp: "Spørgsmål om denne bestilling?",
    replyTo: "Vi svarer på e-mail til {email}.",
    noSms: "Svar kommer på e-mail og her. Vi sender ikke sms.",
    received: "Henvendelse {id} modtaget · {time}",
    followUp: "Svar i denne henvendelse", followUpTo: "Svar på henvendelse {id}", followUpPh: "Skriv en opfølgning...",
    changeTopic: "Skift emne", inquiry: "Henvendelse", you: "Dig", waiting: "Vi svarer snart",
  },
  ru: {
    edit: "Изменить", save: "Сохранить", cancel: "Отмена",
    phoneSaved: "Номер телефона сохранён.",
    phoneInvalid: "Введите корректный номер с кодом страны (например, +7 912 345 67 89).",
    phoneHint: "Укажите код страны, например +7 912 345 67 89.",
    phoneEmpty: "Ещё не сохранён",
    savePhone: "Сохранить номер в профиле на следующий раз",
    phoneFromProfile: "Взято из вашего профиля.",
    contactUs: "Связаться с нами", myInquiries: "Мои обращения", needHelp: "Вопросы по этому заказу?",
    replyTo: "Мы ответим по эл. почте на {email}.",
    noSms: "Ответы приходят на эл. почту и сюда. SMS мы не отправляем.",
    received: "Обращение {id} принято · {time}",
    followUp: "Ответить в этом обращении", followUpTo: "Ответ на обращение {id}", followUpPh: "Напишите дополнение...",
    changeTopic: "Сменить тему", inquiry: "Обращение", you: "Вы", waiting: "Скоро ответим",
  },
};

export const memberTexts = (language: Language): MemberTexts => texts[language] || en;

/** Fills {name} placeholders. */
export const fill = (text: string, values: Record<string, string>) =>
  text.replace(/\{(\w+)\}/g, (m, k) => (k in values ? values[k] : m));

/** A phone number we can call or text: 7–15 digits, optional leading +, spaces, dashes, dots, brackets. */
export const isValidPhone = (v: string) => {
  const t = v.trim();
  if (!/^\+?[\d\s().-]+$/.test(t)) return false;
  const digits = t.replace(/\D/g, "").length;
  return digits >= 7 && digits <= 15;
};

/** Opens the support chat from anywhere (cart, My Page, contact page). */
export const OPEN_SUPPORT_EVENT = "open-support";
export const openSupport = (tab: "new" | "history" = "new", orderId?: string) =>
  window.dispatchEvent(new CustomEvent(OPEN_SUPPORT_EVENT, { detail: { tab, orderId } }));
