export type Lang = 'en' | 'ar';
export type Scn = 'move' | 'freeze' | 'dining' | 'dispute';

type Scenario = {
  chip: string;
  intro: string;
  title: string;
  steps: string[];
  insight?: boolean;
  confirm: { h: string; rows: [string, string][]; btn: string; face?: boolean };
  done: string;
};

export type Dict = {
  dir: 'ltr' | 'rtl';
  name: string;
  demo: string;
  langBtn: string;
  langAria: string;
  tabs: { home: string; assistant: string; activity: string; security: string };
  home: {
    greet: [string, string, string];
    sub: string;
    total: string;
    hide: string;
    show: string;
    cur: string;
    accounts: { name: string; no: string; bal: string }[];
    card: string;
    cardState: string;
    cardSub: string;
    qa: { label: string; k: Scn }[];
    sugTitle: string;
    sug: { t: string; d: string; a: string; k: Scn; tone: 'warn' | 'info' }[];
    recent: string;
    seeAll: string;
    welcome: string;
    month: string;
    monthName: string;
    income: string;
    spending: string;
    trend: string;
    groups: [string, string, string];
    more: string;
    tx: { t: string; d: string; amt: string; kind: 'in' | 'out' | 'flag'; g: 0 | 1 | 2; ic: 'salary' | 'cart' | 'food' | 'shop' | 'bill' }[];
  };
  chat: {
    status: string;
    newChat: string;
    label: string;
    placeholder: string;
    send: string;
    work: string;
    checks: (n: number, t: string) => string;
    need: string;
    no: string;
    cancel: string;
    face: string;
    faceS: string;
    ok: string;
    hi: string;
    free: string;
    dTitle: string;
    dBadge: string;
    dBars: [string, string, string];
    dText: string;
    note: string;
    S: Record<Scn, Scenario>;
  };
  activity: {
    title: string;
    lede: string;
    today: string;
    items: { time: string; t: string; d: string; s: string; ok: boolean }[];
    undo: string;
  };
  security: {
    title: string;
    lede: string;
    trust: { t: string; d: string }[];
    howTitle: string;
    how: { t: string; d: string }[];
    prefs: string;
    language: string;
    appearance: string;
    light: string;
    dark: string;
    install: string;
    installD: string;
    installBtn: string;
    copy: string;
  };
};

export const T: Record<Lang, Dict> = {
  en: {
    dir: 'ltr',
    name: 'Najma AI',
    demo: 'Demo · sample data',
    langBtn: 'عربي',
    langAria: 'عرض التطبيق بالعربية',
    tabs: { home: 'Home', assistant: 'Najma AI', activity: 'Activity', security: 'Security' },
    home: {
      greet: ['Good morning', 'Good afternoon', 'Good evening'],
      sub: 'Here is your financial overview',
      total: 'Total balance',
      hide: 'Hide balances',
      show: 'Show balances',
      cur: 'KWD',
      accounts: [
        { name: 'Current account', no: '•• 0921', bal: '1,840.500' },
        { name: 'High-Yield Savings', no: '•• 3310', bal: '2,375.250' },
      ],
      card: 'Visa Debit •• 4417',
      cardState: 'Active',
      cardSub: 'Debit card · Current •• 0921',
      qa: [
        { label: 'Transfer', k: 'move' },
        { label: 'Freeze card', k: 'freeze' },
        { label: 'Insights', k: 'dining' },
        { label: 'Dispute', k: 'dispute' },
      ],
      sugTitle: 'Najma AI recommends',
      sug: [
        { t: 'Unrecognized charge', d: '42.900 KWD · new online merchant · 2:13 AM', a: 'Review', k: 'dispute', tone: 'warn' },
        { t: 'Idle cash in current account', d: 'You can safely move 250 KWD to savings', a: 'Move', k: 'move', tone: 'info' },
        { t: 'Dining is 18% above average', d: '202.500 KWD so far in December', a: 'Analyze', k: 'dining', tone: 'info' },
      ],
      recent: 'Recent transactions',
      seeAll: 'View all',
      welcome: 'Welcome back',
      month: 'This month',
      monthName: 'December',
      income: 'Income',
      spending: 'Spending',
      trend: '+3.2% this month',
      groups: ['Today', 'Yesterday', 'Earlier'],
      more: 'More recommendations',
      tx: [
        { t: 'Online merchant', d: '2:13 AM · Under review', amt: '-42.900', kind: 'flag', g: 0, ic: 'shop' },
        { t: 'Grocery store', d: 'Groceries · Visa •• 4417', amt: '-23.400', kind: 'out', g: 1, ic: 'cart' },
        { t: 'Food delivery', d: 'Dining · Visa •• 4417', amt: '-6.750', kind: 'out', g: 1, ic: 'food' },
        { t: 'Salary deposit', d: 'Dec 10 · Income', amt: '+1,450.000', kind: 'in', g: 2, ic: 'salary' },
        { t: 'Electricity & water', d: 'Dec 9 · Bills', amt: '-18.000', kind: 'out', g: 2, ic: 'bill' },
      ],
    },
    chat: {
      status: 'Agent mode · Verified session',
      newChat: 'New chat',
      label: 'Message Najma AI',
      placeholder: 'Ask Najma AI to do something…',
      send: 'Send',
      work: 'Working…',
      checks: (n, t) => `${n} checks · ${t}s`,
      need: 'Needs your approval',
      no: 'Not now',
      cancel: 'Cancelled. Nothing was changed.',
      face: 'Face ID',
      faceS: 'Confirming on your device',
      ok: 'Approved · logged to audit trail',
      hi: "Hello, I'm Najma AI. Tell me what you need done and I'll handle it. You approve anything that moves money.",
      free: 'I will be able to act on that kind of request soon. In this demo I can freeze cards, move money, analyze spending and file disputes. Choose one below or describe it in your own words.',
      dTitle: 'Dining so far: 202.500 KWD',
      dBadge: '+18% vs avg',
      dBars: ['Restaurants', 'Delivery', 'Cafés'],
      dText: 'Delivery is up most: 11 orders, mostly after 10 PM. Your 3-month average is 171.600 KWD.',
      note: 'Interactive demo · sample account data',
      S: {
        freeze: {
          chip: 'Freeze my lost card & order a replacement',
          intro: "On it. I'll lock the card first so nothing else can go through.",
          title: 'Securing card •• 4417',
          steps: ['Verified your session (trusted device + biometrics)', 'Located Visa Debit •• 4417', 'Froze card: all new payments blocked', 'Scanned last 24h: no unfamiliar charges', 'Prepared a replacement order'],
          confirm: { h: 'Order replacement card', rows: [['Card', 'Visa Debit •• 4417'], ['Delivery', 'Saved home address · 2–3 business days'], ['Fee', '0.000 KWD']], btn: 'Confirm with Face ID', face: true },
          done: "Done. Your old card is permanently blocked and a new one is on its way. I'll move your 3 recurring subscriptions to it as soon as you activate it.",
        },
        move: {
          chip: 'Move 250 KWD to my high-yield savings',
          intro: "Certainly. Let me check it won't leave you short first.",
          title: 'Planning transfer',
          steps: ['Checked Current •• 0921: 1,840.500 KWD available', 'Reserved 650.000 KWD for rent due on the 28th', 'Confirmed buffer stays above your 300 KWD minimum', 'Prepared instant internal transfer'],
          confirm: { h: 'Transfer to High-Yield Savings', rows: [['From', 'Current •• 0921'], ['To', 'High-Yield Savings •• 3310'], ['Amount', '250.000 KWD'], ['Balance after', '1,590.500 KWD']], btn: 'Confirm with Face ID', face: true },
          done: 'Transferred. 250.000 KWD is now earning in High-Yield Savings •• 3310. Would you like me to repeat this every payday?',
        },
        dining: {
          chip: 'Analyze my dining spend this month',
          intro: "Retrieving this month's transactions now.",
          title: 'Analyzing December dining',
          steps: ['Retrieved 38 card transactions since Dec 1', 'Categorized restaurants, delivery and cafés', 'Compared with your 3-month average'],
          insight: true,
          confirm: { h: 'Set a dining budget?', rows: [['Monthly cap', '180.000 KWD'], ['Alert', 'When you reach 75%'], ['Applies from', 'January 1']], btn: 'Approve budget' },
          done: "Budget set. I'll alert you at 135 KWD and suggest lower-cost options on delivery nights.",
        },
        dispute: {
          chip: "Dispute a charge I don't recognize",
          intro: "Let's review your recent charges.",
          title: 'Investigating charges',
          steps: ['Scanned last 30 days on card •• 4417', 'Flagged 42.900 KWD · new online merchant · 2:13 AM', 'Matched against your usual merchants: no history', 'Paused online payments on this card', 'Drafted dispute with transaction evidence'],
          confirm: { h: 'File dispute', rows: [['Charge', '42.900 KWD'], ['Reason', 'Unrecognized transaction'], ['Provisional credit', 'If eligible, within 2 business days']], btn: 'Confirm with Face ID', face: true },
          done: "Dispute filed. Reference ND-20418. I'll update you here as soon as the merchant responds.",
        },
      },
    },
    activity: {
      title: 'Audit trail',
      lede: 'Every plan, check and action Najma AI takes is time-stamped and reviewable here.',
      today: 'Today',
      items: [
        { time: '18:05', t: 'Duplicate subscription found', d: 'Two music plans, renewing Dec 15', s: 'Suggested', ok: false },
        { time: '13:40', t: 'Suspicious charge flagged', d: '42.900 KWD · new online merchant', s: 'Awaiting you', ok: false },
        { time: '11:02', t: 'Transfer 250.000 KWD to savings', d: 'Buffer check passed · rent due 28th', s: 'Approved', ok: true },
        { time: '09:14', t: 'Replacement card ordered', d: 'Face ID confirmed on iPhone', s: 'Approved', ok: true },
        { time: '09:14', t: 'Card •• 4417 frozen', d: 'Requested in chat · lost card', s: 'Approved', ok: true },
      ],
      undo: 'Eligible actions can be undone within the window shown in each receipt.',
    },
    security: {
      title: 'Security & control',
      lede: 'An assistant that can move money needs firmer guardrails than a chatbot. Najma AI is designed so autonomy never means losing control.',
      trust: [
        { t: 'Human-in-the-loop approval', d: 'Najma AI prepares every transaction, but only you can release it. Your limits and payees are never exceeded.' },
        { t: 'Biometric confirmation', d: 'Money movement and card changes need Face ID or fingerprint on your own device.' },
        { t: 'End-to-end encryption', d: 'Conversations and account data are encrypted in transit and at rest, and never used to train outside models.' },
        { t: 'Full audit trail', d: 'Every plan, check and action is time-stamped and reviewable in the app.' },
      ],
      howTitle: 'How Najma AI works',
      how: [
        { t: 'You ask', d: 'Type a goal like "move 250 KWD to savings" or "I lost my card".' },
        { t: 'It plans', d: 'Checks balances, upcoming bills and card status, and identifies risks.' },
        { t: 'You approve', d: 'A clear summary with amounts and fees, confirmed with biometrics.' },
        { t: 'It executes & logs', d: 'The action runs instantly, with a receipt and an audit entry.' },
      ],
      prefs: 'Preferences',
      language: 'Language',
      appearance: 'Appearance',
      light: 'Light',
      dark: 'Dark',
      install: 'Install the app',
      installD: 'Add Najma AI to your home screen for full-screen access.',
      installBtn: 'Install',
      copy: '© 2026 Najma AI. Concept demo with sample data.',
    },
  },

  ar: {
    dir: 'rtl',
    name: 'نجمة AI',
    demo: 'عرض تجريبي · بيانات نموذجية',
    langBtn: 'EN',
    langAria: 'View the app in English',
    tabs: { home: 'الرئيسية', assistant: 'نجمة AI', activity: 'النشاط', security: 'الأمان' },
    home: {
      greet: ['صباح الخير', 'مساء الخير', 'مساء الخير'],
      sub: 'إليك نظرة عامة على أموالك',
      total: 'إجمالي الرصيد',
      hide: 'إخفاء الأرصدة',
      show: 'إظهار الأرصدة',
      cur: 'د.ك',
      accounts: [
        { name: 'الحساب الجاري', no: '•• 0921', bal: '1,840.500' },
        { name: 'التوفير عالي العائد', no: '•• 3310', bal: '2,375.250' },
      ],
      card: 'فيزا مدين •• 4417',
      cardState: 'نشطة',
      cardSub: 'بطاقة مدين · الجاري •• 0921',
      qa: [
        { label: 'تحويل', k: 'move' },
        { label: 'تجميد البطاقة', k: 'freeze' },
        { label: 'تحليلات', k: 'dining' },
        { label: 'اعتراض', k: 'dispute' },
      ],
      sugTitle: 'توصيات نجمة AI',
      sug: [
        { t: 'خصم غير معروف', d: '42.900 د.ك · تاجر إلكتروني جديد · 2:13 صباحًا', a: 'مراجعة', k: 'dispute', tone: 'warn' },
        { t: 'سيولة غير مستغلة في الحساب الجاري', d: 'يمكنك تحويل 250 د.ك إلى التوفير بأمان', a: 'تحويل', k: 'move', tone: 'info' },
        { t: 'إنفاق المطاعم أعلى بـ 18٪ من المتوسط', d: '202.500 د.ك حتى الآن في ديسمبر', a: 'تحليل', k: 'dining', tone: 'info' },
      ],
      recent: 'أحدث المعاملات',
      seeAll: 'عرض الكل',
      welcome: 'أهلًا بعودتك',
      month: 'هذا الشهر',
      monthName: 'ديسمبر',
      income: 'الدخل',
      spending: 'الإنفاق',
      trend: '+3.2٪ هذا الشهر',
      groups: ['اليوم', 'أمس', 'سابقًا'],
      more: 'توصيات أخرى',
      tx: [
        { t: 'تاجر إلكتروني', d: '2:13 صباحًا · قيد المراجعة', amt: '-42.900', kind: 'flag', g: 0, ic: 'shop' },
        { t: 'متجر بقالة', d: 'بقالة · فيزا •• 4417', amt: '-23.400', kind: 'out', g: 1, ic: 'cart' },
        { t: 'توصيل طعام', d: 'مطاعم · فيزا •• 4417', amt: '-6.750', kind: 'out', g: 1, ic: 'food' },
        { t: 'إيداع الراتب', d: '10 ديسمبر · دخل', amt: '+1,450.000', kind: 'in', g: 2, ic: 'salary' },
        { t: 'الكهرباء والماء', d: '9 ديسمبر · فواتير', amt: '-18.000', kind: 'out', g: 2, ic: 'bill' },
      ],
    },
    chat: {
      status: 'وضع الوكيل · جلسة موثّقة',
      newChat: 'محادثة جديدة',
      label: 'اكتب رسالة إلى نجمة AI',
      placeholder: 'اطلب من نجمة AI إنجاز شيء…',
      send: 'إرسال',
      work: 'جارٍ العمل…',
      checks: (n, t) => `${n} فحوصات · ${t} ث`,
      need: 'بحاجة لموافقتك',
      no: 'ليس الآن',
      cancel: 'أُلغي. لم يتغير شيء.',
      face: 'بصمة الوجه',
      faceS: 'جارٍ التأكيد على جهازك',
      ok: 'تمت الموافقة · سُجّل في سجل التدقيق',
      hi: 'مرحبًا، أنا نجمة AI. أخبرني بما تحتاجه وسأتولى الأمر. أنت توافق على أي عملية تنقل الأموال.',
      free: 'سأتمكن من تنفيذ هذا النوع من الطلبات قريبًا. حاليًا في هذا العرض أستطيع تجميد البطاقات وتحويل الأموال وتحليل الإنفاق وتقديم الاعتراضات. اختر أحدها بالأسفل أو صِفه بكلماتك.',
      dTitle: 'إنفاق المطاعم حتى الآن: 202.500 د.ك',
      dBadge: '+18٪ عن المتوسط',
      dBars: ['المطاعم', 'التوصيل', 'المقاهي'],
      dText: 'التوصيل هو الأكثر ارتفاعًا: 11 طلبًا، معظمها بعد 10 مساءً. متوسطك لآخر 3 أشهر 171.600 د.ك.',
      note: 'عرض تفاعلي · بيانات حساب تجريبية',
      S: {
        freeze: {
          chip: 'جمّد بطاقتي المفقودة واطلب بديلة',
          intro: 'حاضر. سأقفل البطاقة أولًا حتى لا تمر أي عملية أخرى.',
          title: 'تأمين البطاقة •• 4417',
          steps: ['تحققت من جلستك (جهاز موثوق + قياسات حيوية)', 'حدّدت بطاقة فيزا مدين •• 4417', 'جمّدت البطاقة: حُظرت جميع المدفوعات الجديدة', 'فحصت آخر 24 ساعة: لا خصومات غير مألوفة', 'جهّزت طلب بطاقة بديلة'],
          confirm: { h: 'طلب بطاقة بديلة', rows: [['البطاقة', 'فيزا مدين •• 4417'], ['التوصيل', 'العنوان المحفوظ · 2–3 أيام عمل'], ['الرسوم', '0.000 د.ك']], btn: 'أكّد ببصمة الوجه', face: true },
          done: 'تم. بطاقتك القديمة محظورة نهائيًا والجديدة في الطريق. سأنقل اشتراكاتك الثلاثة إليها فور تفعيلها.',
        },
        move: {
          chip: 'حوّل 250 د.ك إلى التوفير عالي العائد',
          intro: 'بالتأكيد. دعني أتأكد أولًا أن ذلك لن يتركك بلا هامش.',
          title: 'تخطيط التحويل',
          steps: ['راجعت الحساب الجاري •• 0921: المتاح 1,840.500 د.ك', 'حجزت 650.000 د.ك للإيجار المستحق في 28', 'تأكدت أن الرصيد يبقى فوق حدك الأدنى 300 د.ك', 'جهّزت تحويلًا داخليًا فوريًا'],
          confirm: { h: 'تحويل إلى التوفير عالي العائد', rows: [['من', 'الجاري •• 0921'], ['إلى', 'التوفير عالي العائد •• 3310'], ['المبلغ', '250.000 د.ك'], ['الرصيد بعد التحويل', '1,590.500 د.ك']], btn: 'أكّد ببصمة الوجه', face: true },
          done: 'تم التحويل. 250.000 د.ك تحقق الآن عائدًا في حساب التوفير •• 3310. هل أكرر هذا في كل يوم راتب؟',
        },
        dining: {
          chip: 'حلّل إنفاقي على المطاعم هذا الشهر',
          intro: 'أجلب معاملات هذا الشهر الآن.',
          title: 'تحليل إنفاق ديسمبر على المطاعم',
          steps: ['جلبت 38 معاملة بطاقة منذ 1 ديسمبر', 'صنّفت المطاعم والتوصيل والمقاهي', 'قارنت بمتوسط آخر 3 أشهر'],
          insight: true,
          confirm: { h: 'تحديد ميزانية للمطاعم؟', rows: [['الحد الشهري', '180.000 د.ك'], ['التنبيه', 'عند بلوغ 75٪'], ['يبدأ من', '1 يناير']], btn: 'وافق على الميزانية' },
          done: 'تم تحديد الميزانية. سأنبهك عند 135 د.ك وأقترح بدائل أوفر لليالي التوصيل.',
        },
        dispute: {
          chip: 'اعترض على خصم لا أعرفه',
          intro: 'لنراجع خصوماتك الأخيرة.',
          title: 'التحقيق في الخصومات',
          steps: ['فحصت آخر 30 يومًا على البطاقة •• 4417', 'رصدت 42.900 د.ك · تاجر إلكتروني جديد · 2:13 صباحًا', 'قارنت بتجارك المعتادين: لا سجل سابق', 'أوقفت المدفوعات الإلكترونية على هذه البطاقة', 'صغت الاعتراض مع أدلة المعاملة'],
          confirm: { h: 'تقديم الاعتراض', rows: [['الخصم', '42.900 د.ك'], ['السبب', 'معاملة غير معروفة'], ['رصيد مؤقت', 'إن كنت مؤهلًا، خلال يومي عمل']], btn: 'أكّد ببصمة الوجه', face: true },
          done: 'تم تقديم الاعتراض. المرجع ND-20418. سأبلغك هنا فور رد التاجر.',
        },
      },
    },
    activity: {
      title: 'سجل التدقيق',
      lede: 'كل خطة وفحص وإجراء يقوم به نجمة AI موثّق بالوقت وقابل للمراجعة هنا.',
      today: 'اليوم',
      items: [
        { time: '18:05', t: 'اكتشاف اشتراك مكرر', d: 'خطتا موسيقى، تتجددان في 15 ديسمبر', s: 'مقترح', ok: false },
        { time: '13:40', t: 'رصد خصم مشبوه', d: '42.900 د.ك · تاجر إلكتروني جديد', s: 'بانتظارك', ok: false },
        { time: '11:02', t: 'تحويل 250.000 د.ك إلى التوفير', d: 'اجتاز فحص الهامش · الإيجار مستحق في 28', s: 'تمت الموافقة', ok: true },
        { time: '09:14', t: 'طلب بطاقة بديلة', d: 'تأكيد ببصمة الوجه على الآيفون', s: 'تمت الموافقة', ok: true },
        { time: '09:14', t: 'تجميد البطاقة •• 4417', d: 'طُلب في المحادثة · بطاقة مفقودة', s: 'تمت الموافقة', ok: true },
      ],
      undo: 'يمكن التراجع عن الإجراءات المؤهلة خلال المهلة الموضحة في كل إيصال.',
    },
    security: {
      title: 'الأمان والتحكم',
      lede: 'المساعد القادر على نقل الأموال يحتاج ضوابط أقوى من روبوت المحادثة. صُمم نجمة AI بحيث لا تعني الاستقلالية أبدًا فقدان السيطرة.',
      trust: [
        { t: 'الموافقة البشرية أولًا', d: 'يُحضّر نجمة AI كل معاملة، لكنك وحدك من يطلقها. ولا تُتجاوز أبدًا حدودك ومستفيدوك.' },
        { t: 'التأكيد بالقياسات الحيوية', d: 'نقل الأموال وتغييرات البطاقة تتطلب بصمة الوجه أو الإصبع على جهازك.' },
        { t: 'تشفير شامل', d: 'المحادثات وبيانات الحساب مشفّرة أثناء النقل والتخزين، ولا تُستخدم لتدريب نماذج خارجية.' },
        { t: 'سجل تدقيق كامل', d: 'كل خطة وفحص وإجراء موثّق بالوقت وقابل للمراجعة في التطبيق.' },
      ],
      howTitle: 'كيف يعمل نجمة AI',
      how: [
        { t: 'تطلب', d: 'اكتب هدفك، مثل «حوّل 250 دينارًا إلى التوفير» أو «فقدت بطاقتي».' },
        { t: 'يخطط', d: 'يتحقق من الأرصدة والفواتير القادمة وحالة البطاقة، ويرصد المخاطر.' },
        { t: 'توافق', d: 'ملخص واضح بالمبالغ والرسوم، يُؤكَّد بالقياسات الحيوية.' },
        { t: 'ينفّذ ويسجّل', d: 'يُنفَّذ الإجراء فورًا، مع إيصال وقيد في سجل التدقيق.' },
      ],
      prefs: 'التفضيلات',
      language: 'اللغة',
      appearance: 'المظهر',
      light: 'فاتح',
      dark: 'داكن',
      install: 'تثبيت التطبيق',
      installD: 'أضف نجمة AI إلى شاشتك الرئيسية لتجربة بملء الشاشة.',
      installBtn: 'تثبيت',
      copy: '© 2026 نجمة AI. عرض تجريبي ببيانات نموذجية.',
    },
  },
};

/** Route free text typed in the chat to a demo scenario. */
export function matchScenario(text: string): Scn | null {
  const t = text.toLowerCase();
  if (/lost|stolen|freeze|block|replace|فقد|ضاع|ضايع|سرق|جمد|جمّد|تجميد|أوقف|اوقف|بديل/.test(t)) return 'freeze';
  if (/dispute|recogni|fraud|suspicious|charge|اعتراض|اعترض|احتيال|مشبوه|خصم|ما أعرف|لا أعرف/.test(t)) return 'dispute';
  if (/dining|restaurant|food|spend|budget|analy|مطعم|مطاعم|أكل|اكل|إنفاق|انفاق|صرف|ميزانية|حلل|حلّل|تحليل/.test(t)) return 'dining';
  if (/move|transfer|save|saving|send|kwd|حول|حوّل|تحويل|ادخار|توفير|أرسل|ارسل|دينار|د\.ك/.test(t)) return 'move';
  return null;
}
