export type Lang = 'en' | 'bm' | 'tw';

export interface StrategyCard {
  id: string;
  badge: string;
  tag: string;
  title: string;
  description: string;
  script: string;
  featured?: boolean;
}

export interface HolidayCaseCard {
  id: string;
  badge: string;
  tag: string;
  title: string;
  attack: string;
  why: string;
  script: string;
}

export interface FallacyCard {
  id: string;
  badge: string;
  tag: string;
  title: string;
  seenLabel: string;
  seenIn: string;
  why: string;
  script: string;
}

export interface LocaleContent {
  htmlLang: string;
  heroBadge: string;
  heroTitle1: string;
  heroTitle2: string;
  heroTitle3: string;
  heroDescParts: [string, string, string, string, string];
  ctaVisual: string;
  ctaScripts: string;
  sec1Title: string;
  sec1Desc: string;
  stage1Badge: string;
  stage1Title: string;
  stage1Desc: string;
  stage1Box: string;
  stage2Badge: string;
  stage2Title: string;
  stage2DescParts: [string, string, string];
  stage2Box: string;
  sec2Title: string;
  sec2Desc: string;
  btnSufficient: string;
  btnNecessary: string;
  attackLabel: string;
  realityLabel: string;
  suffBadge: string;
  suffTitle: string;
  suffSub: string;
  suffDescParts: [string, string, string, string, string, string, string];
  suffAttack: string;
  suffRealityParts: [string, string, string];
  diagTitleA: string;
  suffNodeALabel: string;
  suffNodeAText: string;
  suffLeap: string;
  suffNodeBLabel: string;
  suffNodeBText: string;
  suffCounter: string;
  necBadge: string;
  necTitle: string;
  necSub: string;
  necDescParts: [string, string, string, string, string, string, string];
  necAttack: string;
  necRealityParts: [string, string, string];
  diagTitleB: string;
  necNodeXLabel: string;
  necNodeXText: string;
  necGate: string;
  necNodeYLabel: string;
  necNodeYText: string;
  necCounter: string;
  sec3Title: string;
  sec3Desc: string;
  sec3Badge: string;
  moves: StrategyCard[];
  holBadge: string;
  sec4Title: string;
  sec4Desc: string;
  holidayCases: HolidayCaseCard[];
  falBadge: string;
  sec5Title: string;
  sec5Desc: string;
  fallacies: FallacyCard[];
  copyBtn: string;
  toastCopied: string;
  footerBefore: string;
  footerStrong: string;
  footerAfter: string;
}

export const translations: Record<Lang, LocaleContent> = {
  en: {
    htmlLang: 'en',
    heroBadge: 'Interactive Infographic & Counter-Strategy Directory',
    heroTitle1: 'The',
    heroTitle2: 'Logic & Dignity',
    heroTitle3: 'Trap',
    heroDescParts: [
      'A visual defense guide against weaponized ',
      'necessary',
      ' and ',
      'sufficient conditions',
      '. Learn how attackers distort formal logic into degrading character judgments—and how to dismantle the trap in real time.',
    ],
    ctaVisual: 'Explore the Visual Diagrams',
    ctaScripts: 'Jump to Defense Scripts',
    sec1Title: '1. The Two Interlocking Stages',
    sec1Desc:
      'Every degrading attack operates across two psychological layers. Breaking either layer breaks the trap.',
    stage1Badge: 'Stage 01',
    stage1Title: 'The Logic Trap',
    stage1Desc:
      'The attacker takes a single isolated behavior, flaw, or circumstance and uses faulty induction to construct an absolute, rigid rule about your identity.',
    stage1Box: '"If you fail at [Task X] once → You ARE [Global Label Y]."',
    stage2Badge: 'Stage 02',
    stage2Title: 'The Dignity Trap',
    stage2DescParts: [
      'The attacker lures you into debating the flawed premise on their terms. By defending yourself against arbitrary criteria, you accept that your human dignity is ',
      'conditional',
      ' upon meeting their rules.',
    ],
    stage2Box: 'Defense: Decouple worth from performance. Refuse the premise.',
    sec2Title: '2. Visual Logic Explainer',
    sec2Desc:
      'Toggle between the two most common logical weapons to see how valid math/logic rules break down when applied to human beings.',
    btnSufficient: 'False Sufficient Condition',
    btnNecessary: 'Fabricated Necessary Condition',
    attackLabel: 'The Attack',
    realityLabel: 'The Reality Check',
    suffBadge: 'Weapon Type A',
    suffTitle: 'False Sufficient Condition',
    suffSub: '(Affirming the Consequent)',
    suffDescParts: [
      'A single isolated event or mistake (',
      'A',
      ') is treated as ',
      'automatically guaranteeing',
      ' a permanent, global character flaw (',
      'B',
      '), erasing context and situational variance.',
    ],
    suffAttack: '"You missed the deadline once; therefore, you are completely unreliable."',
    suffRealityParts: [
      'Missing a deadline can be caused by scope creep, illness, unclear briefs, or a one-off error. One data point is ',
      'never',
      ' sufficient to prove a permanent identity.',
    ],
    diagTitleA: 'Logical Structure Diagram',
    suffNodeALabel: 'EVENT (A)',
    suffNodeAText: 'Isolated Mistake',
    suffLeap: 'Invalid Leap',
    suffNodeBLabel: 'FORCED CONCLUSION (B)',
    suffNodeBText: '"You Are Unreliable / Worthless"',
    suffCounter: 'Counter: Force Scope Reduction back to Event (A) only.',
    necBadge: 'Weapon Type B',
    necTitle: 'Fabricated Necessary Condition',
    necSub: '(Gatekeeping Dignity)',
    necDescParts: [
      'The attacker invents an arbitrary, often unattainable standard (',
      'X',
      ') and claims that ',
      'X',
      ' is strictly required before you deserve basic respect, trust, or dignity (',
      'Y',
      ').',
    ],
    necAttack:
      '"If you were truly committed/intelligent, you wouldn\'t need to ask questions or set boundaries."',
    necRealityParts: [
      'Asking questions and setting boundaries are signs of professional rigor and health. Basic respect is ',
      'unconditional',
      '—it is not locked behind an arbitrary tollbooth.',
    ],
    diagTitleB: 'Gatekeeping Structure Diagram',
    necNodeXLabel: 'ARBITRARY REQUIREMENT (X)',
    necNodeXText: '"No Boundaries / Zero Questions"',
    necGate: 'False Gatekeeper',
    necNodeYLabel: 'HELD HOSTAGE (Y)',
    necNodeYText: 'Basic Respect & Competence',
    necCounter: 'Counter: Reject the tollbooth. Reset the boundary immediately.',
    sec3Title: '3. Tactical Counter-Strategy Directory',
    sec3Desc: 'Click any script card to copy it instantly for real-world conversations or video scripts.',
    sec3Badge: '5 Core Verbal Moves',
    moves: [
      {
        id: 'm1',
        badge: 'Move 01',
        tag: 'Scope Reduction',
        title: 'Expose the Inductive Leap',
        description:
          'Reject the global label and force the conversation strictly back to the specific, isolated behavior.',
        script:
          '"Making an error on Tuesday\'s report is a specific workflow issue we can fix; it is not evidence of my overall character or competence."',
      },
      {
        id: 'm2',
        badge: 'Move 02',
        tag: 'Socratic Mirroring',
        title: 'Dismantle Sufficient Conditions',
        description: 'Use calm, non-defensive questions to make the attacker justify their leap in logic.',
        script:
          '"You\'re jumping from one specific incident to a blanket statement about who I am. What concrete, representative evidence leads you to that conclusion?"',
      },
      {
        id: 'm3',
        badge: 'Move 03',
        tag: 'Boundary Reset',
        title: 'Reject Necessary Conditions',
        description: 'Refuse to accept their invented prerequisites for respectful treatment.',
        script:
          '"We can discuss the project requirements directly, but basic respect isn\'t conditional on agreeing with your framing."',
      },
      {
        id: 'm4',
        badge: 'Move 04',
        tag: 'GRIT Framework',
        title: 'Restate & Inquire Intent',
        description: 'Restate the comment neutrally and place the cognitive burden back on the attacker.',
        script:
          '"To be clear, you\'re saying that because of this one issue, I\'m completely unreliable. Was your intention to solve the problem, or to make a personal attack?"',
      },
      {
        id: 'm5',
        badge: 'Move 05',
        tag: 'Non-Defensive Disengagement',
        title: 'The "Broken Record" Boundary',
        description:
          'When an attacker operates in bad faith (moving goalposts or using ad hominem insults), completely refuse to play defense.',
        script:
          '"I don\'t agree with that characterization of me, and I\'m not debating my worth. Let me know when you\'re ready to discuss the actual issue."',
        featured: true,
      },
    ],
    holBadge: 'Festive Season Survival Guide',
    sec4Title: '4. Top 3 Family & Relative Holiday Attacks',
    sec4Desc:
      'During festive gatherings, relatives often weaponize arbitrary life timelines and obedience as necessary conditions for love and respect.',
    holidayCases: [
      {
        id: 'f1',
        badge: 'Case 01',
        tag: 'False Necessary Condition',
        title: 'The Life-Timeline Gatekeeper',
        attack:
          '"Still not married / earning enough / buying a house? How can you be truly happy or successful?"',
        why: 'Treats an arbitrary milestone (marriage, salary, property) as strictly required for a worthy life, ignoring individual fulfillment and timing.',
        script:
          '"Everyone\'s timeline and definition of a good life look different. I\'m really happy with where I\'m headed—how have you been keeping lately?"',
      },
      {
        id: 'f2',
        badge: 'Case 02',
        tag: 'False Sufficient Condition',
        title: 'Weaponized Filial Piety / Loyalty',
        attack:
          '"If you set boundaries or disagree, you\'re ungrateful, selfish, and don\'t care about this family."',
        why: 'Equates having personal boundaries with a total lack of love or gratitude, turning healthy self-care into a moral failure.',
        script:
          '"Caring about family doesn\'t mean having zero personal boundaries. I love you all, and I\'m still choosing to handle this my way."',
      },
      {
        id: 'f3',
        badge: 'Case 03',
        tag: 'Invalidation & Labeling',
        title: 'The "Just Joking" Dismissal',
        attack: '"We\'re only teasing! Don\'t be so overly sensitive and ruin the holiday mood."',
        why: 'Uses your emotional reaction as a sufficient condition to invalidate their rude comment, shifting blame onto you.',
        script:
          '"I enjoy a good joke, as long as it isn\'t at my expense. Let\'s keep things fun and respectful for everyone."',
      },
    ],
    falBadge: 'Cross-Case Meta Analysis',
    sec5Title: '5. Top 3 Universal Fallacy Attacks',
    sec5Desc:
      'Whether in the boardroom or at the holiday dinner table, every trap in this guide relies on these three core logical fallacies.',
    fallacies: [
      {
        id: 'fal1',
        badge: 'Fallacy #1',
        tag: 'Overgeneralization',
        title: 'Hasty Generalization & Labeling',
        seenLabel: 'Seen in:',
        seenIn: 'Missed deadlines ("you\'re unreliable"), setting boundaries ("you\'re ungrateful").',
        why: 'Extrapolates a permanent, universal law about your entire character from a single isolated event or reaction.',
        script:
          '"One isolated moment doesn\'t define who I am as a person. Let\'s talk about the specific situation instead of using blanket labels."',
      },
      {
        id: 'fal2',
        badge: 'Fallacy #2',
        tag: 'Conditional Rigidity',
        title: 'Affirming the Consequent (False Cause)',
        seenLabel: 'Seen in:',
        seenIn: 'Asking questions ("you\'re incompetent"), life timelines ("no house = unhappy").',
        why: 'Assumes only one rigid symptom or milestone proves worth or failure, ignoring all alternative causes and valid paths.',
        script:
          '"That\'s only one narrow metric, not the whole picture. There are many valid ways to handle this without fitting your exact checklist."',
      },
      {
        id: 'fal3',
        badge: 'Fallacy #3',
        tag: 'Character Attack',
        title: 'Ad Hominem & Invalidation',
        seenLabel: 'Seen in:',
        seenIn: '"Just joking / too sensitive", moving goalposts ("it was just luck").',
        why: 'Attacks your emotional maturity or personal traits to dodge accountability and dismiss the actual substance of your boundary.',
        script:
          '"Calling me sensitive doesn\'t address the comment itself. Let\'s stay focused on the behavior and keep the conversation respectful."',
      },
    ],
    copyBtn: 'Copy Script',
    toastCopied: 'Counter-strategy script copied!',
    footerBefore: 'Creative Direction & Visual Architecture for ',
    footerStrong: 'The Logic & Dignity Trap',
    footerAfter: '',
  },
  bm: {
    htmlLang: 'ms',
    heroBadge: 'Infografik Interaktif & Direktori Strategi Balas',
    heroTitle1: 'Perangkap',
    heroTitle2: 'Logik & Maruah',
    heroTitle3: 'Diri',
    heroDescParts: [
      'Panduan pertahanan visual terhadap penyalahgunaan ',
      'syarat perlu',
      ' dan ',
      'syarat cukup',
      '. Fahami bagaimana penyerang memesongkan logik menjadi serangan peribadi—dan cara merungkai perangkap ini secara serta-merta.',
    ],
    ctaVisual: 'Lihat Rajah Visual',
    ctaScripts: 'Terus ke Skrip Pertahanan',
    sec1Title: '1. Dua Peringkat Yang Saling Berkait',
    sec1Desc:
      'Setiap serangan yang menjatuhkan maruah beroperasi melalui dua lapisan psikologi. Mematahkan salah satu lapisan akan merungkai perangkap.',
    stage1Badge: 'Peringkat 01',
    stage1Title: 'Perangkap Logik',
    stage1Desc:
      'Penyerang mengambil satu kesilapan atau situasi terpencil dan menggunakan induksi yang salah untuk membina hukuman mutlak tentang identiti anda.',
    stage1Box: '"Jika anda gagal [Tugas X] sekali → Anda ADALAH [Label Negatif Y]."',
    stage2Badge: 'Peringkat 02',
    stage2Title: 'Perangkap Maruah',
    stage2DescParts: [
      'Penyerang memancing anda untuk berdebat mengikut syarat mereka. Dengan mempertahankan diri daripada kriteria rekaan tersebut, anda secara tidak sedar menerima bahawa maruah anda adalah ',
      'bersyarat',
      '.',
    ],
    stage2Box: 'Pertahanan: Pisahkan nilai diri daripada prestasi. Tolak premis tersebut.',
    sec2Title: '2. Penerang Logik Visual',
    sec2Desc:
      'Tukar antara dua senjata logik yang paling kerap digunakan untuk melihat bagaimana aturan logik rosak apabila dipaksa ke atas manusia.',
    btnSufficient: 'Syarat Cukup Palsu',
    btnNecessary: 'Syarat Perlu Rekaan',
    attackLabel: 'Serangan',
    realityLabel: 'Semakan Realiti',
    suffBadge: 'Senjata Jenis A',
    suffTitle: 'Syarat Cukup Palsu',
    suffSub: '(Affirming the Consequent)',
    suffDescParts: [
      'Satu kejadian atau kesilapan terpencil (',
      'A',
      ') dianggap ',
      'menjamin secara automatik',
      ' kecacatan watak kekal (',
      'B',
      '), sambil memadamkan konteks dan faktor situasi.',
    ],
    suffAttack: '"Anda terlepas tarikh akhir sekali; oleh itu, anda langsung tidak boleh dipercayai."',
    suffRealityParts: [
      'Kelewatan boleh berpunca daripada perubahan skop, keuzuran, arahan tidak jelas, atau kesilapan sekali sahaja. Satu data ',
      'tidak pernah',
      ' cukup untuk membuktikan identiti kekal.',
    ],
    diagTitleA: 'Rajah Struktur Logik',
    suffNodeALabel: 'PERISTIWA (A)',
    suffNodeAText: 'Kesilapan Terpencil',
    suffLeap: 'Lompatan Tidak Sah',
    suffNodeBLabel: 'KESIMPULAN PAKSAAN (B)',
    suffNodeBText: '"Anda Tidak Boleh Dipercayai"',
    suffCounter: 'Balasan: Kecilkan semula skop kepada Peristiwa (A) sahaja.',
    necBadge: 'Senjata Jenis B',
    necTitle: 'Syarat Perlu Rekaan',
    necSub: '(Menyekat Maruah)',
    necDescParts: [
      'Penyerang mereka standard yang tidak munasabah (',
      'X',
      ') dan mendakwa ',
      'X',
      ' wajib dipenuhi sebelum anda layak mendapat rasa hormat atau maruah asas (',
      'Y',
      ').',
    ],
    necAttack:
      '"Jika anda benar-benar komited atau bijak, anda tidak perlu bertanya soalan atau meletakkan sempadan."',
    necRealityParts: [
      'Bertanya soalan dan menetapkan sempadan adalah tanda kematangan profesional. Hormat asas adalah ',
      'tanpa syarat',
      '—bukan di belakang tol rekaan.',
    ],
    diagTitleB: 'Rajah Struktur Sekatan',
    necNodeXLabel: 'SYARAT REKAAN (X)',
    necNodeXText: '"Tiada Sempadan / Tiada Soalan"',
    necGate: 'Penjaga Pintu Palsu',
    necNodeYLabel: 'DITAHAN SEBAGAI TEBUSAN (Y)',
    necNodeYText: 'Hormat Asas & Kecekapan',
    necCounter: 'Balasan: Tolak syarat rekaan. Tetapkan semula sempadan segera.',
    sec3Title: '3. Direktori Strategi Balas Taktikal',
    sec3Desc:
      'Klik mana-mana kad skrip untuk menyalinnya serta-merta bagi kegunaan perbualan sebenar atau skrip video.',
    sec3Badge: '5 Langkah Lisan Utama',
    moves: [
      {
        id: 'm1',
        badge: 'Langkah 01',
        tag: 'Pengurangan Skop',
        title: 'Dedahkan Lompatan Induksi',
        description:
          'Tolak label umum dan paksa perbualan kembali kepada tingkah laku spesifik yang terpencil sahaja.',
        script:
          '"Kesilapan pada laporan hari Selasa adalah isu aliran kerja spesifik yang boleh kita baiki; ia bukan bukti keseluruhan watak atau keupayaan saya."',
      },
      {
        id: 'm2',
        badge: 'Langkah 02',
        tag: 'Cerminan Sokratik',
        title: 'Rungkai Syarat Cukup',
        description:
          'Gunakan soalan tenang tanpa bersikap defensif supaya penyerang terpaksa menjustifikasi lompatan logik mereka.',
        script:
          '"Anda melompat daripada satu insiden spesifik kepada kenyataan umum tentang siapa saya. Apakah bukti konkrit dan menyeluruh yang membawa anda kepada kesimpulan itu?"',
      },
      {
        id: 'm3',
        badge: 'Langkah 03',
        tag: 'Penetapan Sempadan',
        title: 'Tolak Syarat Perlu',
        description: 'Enggan menerima syarat rekaan mereka untuk layanan yang hormat.',
        script:
          '"Kita boleh bincangkan keperluan projek secara terus, tetapi rasa hormat asas tidak bergantung kepada persetujuan saya dengan cara anda membingkaikannya."',
      },
      {
        id: 'm4',
        badge: 'Langkah 04',
        tag: 'Rangka Kerja GRIT',
        title: 'Nyatakan Semula & Tanya Niat',
        description: 'Nyatakan semula komen secara neutral dan pulangkan beban kognitif kepada penyerang.',
        script:
          '"Untuk lebih jelas, anda mengatakan bahawa disebabkan satu isu ini, saya langsung tidak boleh dipercayai. Adakah niat anda untuk menyelesaikan masalah, atau membuat serangan peribadi?"',
      },
      {
        id: 'm5',
        badge: 'Langkah 05',
        tag: 'Pengunduran Tanpa Defensif',
        title: 'Sempadan "Rekod Rosak"',
        description:
          'Apabila penyerang berniat buruk (mengubah tiang gol atau menghina peribadi), enggan bermain permainan pertahanan.',
        script:
          '"Saya tidak bersetuju dengan gambaran itu terhadap saya, dan saya tidak akan berdebat tentang nilai diri saya. Beritahu saya bila anda sudah bersedia membincangkan isu sebenar."',
        featured: true,
      },
    ],
    holBadge: 'Panduan Bertahan Musim Perayaan',
    sec4Title: '4. 3 Serangan Utama Keluarga & Saudara-Mara',
    sec4Desc:
      'Semasa perjumpaan hari raya, saudara-mara kerap menggunakan garis masa hidup rekaan dan ketaatan mutlak sebagai syarat untuk kasih sayang dan rasa hormat.',
    holidayCases: [
      {
        id: 'f1',
        badge: 'Kes 01',
        tag: 'Syarat Perlu Palsu',
        title: 'Penjaga Garis Masa Hidup',
        attack: '"Belum kahwin lagi / gaji tak cukup / belum beli rumah? Macam mana nak bahagia atau berjaya?"',
        why: 'Menganggap pencapaian tertentu (kahwin, gaji, rumah) sebagai syarat wajib untuk hidup yang bermakna, sambil mengabaikan kebahagiaan peribadi.',
        script:
          '"Garis masa dan definisi bahagia setiap orang berbeza. Saya gembira dengan perjalanan saya sekarang—apa khabar makcik/pakcik pula kebelakangan ini?"',
      },
      {
        id: 'f2',
        badge: 'Kes 02',
        tag: 'Syarat Cukup Palsu',
        title: 'Mempergunakan Nilai Taat & Hormat',
        attack:
          '"Kalau kau letak sempadan atau tak setuju, maksudnya kau anak derhaka, pentingkan diri dan tak sayang keluarga."',
        why: 'Menyamakan sempadan diri yang sihat dengan ketiadaan kasih sayang atau rasa terima kasih, menjadikan penjagaan diri sebagai kesalahan moral.',
        script:
          '"Menyayangi keluarga tidak bermakna saya tidak boleh ada sempadan peribadi. Saya tetap sayang semua, dan saya memilih untuk menguruskan perkara ini dengan cara saya."',
      },
      {
        id: 'f3',
        badge: 'Kes 03',
        tag: 'Penafian & Pelabelan',
        title: 'Alasan "Gurau Sahaja"',
        attack: '"Kami gurau sahaja pun! Janganlah sensitif sangat sampai rosakkan suasana raya."',
        why: 'Menggunakan reaksi emosi anda sebagai bukti untuk menolak kesilapan komen kasar mereka, dan memindahkan kesalahan kepada anda.',
        script:
          '"Saya suka bergurau, asalkan bukan dengan merendahkan saya. Jom kita kekalkan suasana yang seronok dan saling menghormati untuk semua."',
      },
    ],
    falBadge: 'Analisis Meta Merentas Kes',
    sec5Title: '5. 3 Serangan Falasi Utama Dalam Semua Kes',
    sec5Desc:
      'Sama ada di bilik mesyuarat atau meja makan hari raya, setiap perangkap dalam panduan ini bergantung pada tiga falasi logik teras ini.',
    fallacies: [
      {
        id: 'fal1',
        badge: 'Falasi #1',
        tag: 'Generalisasi Melampau',
        title: 'Generalisasi Terburu-buru & Pelabelan',
        seenLabel: 'Dilihat dalam:',
        seenIn: 'Terlepas tarikh akhir ("tak boleh dipercayai"), letak sempadan ("anak derhaka").',
        why: 'Membuat kesimpulan mutlak dan kekal tentang keseluruhan watak anda hanya daripada satu peristiwa terpencil.',
        script:
          '"Satu insiden terpencil tidak mendefinisikan siapa saya. Mari bincangkan situasi spesifik ini tanpa menggunakan label umum."',
      },
      {
        id: 'fal2',
        badge: 'Falasi #2',
        tag: 'Syarat Rigid',
        title: 'Affirming the Consequent (Sebab Palsu)',
        seenLabel: 'Dilihat dalam:',
        seenIn: 'Bertanya soalan ("tidak cekap"), garis masa hidup ("tiada rumah = tidak bahagia").',
        why: 'Menganggap hanya satu ukuran rigid membuktikan nilai atau kegagalan, sambil mengabaikan punca alternatif lain.',
        script:
          '"Itu cuma satu ukuran sempit, bukan gambaran keseluruhan. Ada banyak cara sah lain tanpa perlu mengikut senarai semak anda."',
      },
      {
        id: 'fal3',
        badge: 'Falasi #3',
        tag: 'Serangan Peribadi',
        title: 'Ad Hominem & Penafian Perasaan',
        seenLabel: 'Dilihat dalam:',
        seenIn: '"Gurau sahaja / terlalu sensitif", alih tiang gol ("itu nasib sahaja").',
        why: 'Menyerang kematangan emosi atau sifat peribadi anda untuk mengelak tanggungjawab dan mengetepikan sempadan anda.',
        script:
          '"Melabel saya sensitif tidak menjawab isu komen tersebut. Mari fokus kepada tingkah laku dan kekalkan perbualan yang hormat."',
      },
    ],
    copyBtn: 'Salin Skrip',
    toastCopied: 'Skrip strategi balas telah disalin!',
    footerBefore: 'Arahan Kreatif & Seni Bina Visual untuk ',
    footerStrong: 'Perangkap Logik & Maruah',
    footerAfter: '',
  },
  tw: {
    htmlLang: 'zh-Hant-TW',
    heroBadge: '互動式資訊圖表與反制策略指南',
    heroTitle1: '',
    heroTitle2: '邏輯與尊嚴',
    heroTitle3: '陷阱',
    heroDescParts: [
      '針對被武器化的',
      '必要條件',
      '與',
      '充分條件',
      '的視覺化防禦指南。了解攻擊者如何扭曲形式邏輯，將其化為貶低人格的標籤——以及如何即時拆解這個陷阱。',
    ],
    ctaVisual: '探索視覺圖解',
    ctaScripts: '直接前往防禦腳本',
    sec1Title: '1. 兩個環環相扣的階段',
    sec1Desc: '每一場貶低尊嚴的攻擊都在兩個心理層面上運作。只要打破其中一層，就能瓦解整個陷阱。',
    stage1Badge: '階段 01',
    stage1Title: '邏輯陷阱',
    stage1Desc: '攻擊者抓取單一、孤立的行為、疏失或處境，運用錯誤的歸納法，對你的整體人格建構出絕對且僵化的規則。',
    stage1Box: '「只要你在 [任務 X] 失敗一次 → 你就是 [全盤標籤 Y]。」',
    stage2Badge: '階段 02',
    stage2Title: '尊嚴陷阱',
    stage2DescParts: [
      '攻擊者誘使你依照他們的規則去辯駁錯誤的前提。當你試圖用他們的任意標準來為自己辯護時，等於默認了你的人格尊嚴是',
      '有條件的',
      '。',
    ],
    stage2Box: '防禦核心：將自我價值與單次表現脫鉤，拒絕接受對方的前提。',
    sec2Title: '2. 視覺化邏輯拆解',
    sec2Desc: '切換檢視兩種最常見的邏輯武器，了解原本適用於數學的規則，套用在人身上時是如何產生謬誤的。',
    btnSufficient: '虛假充分條件',
    btnNecessary: '捏造必要條件',
    attackLabel: '攻擊說法',
    realityLabel: '現實檢視',
    suffBadge: '武器類型 A',
    suffTitle: '虛假充分條件',
    suffSub: '(肯定後件謬誤)',
    suffDescParts: [
      '將單一孤立的事件或失誤（',
      'A',
      '），視為',
      '自動保證',
      '某種永久且全面的人格缺陷（',
      'B',
      '），完全抹除情境與外在因素。',
    ],
    suffAttack: '「你這次錯過了截止日期，所以你根本是個完全不可靠的人。」',
    suffRealityParts: [
      '錯過期限可能是因為需求變更、生病、溝通不清或單次疏失。單一數據點',
      '絕對不足以',
      '證明一個人的永久特質。',
    ],
    diagTitleA: '邏輯結構圖',
    suffNodeALabel: '事件 (A)',
    suffNodeAText: '單次孤立的失誤',
    suffLeap: '無效的推論跳躍',
    suffNodeBLabel: '強加的結論 (B)',
    suffNodeBText: '「你不可靠／毫無價值」',
    suffCounter: '反制：強制將討論範圍縮小回事件 (A) 本身。',
    necBadge: '武器類型 B',
    necTitle: '捏造必要條件',
    necSub: '(把關尊嚴)',
    necDescParts: [
      '攻擊者自行發明一個任意且往往難以達成的標準（',
      'X',
      '），並宣稱你必須先達到 ',
      'X',
      '，才配享有基本的尊重、信任或尊嚴（',
      'Y',
      '）。',
    ],
    necAttack: '「如果你真的夠用心／夠聰明，就不需要問問題或設立界線。」',
    necRealityParts: [
      '提問與設立界線是專業與心理健康的表現。基本的尊重是',
      '無條件的',
      '，不該被設下任意的過路費。',
    ],
    diagTitleB: '把關結構圖',
    necNodeXLabel: '任意要求 (X)',
    necNodeXText: '「不能設界線／不能發問」',
    necGate: '虛假守門員',
    necNodeYLabel: '被挾持的權利 (Y)',
    necNodeYText: '基本的尊重與肯定',
    necCounter: '反制：拒絕支付虛假的過路費，立即重設界線。',
    sec3Title: '3. 戰術反制策略清單',
    sec3Desc: '點擊任何一張腳本卡片即可一鍵複製，方便在現實對話或影片腳本中使用。',
    sec3Badge: '5 項核心口語反制',
    moves: [
      {
        id: 'm1',
        badge: '策略 01',
        tag: '縮小範圍',
        title: '拆穿歸納跳躍',
        description: '拒絕全盤貼標籤，強制將對話拉回單一、具體的行為本身。',
        script: '「週二報告的失誤是可以修正的特定流程問題，並不代表我的整體人格或專業能力。」',
      },
      {
        id: 'm2',
        badge: '策略 02',
        tag: '蘇格拉底式反問',
        title: '瓦解虛假充分條件',
        description: '用冷靜、非防禦性的提問，讓攻擊者自己解釋他推論跳躍的依據。',
        script: '「你從單一事件直接跳到對我整體人格的結論。有什麼具體且具代表性的證據能支持這個判斷？」',
      },
      {
        id: 'm3',
        badge: '策略 03',
        tag: '重設界線',
        title: '拒絕捏造的必要條件',
        description: '不接受對方自行發明的「獲得尊重前提」。',
        script: '「我們可以直接討論專案需求，但基本的尊重不該建立在我同意你的說法之上。」',
      },
      {
        id: 'm4',
        badge: '策略 04',
        tag: 'GRIT 框架',
        title: '中性覆述並詢問意圖',
        description: '不帶情緒地複述對方的話，把思考與解釋的責任還給攻擊者。',
        script: '「確認一下，你的意思是只要有這一次問題，我就完全不可靠。你的目的是解決問題，還是人身攻擊？」',
      },
      {
        id: 'm5',
        badge: '策略 05',
        tag: '非防禦性抽離',
        title: '「跳針式」堅定界線',
        description: '當對方明顯出於惡意（不斷移動球門或人身攻擊），完全拒絕進入對方的辯論。',
        script: '「我不認同你對我的這種描述，也不打算辯論我的個人價值。等你準備好討論真正的問題時再告訴我。」',
        featured: true,
      },
    ],
    holBadge: '年節聚會防身指南',
    sec4Title: '4. 過年親友最常用的 3 大邏輯攻擊',
    sec4Desc: '在年節聚會上，長輩或親友常把任意的人生時程與絕對順從，當成獲得愛與尊重的必要條件。',
    holidayCases: [
      {
        id: 'f1',
        badge: '案例 01',
        tag: '虛假必要條件',
        title: '人生進度條把關者',
        attack: '「怎麼還沒結婚／薪水還不夠／還沒買房？這樣怎麼算幸福或成功？」',
        why: '把特定世俗里程碑（結婚、高薪、買房）當成幸福人生的唯一條件，忽略每個人不同的節奏與滿足感。',
        script: '「每個人的步調跟對好生活的定義都不同，我很喜歡自己現在的狀態——倒是您最近身體跟生活都還好嗎？」',
      },
      {
        id: 'f2',
        badge: '案例 02',
        tag: '虛假充分條件',
        title: '情勒式孝順／家族忠誠',
        attack: '「如果你設立界線或頂嘴，就是不孝、自私、根本不在乎這個家。」',
        why: '把健康的個人界線直接等同於「不愛家人」或「不知感恩」，將正常的自我保護扭曲為道德缺陷。',
        script: '「關心家人不代表我不能有自己的界線。我一樣愛大家，但我還是會選擇用適合我的方式來處理這件事。」',
      },
      {
        id: 'f3',
        badge: '案例 03',
        tag: '否定感受與貼標籤',
        title: '「只是開玩笑」的消音術',
        attack: '「大家只是開開玩笑而已！幹嘛這麼玻璃心，害過年氣氛變僵。」',
        why: '把你的情緒反應當成否定對方失禮言論的充分理由，並將破壞氣氛的責任推卸給你。',
        script: '「我也很喜歡開玩笑，只要不是拿我來當箭靶。我們讓聚會保持輕鬆、彼此尊重，大家都開心。」',
      },
    ],
    falBadge: '跨案例核心分析',
    sec5Title: '5. 貫穿所有案例的 3 大謬誤攻擊',
    sec5Desc: '不論是在職場會議室還是過年飯桌上，本指南中的所有陷阱都離不開這三個核心邏輯謬誤。',
    fallacies: [
      {
        id: 'fal1',
        badge: '謬誤 #1',
        tag: '過度推論',
        title: '以偏概全與貼標籤',
        seenLabel: '常見於：',
        seenIn: '錯過期限（「你不可靠」）、設立界線（「你不孝／自私」）。',
        why: '僅憑單一孤立的事件或反應，就推論出對你整體人格的永久、絕對定論。',
        script: '「單一事件不能定義我是什麼樣的人。我們可以討論這件具體的事，但不需要用籠統的標籤。」',
      },
      {
        id: 'fal2',
        badge: '謬誤 #2',
        tag: '僵化條件',
        title: '肯定後件（虛假因果）',
        seenLabel: '常見於：',
        seenIn: '提問（「你沒能力」）、人生進度（「沒買房＝不幸福」）。',
        why: '假設只有單一僵化的指標能證明價值或失敗，忽略其他所有合理的脈絡與人生選擇。',
        script: '「這只是其中一個狹隘的標準，不是全部。有很多合理的方式，不需要完全照著你的清單走。」',
      },
      {
        id: 'fal3',
        badge: '謬誤 #3',
        tag: '人身攻擊',
        title: '訴諸人身與否定感受',
        seenLabel: '常見於：',
        seenIn: '「只是開玩笑／玻璃心」、移動球門（「那只是運氣好」）。',
        why: '攻擊你的情緒成熟度或個人特質，藉此逃避責任並否定你設立界線的正當性。',
        script: '「說我玻璃心並不會解決你剛剛失禮的話。我們還是聚焦在行為本身，保持彼此尊重的對話吧。」',
      },
    ],
    copyBtn: '複製腳本',
    toastCopied: '反制策略腳本已複製！',
    footerBefore: '',
    footerStrong: '邏輯與尊嚴陷阱',
    footerAfter: ' 視覺架構與創意指導',
  },
};
