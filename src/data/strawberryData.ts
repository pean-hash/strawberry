export interface CultivationStage {
  id: string;
  stepNumber: string;
  title: string;
  timing: string;
  tempRange: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  keyRules: {
    label: string;
    detail: string;
  }[];
  mistakeToAvoid: string;
  npkRatio: string;
}

export interface StrawberryVariety {
  id: string;
  name: string;
  scientificOrOrigin: string;
  category: 'beginner' | 'aromatic' | 'everbearing';
  categoryLabel: string;
  brix: string;
  fruitWeight: string;
  diseaseResistance: string;
  bestMethod: string;
  harvestWindow: string;
  notes: string;
}

export interface PestIssue {
  id: string;
  name: string;
  symptomCategory: 'leaf' | 'fruit' | 'root' | 'flower';
  symptomCategoryLabel: string;
  severity: 'high' | 'medium';
  severityLabel: string;
  earlySigns: string;
  rootCause: string;
  organicAction: string;
}

export interface ChecklistItem {
  id: string;
  phase: string;
  task: string;
  spec: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_strawberry_cultivation_1795759606987.jpg';

export const CULTIVATION_STAGES: CultivationStage[] = [
  {
    id: 'prep',
    stepNumber: '01',
    title: '選苗與土壤消毒準備',
    timing: '定植前 14 天 · 秋季涼爽時節',
    tempRange: '18°C – 25°C',
    summary:
      '挑選根系雪白旺盛、帶有 3 至 4 片完整展開葉片、且莖冠（芽心）直徑達 0.8 公分以上的健康無病假植苗。定植前兩週完成土壤翻耕與日曬消毒，避免連作障礙。',
    image: '/src/assets/images/stage_seedling_crown_1795759608247.jpg',
    imageAlt: '健康草莓裸根苗展示白色鬚根與中心芽心結構',
    keyRules: [
      {
        label: '苗株檢視',
        detail: '優先選擇穴盤育苗（帶土團），移植成活率達 95% 以上，葉柄粗短且無紅蜘蛛或炭疽病斑。',
      },
      {
        label: '容器規格',
        detail: '盆栽單株口徑需 ≥ 18–20 公分、深度 ≥ 20 公分；高畦露地建議畦高 25–30 公分以利排水。',
      },
      {
        label: '酸鹼度校準',
        detail: '目標土壤 pH 值 5.5–6.5（微酸性），過酸可混入少許苦土石灰，過鹼則增加酸性泥炭土比例。',
      },
    ],
    mistakeToAvoid: '切忌使用未經發酵的生雞糞或黏重園土直接種植，極易造成肥傷燒根與積水爛根。',
    npkRatio: '基肥緩釋均衡型 (N-P-K 14-14-14)',
  },
  {
    id: 'planting',
    stepNumber: '02',
    title: '定植深度與弓背朝向',
    timing: '第 1 – 14 天 · 緩苗生根期',
    tempRange: '15°C – 22°C',
    summary:
      '草莓定植有兩大鐵律：「深不埋心、淺不露根」以及「弓背朝向溝側（盆緣）」。定植後隨即澆透定根水，前 3 天適度遮陰 50% 以降低蒸散壓力。',
    image: '/src/assets/images/stage_seedling_crown_1795759608247.jpg',
    imageAlt: '草莓苗定植前根系與芽心基準位置特寫',
    keyRules: [
      {
        label: '芽心齊平土面',
        detail: '將莖冠中段與介質表面切齊，確保新葉生長點露在空氣中，同時所有白色吸收根完全埋入土中。',
      },
      {
        label: '弓背朝外原則',
        detail: '觀察草莓莖基部自然彎曲的「弓背」，將弓背朝向花盆外側或畦溝方向，未來花序與果實就會自然向外垂掛。',
      },
      {
        label: '株距保留通風',
        detail: '露地或長槽種植株距維持 25–30 公分，避免葉片重疊導致白粉病與灰黴病滋生。',
      },
    ],
    mistakeToAvoid: '澆水時不可直接強力沖刷芽心或將泥土覆蓋在生長點上，否則容易引發心腐病死亡。',
    npkRatio: '暫不追肥 · 僅施用開根素或海藻精稀釋液',
  },
  {
    id: 'vegetative',
    stepNumber: '03',
    title: '營養生長與走莖摘除',
    timing: '第 15 – 45 天 · 葉冠擴張期',
    tempRange: '15°C – 24°C',
    summary:
      '緩苗完成後，植株開始大量抽生新葉並累積光合產物。此階段需及時清除老葉與無用的走莖（匍匐莖），把養分集中回中心芽，為花芽分化儲備能量。',
    keyRules: [
      {
        label: '摘除走莖',
        detail: '發現由葉腋抽出的細長走莖，從基部剪除，避免與母株爭奪氮素與碳水化合物（除非要繁殖新苗）。',
      },
      {
        label: '乾濕交替給水',
        detail: '表土微乾（約指節深 2 公分無濕冷感）再於早晨澆透，傍晚前葉片必須乾燥，夜間避免積水。',
      },
      {
        label: '鋪設乾淨覆蓋物',
        detail: '在土表鋪設乾燥稻草、椰殼絲或銀黑雙面布，可抑制雜草、調節地溫並防止果實接觸濕土腐爛。',
      },
    ],
    mistakeToAvoid: '過量施用高氮肥會導致「徒長葉片卻不開花」，葉色過於墨綠肥大反而是花芽分化的警訊。',
    npkRatio: '高氮低磷鉀葉肥轉向均衡 (20-20-20)',
  },
  {
    id: 'flowering',
    stepNumber: '04',
    title: '花芽分化與人工授粉',
    timing: '第 45 – 70 天 · 現蕾開花期',
    tempRange: '12°C – 20°C',
    summary:
      '短日照與低溫誘導花芽分化後，花梗抽出綻放五瓣白花。花期對水分極度敏感，且若缺乏蜜蜂等昆蟲授粉，必須在晴天上午進行人工授粉以防畸形果。',
    image: '/src/assets/images/stage_flowering_pollination_1795759608623.jpg',
    imageAlt: '蜜蜂正在白色五瓣草莓花朵上採蜜授粉',
    keyRules: [
      {
        label: '晴天上午授粉',
        detail: '每日上午 9:00–11:00 花粉活性最高時，用乾淨極軟水彩筆或棉花棒輕輕繞花蕊柱頭轉 2–3 圈。',
      },
      {
        label: '花期嚴禁噴水淋花',
        detail: '直接對花朵灑水會沖散花粉並造成柱頭吸水破裂，澆水務必沿盆緣緩慢注入根際。',
      },
      {
        label: '疏花保留主蕾',
        detail: '每支花序保留前 5–7 朵強壯花蕾，將末端細小弱花剪除，單株維持 1–2 支花序最理想。',
      },
    ],
    mistakeToAvoid: '花期若遇低於 5°C 寒流或高於 30°C 悶熱環境，會導致花粉敗育，使果實呈現「黑心花」或單側凹陷。',
    npkRatio: '高磷促花開花肥 (N-P-K 10-30-20) + 硼鈣微量元素',
  },
  {
    id: 'fruiting',
    stepNumber: '05',
    title: '疏果留強與高鉀膨果',
    timing: '第 70 – 95 天 · 幼果膨大期',
    tempRange: '14°C – 22°C',
    summary:
      '授粉成功後花瓣脫落，花托開始膨大成綠果。這時是決定草莓「大小與甜度」的關鍵期，需要補充充足鉀肥與鈣肥，並果斷疏除畸形小果。',
    keyRules: [
      {
        label: '精準疏果',
        detail: '每支花梗最終保留 3–5 顆形狀端正的健壯幼果，將發育不良的畸形果、僵果及早剪去。',
      },
      {
        label: '補充鈣與鉀元素',
        detail: '高鉀肥促進糖分向果實轉運；搭配葉面噴施螯合鈣（避開正午），可提升果肉硬度與耐儲運度。',
      },
      {
        label: '果柄墊高防護',
        detail: '當果實漸重下垂時，確保果實落在稻草或塑膠托架上，避免被盆緣銳邊割傷果梗。',
      },
    ],
    mistakeToAvoid: '果實膨大期若水分忽乾忽濕（旱後突澆大水），極易造成裂果與果實風味淡薄。',
    npkRatio: '高鉀膨果甜度肥 (N-P-K 12-10-30) + 鈣鎂',
  },
  {
    id: 'harvest',
    stepNumber: '06',
    title: '完全轉色採收與下輪養護',
    timing: '第 95 天起 · 連續採收期',
    tempRange: '12°C – 20°C',
    summary:
      '草莓不具備後熟能力（採下後不會再變甜），務必待果面 90% 以上轉為鮮紅有光澤時才採收。採收一輪後適度追肥，可迎接第二、三批花序。',
    image: '/src/assets/images/stage_harvest_ripening_1795759609317.jpg',
    imageAlt: '清晨採收置於木盒中的鮮紅草莓與修枝剪',
    keyRules: [
      {
        label: '帶蒂剪下採收',
        detail: '趁清晨溫度低、果肉緊實時，用小剪刀在果萼上方約 1 公分處剪斷果梗，切勿用力硬扯傷及植株。',
      },
      {
        label: '保留功能葉數',
        detail: '每次採果後修剪該果梗基部已衰老發黃的 1–2 片老葉，全株保持 6–8 片健康綠葉維持光合產能。',
      },
      {
        label: '兩批花序間補肥',
        detail: '第一批果實採收過半時，補充均衡有機液肥或緩釋肥，支援下一輪花梗抽出與結實。',
      },
    ],
    mistakeToAvoid: '切勿在烈日正午採收或直接沖洗未立即食用的草莓，表皮吸水後極易軟爛發黴。',
    npkRatio: '均衡液肥 (15-15-15) 與高鉀肥輪替',
  },
];

export const STRAWBERRY_VARIETIES: StrawberryVariety[] = [
  {
    id: 'toyonoka',
    name: '豐香 (Toyonoka)',
    scientificOrOrigin: '日本系經典品種 · 台灣傳統主流',
    category: 'aromatic',
    categoryLabel: '香氣濃郁',
    brix: '11° – 13° Brix',
    fruitWeight: '15 – 22 g',
    diseaseResistance: '中弱（需嚴防白粉病與炭疽病）',
    bestMethod: '通風陽台盆栽或防雨設施栽培',
    harvestWindow: '12 月 – 翌年 3 月',
    notes: '果肉細緻多汁、帶有濃厚奶香與經典草莓甜酸平衡，但對濕熱與病害較敏感，需要細心通風管理。',
  },
  {
    id: 'xiangshui',
    name: '香水 (Scented)',
    scientificOrOrigin: '早生抗病強健種 · 台灣商業主力',
    category: 'beginner',
    categoryLabel: '新手首選',
    brix: '9° – 11.5° Brix',
    fruitWeight: '18 – 28 g',
    diseaseResistance: '強健（較耐濕熱、結果期長）',
    bestMethod: '露地高畦、頂樓全日照或大盆栽',
    harvestWindow: '11 月 – 翌年 4 月',
    notes: '植株生命力強、果型碩大圓錐形且產量穩定，非常適合首次嘗試種植的新手，果肉較脆爽耐放。',
  },
  {
    id: 'miho',
    name: '美姬 (Miho)',
    scientificOrOrigin: '豐香與香水優點交配育成',
    category: 'aromatic',
    categoryLabel: '香氣濃郁',
    brix: '11° – 13.5° Brix',
    fruitWeight: '18 – 25 g',
    diseaseResistance: '中上（抗病力優於豐香）',
    bestMethod: '陽台槽植或溫室高架栽培',
    harvestWindow: '12 月 – 翌年 4 月',
    notes: '承襲豐香的柔和蜜香並改善硬度與抗病性，轉色均勻亮麗，酸度極低適合鮮食。',
  },
  {
    id: 'awayuki',
    name: '淡雪 (Awayuki)',
    scientificOrOrigin: '日本鹿兒島白粉紅品種',
    category: 'aromatic',
    categoryLabel: '香氣濃郁',
    brix: '10.5° – 12.5° Brix',
    fruitWeight: '15 – 20 g',
    diseaseResistance: '中等（需避免強光直曬過久）',
    bestMethod: '控溫盆栽或半日照遮陰網設施',
    harvestWindow: '1 月 – 3 月',
    notes: '成熟時呈現櫻花粉白果皮與雪白果肉，籽呈鮮紅色為成熟判斷標誌，酸度極低帶有水蜜桃清香。',
  },
  {
    id: 'albion',
    name: '阿爾比恩 (Albion)',
    scientificOrOrigin: '日中性四季草莓 (Day-Neutral)',
    category: 'everbearing',
    categoryLabel: '四季可結果',
    brix: '9.5° – 12° Brix',
    fruitWeight: '20 – 26 g',
    diseaseResistance: '強（抗枯萎病與根腐病佳）',
    bestMethod: '高緯度或涼爽區域全日照盆栽',
    harvestWindow: '春、秋、冬三季皆可開花（氣溫 < 26°C）',
    notes: '不受日照長度限制，只要日均溫維持在 15–25°C 間便能持續分化花芽，適合冷涼地區陽台長期採收。',
  },
];

export const PEST_ISSUES: PestIssue[] = [
  {
    id: 'powdery-mildew',
    name: '白粉病',
    symptomCategory: 'leaf',
    symptomCategoryLabel: '葉片異常',
    severity: 'high',
    severityLabel: '高傳染風險',
    earlySigns: '葉背出現白色粉狀菌斑，葉緣向上捲曲呈湯匙狀，嚴重時果實表面覆蓋白粉失去光澤。',
    rootCause: '日夜溫差大（15–22°C）、通風不良與氮肥過多造成葉片組織柔嫩。',
    organicAction: '立即摘除病葉裝袋密封丟棄；每 5 天噴灑稀釋 500 倍枯草桿菌或葵無露，加強株間通風。',
  },
  {
    id: 'spider-mite',
    name: '紅蜘蛛（二點葉蟎）',
    symptomCategory: 'leaf',
    symptomCategoryLabel: '葉片異常',
    severity: 'high',
    severityLabel: '乾燥季高發',
    earlySigns: '老葉表面出現細密黃白色針刺狀褪綠斑點，翻開葉背可見極微小紅褐色移動點與細絲網。',
    rootCause: '氣候乾燥高溫（> 25°C）、長期只澆根部不清洗葉背，使葉蟎迅速繁衍。',
    organicAction: '使用高壓細水柱朝「葉背」沖洗物理驅除；連續施用苦楝油或狹窄蒸餾礦物油均勻覆蓋葉背。',
  },
  {
    id: 'gray-mold',
    name: '灰黴病',
    symptomCategory: 'fruit',
    symptomCategoryLabel: '果實腐爛',
    severity: 'high',
    severityLabel: '潮濕季高發',
    earlySigns: '接近土壤或成熟果實出現水浸狀褐斑，迅速軟腐並長出灰色絨毛狀黴層。',
    rootCause: '連續陰雨、濕度 > 85%、殘留花瓣黏附果面或果實直接接觸潮濕土壤。',
    organicAction: '授粉完成後輕輕撥除凋謝花瓣；果下墊稻草架高；剪除腐果並改善排水與早晨給水習慣。',
  },
  {
    id: 'anthracnose',
    name: '炭疽病（萎凋立枯）',
    symptomCategory: 'root',
    symptomCategoryLabel: '根部萎凋',
    severity: 'high',
    severityLabel: '致死性病害',
    earlySigns: '白天高溫時全株突然垂軟萎凋（晚上看似恢復，數日後永久枯死），橫切莖冠內部呈紅褐色壞死。',
    rootCause: '高溫高濕期（> 28°C）雨水飛濺傳播病原菌，或購入已帶原之種苗。',
    organicAction: '發現病株務必連盆連土全株銷毀，不可再利用舊土；夏季育苗務必搭設防雨棚避免雨水噴濺。',
  },
  {
    id: 'malformed-fruit',
    name: '授粉不良畸形果',
    symptomCategory: 'flower',
    symptomCategoryLabel: '花朵畸形',
    severity: 'medium',
    severityLabel: '品質影響',
    earlySigns: '果實單側膨大、尖端凹陷扭曲或表面呈現不均勻凹凸，部分區域瘦果（芝麻籽）發育停滯。',
    rootCause: '花期氣溫過低（< 10°C）或過高（> 30°C）、缺乏授粉昆蟲、或花期誤噴農藥與直接澆水淋花。',
    organicAction: '於晴朗上午 9–11 點進行人工軟毛筆輔助授粉；已嚴重畸形之幼果及早摘除以節省養分。',
  },
  {
    id: 'aphid-thrips',
    name: '蚜蟲與花薊馬',
    symptomCategory: 'flower',
    symptomCategoryLabel: '花朵畸形',
    severity: 'medium',
    severityLabel: '媒介病毒',
    earlySigns: '嫩葉心芽群聚綠色或黑色小蟲並伴隨黏膩蜜露（引來螞蟻），或花蕊變褐乾枯導致果實表皮粗糙。',
    rootCause: '新梢嫩葉富含游離氮素吸引刺吸式害蟲，或周邊雜草未清除成為蟲源。',
    organicAction: '懸掛黃色與藍色黏蟲板進行誘殺；針對嫩芽噴灑苦楝油或無患子稀釋液，並清除盆周雜草。',
  },
];

export const PLANTING_CHECKLIST: ChecklistItem[] = [
  {
    id: 'chk-pot',
    phase: '容器與排水',
    task: '盆器深度 ≥ 20 公分且底部具備足夠排水孔',
    spec: '單株盆徑建議 18–20cm，避免使用無孔裝飾花盆',
  },
  {
    id: 'chk-soil',
    phase: '介質與酸鹼',
    task: '配置疏鬆透氣介質（泥炭土＋珍珠石＋腐熟堆肥）',
    spec: 'pH 值維持 5.5–6.5，捏緊鬆手即散不結塊',
  },
  {
    id: 'chk-sun',
    phase: '日照條件',
    task: '確認每日有 6 小時以上充足散射或直射日光',
    spec: '日照不足將導致徒長且甜度低於 7° Brix',
  },
  {
    id: 'chk-crown',
    phase: '定植技巧',
    task: '落實「深不埋心、淺不露根」與弓背朝外原則',
    spec: '莖冠中心生長點切齊土面，不覆蓋泥土',
  },
  {
    id: 'chk-water',
    phase: '給水節奏',
    task: '定植後澆透定根水，日常採「早晨沿盆緣澆水」',
    spec: '傍晚葉面保持乾燥，減少灰黴與白粉病',
  },
  {
    id: 'chk-mulch',
    phase: '護果與修剪',
    task: '土面鋪設稻草或椰絲並及時剪除初期細弱走莖',
    spec: '確保未來果實懸空不接觸潮濕土壤',
  },
];
