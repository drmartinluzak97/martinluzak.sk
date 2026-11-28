import { PortfolioLocale } from "../types";

/** Live URL of the Inspiration website. */
export const INSPIRATION_URL = "https://inspiration.martinluzak.sk";
export const INSPIRATION_PREVIEW = "/pictures/inspiration-preview.webp";

export interface LocalizedInspirationData {
  badge: string;
  title: string;
  tagline: string;
  description: string;
  featuresTitle: string;
  features: string[];
  techTitle: string;
  teamNote: string;
  builtNote: string;
  previewAlt: string;
  openSiteBtn: string;
  howItWorksBtn: string;
  howItWorksPath: string;
}

export const INSPIRATION_DATA: Record<PortfolioLocale, LocalizedInspirationData> = {
  en: {
    badge: "AI Agents • 2026",
    title: "Inspiration",
    tagline: "A daily quote from a team of AI agents",
    description:
      "Every morning a team of AI agents picks a positive quote from a well-known person, checks where it really comes from, translates it into English and reviews the result. I built it step by step, from a single AI call to several cooperating agents, to learn how to design, steer and measure AI agents.",
    featuresTitle: "What it does:",
    features: [
      "Writer, translator and critic: the critic sends back quotes with doubtful authorship or incomplete translations",
      "Origins checked on Wikiquote, Wikipedia and Quote Investigator, not from the AI's \"memory\"",
      "Reactions ❤️ 💡 🔥 that steer the agent's choice of topics once there is enough data",
      "Morning email in Slovak or English with double opt-in",
      "Shareable quote image and a permanent link for every day",
      "\"How it works\" page with the cost per quote and automated quality tests (evals)",
    ],
    techTitle: "Technologies:",
    teamNote: "Every step the agents take is visible on the website, including what each quote cost.",
    builtNote: "Built in 2026 in collaboration with the AI assistant Claude.",
    previewAlt: "Home page of the Inspiration website with the quote of the day",
    openSiteBtn: "Open the website",
    howItWorksBtn: "How it works",
    howItWorksPath: "/en/how-it-works",
  },
  sk: {
    badge: "AI agenti • 2026",
    title: "Inspiration",
    tagline: "Citát dňa od tímu AI agentov",
    description:
      "Každé ráno tím AI agentov vyberie pozitívny citát známej osobnosti, overí, odkiaľ naozaj pochádza, preloží ho do angličtiny a výsledok skontroluje. Staval som ho po krokoch, od jedného volania AI až po spoluprácu viacerých agentov, aby som sa naučil AI agentov navrhovať, riadiť a merať.",
    featuresTitle: "Čo dokáže:",
    features: [
      "Spisovateľ, prekladateľ a kritik: kritik vráti citát s pochybným autorom alebo neúplným prekladom",
      "Pôvod overený na Wikiquote, Wikipédii a Quote Investigator, nie „z pamäti“ AI",
      "Reakcie ❤️ 💡 🔥, podľa ktorých agent vyberá témy, keď je dosť dát",
      "Ranný email po slovensky alebo anglicky s dvojitým potvrdením odberu",
      "Obrázok citátu na zdieľanie a trvalý odkaz pre každý deň",
      "Stránka „Ako to funguje“ s cenou za citát a automatické testy kvality (evals)",
    ],
    techTitle: "Technológie:",
    teamNote: "Každý krok agentov je na webe viditeľný, vrátane toho, koľko ktorý citát stál.",
    builtNote: "Postavené v roku 2026 v spolupráci s AI asistentom Claude.",
    previewAlt: "Titulná stránka webu Inspiration s citátom dňa",
    openSiteBtn: "Otvoriť web",
    howItWorksBtn: "Ako to funguje",
    howItWorksPath: "/ako-to-funguje",
  },
  de: {
    badge: "KI-Agenten • 2026",
    title: "Inspiration",
    tagline: "Ein Zitat des Tages von einem Team aus KI-Agenten",
    description:
      "Jeden Morgen wählt ein Team aus KI-Agenten ein positives Zitat einer bekannten Persönlichkeit, prüft, woher es wirklich stammt, übersetzt es ins Englische und kontrolliert das Ergebnis. Ich habe es Schritt für Schritt gebaut, von einem einzelnen KI-Aufruf bis zu mehreren zusammenarbeitenden Agenten, um zu lernen, wie man KI-Agenten entwirft, steuert und misst.",
    featuresTitle: "Was es kann:",
    features: [
      "Autor, Übersetzer und Kritiker: Der Kritiker schickt Zitate mit zweifelhafter Urheberschaft oder unvollständiger Übersetzung zurück",
      "Herkunft geprüft auf Wikiquote, Wikipedia und Quote Investigator, nicht aus dem „Gedächtnis“ der KI",
      "Reaktionen ❤️ 💡 🔥, nach denen der Agent die Themen wählt, sobald genug Daten vorliegen",
      "Morgen-E-Mail auf Slowakisch oder Englisch mit Double-Opt-in",
      "Teilbares Zitatbild und ein dauerhafter Link für jeden Tag",
      "Seite „So funktioniert es“ mit den Kosten pro Zitat und automatischen Qualitätstests (Evals)",
    ],
    techTitle: "Technologien:",
    teamNote: "Jeder Schritt der Agenten ist auf der Website sichtbar, auch was jedes Zitat gekostet hat.",
    builtNote: "Entwickelt 2026 in Zusammenarbeit mit dem KI-Assistenten Claude.",
    previewAlt: "Startseite der Website Inspiration mit dem Zitat des Tages",
    openSiteBtn: "Website öffnen",
    howItWorksBtn: "So funktioniert es",
    howItWorksPath: "/en/how-it-works",
  },
  ja: {
    badge: "AIエージェント • 2026",
    title: "Inspiration",
    tagline: "AIエージェントのチームが届ける今日の名言",
    description:
      "毎朝、AIエージェントのチームが著名人の前向きな名言を選び、本当の出典を確認し、英語に翻訳して、結果をチェックします。AIエージェントの設計・制御・評価を学ぶため、1回のAI呼び出しから複数のエージェントの協働まで、段階的に作りました。",
    featuresTitle: "主な機能：",
    features: [
      "ライター・翻訳者・批評家：出典が疑わしい名言や不完全な翻訳は批評家が差し戻します",
      "出典はAIの「記憶」ではなく、Wikiquote・Wikipedia・Quote Investigatorで確認",
      "❤️ 💡 🔥 のリアクション。十分なデータが集まると、エージェントがテーマ選びに活用します",
      "スロバキア語または英語の朝のメール（ダブルオプトイン）",
      "シェア用の名言画像と、日ごとの固定リンク",
      "1件あたりのコストを公開する「仕組み」ページと、品質の自動テスト（evals）",
    ],
    techTitle: "技術：",
    teamNote: "エージェントのすべての手順と、各名言にかかったコストをサイトで確認できます。",
    builtNote: "2026年、AIアシスタントClaudeと共同で制作。",
    previewAlt: "今日の名言を表示したInspirationのトップページ",
    openSiteBtn: "サイトを開く",
    howItWorksBtn: "仕組み",
    howItWorksPath: "/en/how-it-works",
  },
  fr: {
    badge: "Agents IA • 2026",
    title: "Inspiration",
    tagline: "Une citation du jour par une équipe d'agents IA",
    description:
      "Chaque matin, une équipe d'agents IA choisit une citation positive d'une personnalité connue, vérifie sa véritable origine, la traduit en anglais et contrôle le résultat. Je l'ai construit étape par étape, d'un simple appel à l'IA jusqu'à plusieurs agents qui collaborent, pour apprendre à concevoir, piloter et mesurer des agents IA.",
    featuresTitle: "Ce qu'il fait :",
    features: [
      "Rédacteur, traducteur et critique : le critique renvoie les citations à l'auteur douteux ou à la traduction incomplète",
      "Origines vérifiées sur Wikiquote, Wikipédia et Quote Investigator, et non de « mémoire » par l'IA",
      "Réactions ❤️ 💡 🔥 qui orientent le choix des thèmes dès qu'il y a assez de données",
      "E-mail du matin en slovaque ou en anglais avec double confirmation",
      "Image de la citation à partager et lien permanent pour chaque jour",
      "Page « Comment ça marche » avec le coût par citation et des tests de qualité automatiques (evals)",
    ],
    techTitle: "Technologies :",
    teamNote: "Chaque étape des agents est visible sur le site, y compris le coût de chaque citation.",
    builtNote: "Réalisé en 2026 en collaboration avec l'assistant IA Claude.",
    previewAlt: "Page d'accueil du site Inspiration avec la citation du jour",
    openSiteBtn: "Ouvrir le site",
    howItWorksBtn: "Comment ça marche",
    howItWorksPath: "/en/how-it-works",
  },
  ar: {
    badge: "وكلاء ذكاء اصطناعي • 2026",
    title: "Inspiration",
    tagline: "اقتباس اليوم من فريق من وكلاء الذكاء الاصطناعي",
    description:
      "كل صباح يختار فريق من وكلاء الذكاء الاصطناعي اقتباسًا إيجابيًا لشخصية معروفة، ويتحقق من مصدره الحقيقي، ويترجمه إلى الإنجليزية، ثم يراجع النتيجة. بنيته خطوة بخطوة، من استدعاء واحد للذكاء الاصطناعي إلى عدة وكلاء يتعاونون معًا، لأتعلم كيف أصمم وكلاء الذكاء الاصطناعي وأوجههم وأقيس أداءهم.",
    featuresTitle: "ما الذي يقدمه:",
    features: [
      "كاتب ومترجم وناقد: يعيد الناقد الاقتباسات المشكوك في نسبتها أو ذات الترجمة الناقصة",
      "التحقق من المصدر عبر Wikiquote وويكيبيديا وQuote Investigator، لا من «ذاكرة» الذكاء الاصطناعي",
      "تفاعلات ❤️ 💡 🔥 يستخدمها الوكيل لاختيار المواضيع عندما تتوفر بيانات كافية",
      "بريد صباحي بالسلوفاكية أو الإنجليزية مع تأكيد مزدوج للاشتراك",
      "صورة للاقتباس قابلة للمشاركة ورابط دائم لكل يوم",
      "صفحة «كيف يعمل» تعرض تكلفة كل اقتباس، واختبارات جودة آلية (evals)",
    ],
    techTitle: "التقنيات:",
    teamNote: "كل خطوة يقوم بها الوكلاء ظاهرة على الموقع، بما في ذلك تكلفة كل اقتباس.",
    builtNote: "تم تطويره عام 2026 بالتعاون مع مساعد الذكاء الاصطناعي Claude.",
    previewAlt: "الصفحة الرئيسية لموقع Inspiration مع اقتباس اليوم",
    openSiteBtn: "افتح الموقع",
    howItWorksBtn: "كيف يعمل",
    howItWorksPath: "/en/how-it-works",
  },
};
