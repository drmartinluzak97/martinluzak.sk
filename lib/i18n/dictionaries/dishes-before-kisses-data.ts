import { PortfolioLocale } from "../types";

/** Live URL of the Dishes Before Kisses web game. */
export const DBK_URL = "https://demo.martinluzak.sk";
export const DBK_PREVIEW = "/pictures/dishes-before-kisses-preview.webp";

export interface LocalizedDbkData {
  badge: string;
  title: string;
  tagline: string;
  description: string;
  featuresTitle: string;
  features: string[];
  techTitle: string;
  gameNote: string;
  builtNote: string;
  previewAlt: string;
  playBtn: string;
}

export const DBK_DATA: Record<PortfolioLocale, LocalizedDbkData> = {
  en: {
    badge: "Web game • 2026",
    title: "Dishes Before Kisses",
    tagline: "A rom-com life sim about sharing one apartment",
    description:
      "Mess leaves a trail of socks, crumbs and joy. Tid loves labels, schedules and Mess. They have just moved in together. You decide who cleans what, plan date nights and handle evening surprises, and try to keep both of them happy for 14 days.",
    featuresTitle: "What's inside:",
    features: [
      "Top-down apartment with five rooms, where Mess and Tid walk around and talk",
      "Every mess is a choice: Mess cleans it, Tid cleans it, or both clean it together",
      "Love, Mess's mood and Tid's calm, with faces that change with the mood",
      "24 funny evening events, a one-week milestone and a finale",
      "7 different endings, including a proposal",
      "Plays in the browser on a computer and on a phone, saves automatically",
    ],
    techTitle: "Technologies:",
    gameNote: "No install, no sign-up: open the link and play.",
    builtNote: "Built in 2026 in collaboration with the AI assistant Claude.",
    previewAlt: "The Dishes Before Kisses apartment with Mess, Tid and a moving box to clean",
    playBtn: "Play the game",
  },
  sk: {
    badge: "Webová hra • 2026",
    title: "Dishes Before Kisses",
    tagline: "Romantická komédia o spoločnom bývaní",
    description:
      "Mess po sebe všade necháva ponožky, omrvinky a dobrú náladu. Tid zbožňuje štítky, rozvrhy a svoju polovičku. Práve sa spolu nasťahovali do jedného bytu. Ty rozhoduješ, kto bude upratovať, plánuješ rande a riešiš večerné prekvapenia, aby boli obaja šťastní celých 14 dní.",
    featuresTitle: "Čo v hre nájdeš:",
    features: [
      "Byt s piatimi miestnosťami pri pohľade zhora, kde sa Mess a Tid prechádzajú a rozprávajú",
      "Pri každom neporiadku sa rozhodneš: uprace ho Mess, Tid, alebo obaja spolu",
      "Ukazovatele lásky, nálady a pokoja a postavy, ktorým sa podľa nálady mení výraz tváre",
      "24 vtipných večerných udalostí, oslava prvého týždňa a veľké finále",
      "7 rôznych koncov vrátane žiadosti o ruku",
      "Hrá sa v prehliadači na počítači aj v mobile a postup sa ukladá automaticky",
    ],
    techTitle: "Technológie:",
    gameNote: "Netreba nič inštalovať ani sa registrovať: stačí otvoriť odkaz a hrať. Hra je zatiaľ v angličtine.",
    builtNote: "Postavené v roku 2026 v spolupráci s AI asistentom Claude.",
    previewAlt: "Byt v hre Dishes Before Kisses s postavami Mess a Tid a krabicou, ktorú treba upratať",
    playBtn: "Zahrať si hru",
  },
  de: {
    badge: "Webspiel • 2026",
    title: "Dishes Before Kisses",
    tagline: "Eine romantische Lebenssimulation über eine gemeinsame Wohnung",
    description:
      "Mess hinterlässt eine Spur aus Socken, Krümeln und Lebensfreude. Tid liebt Etiketten, Zeitpläne und Mess. Die beiden sind gerade zusammengezogen. Du entscheidest, wer was aufräumt, planst Date-Abende und meisterst abendliche Überraschungen, damit beide 14 Tage lang glücklich bleiben.",
    featuresTitle: "Was drin ist:",
    features: [
      "Wohnung mit fünf Räumen von oben, in der Mess und Tid herumlaufen und reden",
      "Jede Unordnung ist eine Entscheidung: Mess räumt auf, Tid räumt auf oder beide zusammen",
      "Liebe, Mess' Laune und Tids Gelassenheit, mit Gesichtern, die sich mit der Stimmung ändern",
      "24 lustige Abendereignisse, ein Meilenstein nach einer Woche und ein Finale",
      "7 verschiedene Enden, darunter ein Heiratsantrag",
      "Läuft im Browser auf Computer und Handy und speichert automatisch",
    ],
    techTitle: "Technologien:",
    gameNote: "Ohne Installation und Anmeldung: Link öffnen und spielen. Das Spiel ist derzeit auf Englisch.",
    builtNote: "Entwickelt 2026 in Zusammenarbeit mit dem KI-Assistenten Claude.",
    previewAlt: "Die Wohnung in Dishes Before Kisses mit Mess, Tid und einem Umzugskarton zum Aufräumen",
    playBtn: "Spiel starten",
  },
  ja: {
    badge: "Webゲーム • 2026",
    title: "Dishes Before Kisses",
    tagline: "ひとつの部屋で暮らすラブコメ生活シミュレーション",
    description:
      "Messは靴下やお菓子のくずを散らかしながら、毎日を楽しく過ごします。Tidはラベルとスケジュール、そしてMessが大好き。二人は同棲を始めたばかりです。誰が何を片付けるかを決め、デートを計画し、夜のハプニングを乗り越えて、14日間二人を幸せに保ちましょう。",
    featuresTitle: "ゲームの内容：",
    features: [
      "5部屋のアパートを真上から表示。MessとTidが歩き回り、話します",
      "散らかったものは選択肢：Messが片付ける、Tidが片付ける、または二人で一緒に",
      "愛情・Messの気分・Tidの落ち着き。気分に合わせて表情が変わります",
      "24の楽しい夜のイベント、1週間の節目、そしてフィナーレ",
      "プロポーズを含む7つのエンディング",
      "パソコンとスマホのブラウザで遊べて、自動でセーブ",
    ],
    techTitle: "技術：",
    gameNote: "インストールも登録も不要。リンクを開いてすぐ遊べます。ゲームは現在英語のみです。",
    builtNote: "2026年、AIアシスタントClaudeと共同で制作。",
    previewAlt: "MessとTid、片付ける引っ越し段ボールがあるDishes Before Kissesのアパート",
    playBtn: "ゲームをプレイ",
  },
  fr: {
    badge: "Jeu web • 2026",
    title: "Dishes Before Kisses",
    tagline: "Une simulation de vie façon comédie romantique dans un seul appartement",
    description:
      "Mess sème partout des chaussettes, des miettes et de la bonne humeur. Tid adore les étiquettes, les plannings et Mess. Ils viennent d'emménager ensemble. À vous de décider qui range quoi, d'organiser des soirées en amoureux et de gérer les surprises du soir pour qu'ils restent heureux pendant 14 jours.",
    featuresTitle: "Au programme :",
    features: [
      "Un appartement de cinq pièces vu de dessus, où Mess et Tid se promènent et discutent",
      "Chaque désordre est un choix : Mess range, Tid range, ou les deux ensemble",
      "L'amour, l'humeur de Mess et le calme de Tid, avec des visages qui changent selon l'humeur",
      "24 événements du soir pleins d'humour, une étape après une semaine et un final",
      "7 fins différentes, dont une demande en mariage",
      "Se joue dans le navigateur sur ordinateur et sur mobile, sauvegarde automatique",
    ],
    techTitle: "Technologies :",
    gameNote: "Sans installation ni inscription : ouvrez le lien et jouez. Le jeu est pour l'instant en anglais.",
    builtNote: "Réalisé en 2026 en collaboration avec l'assistant IA Claude.",
    previewAlt: "L'appartement de Dishes Before Kisses avec Mess, Tid et un carton de déménagement à ranger",
    playBtn: "Jouer",
  },
  ar: {
    badge: "لعبة ويب • 2026",
    title: "Dishes Before Kisses",
    tagline: "لعبة محاكاة حياة كوميدية رومانسية عن العيش في شقة واحدة",
    description:
      "يترك Mess وراءه الجوارب والفتات والكثير من البهجة. ويحب Tid الملصقات والجداول وMess. لقد انتقلا للتو للعيش معًا. أنت من يقرر من ينظف ماذا، وتخطط لأمسيات رومانسية، وتتعامل مع مفاجآت المساء لتحافظ على سعادتهما طوال 14 يومًا.",
    featuresTitle: "ماذا تتضمن:",
    features: [
      "شقة من خمس غرف تُرى من الأعلى، يتجول فيها Mess وTid ويتحدثان",
      "كل فوضى هي اختيار: ينظفها Mess أو Tid أو كلاهما معًا",
      "الحب ومزاج Mess وهدوء Tid، مع وجوه تتغير بحسب المزاج",
      "24 حدثًا مسائيًا طريفًا، ومحطة بعد أسبوع، وخاتمة",
      "7 نهايات مختلفة، منها طلب زواج",
      "تعمل في المتصفح على الكمبيوتر والهاتف، مع حفظ تلقائي",
    ],
    techTitle: "التقنيات:",
    gameNote: "بلا تثبيت ولا تسجيل: افتح الرابط والعب. اللعبة حاليًا باللغة الإنجليزية.",
    builtNote: "تم تطويرها عام 2026 بالتعاون مع مساعد الذكاء الاصطناعي Claude.",
    previewAlt: "شقة لعبة Dishes Before Kisses مع Mess وTid وصندوق نقل يجب ترتيبه",
    playBtn: "العب الآن",
  },
};
