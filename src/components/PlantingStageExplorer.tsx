import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import { CULTIVATION_STAGES } from '../data/strawberryData';
import { ResilientImage } from './ResilientImage';

type DepthMode = 'deep' | 'optimal' | 'shallow';

const DEPTH_DIAGNOSTICS: Record<
  DepthMode,
  {
    label: string;
    statusText: string;
    statusType: 'nominal' | 'warning';
    crownOffsetY: number;
    description: string;
    consequence: string;
  }
> = {
  deep: {
    label: '過深（埋沒芽心）',
    statusText: '▲ 芽心窒息與心腐病高風險',
    statusType: 'warning',
    crownOffsetY: 32,
    description: '中心新葉生長點被濕潤土壤掩埋，澆水時泥沙直接淤積於葉鞘內。',
    consequence: '7–14 天內極易引發中心芽腐爛死亡，新葉無法正常抽生。',
  },
  optimal: {
    label: '標準（芽心齊平土面）',
    statusText: '● 適宜定植深度',
    statusType: 'nominal',
    crownOffsetY: 0,
    description: '莖冠（芽心）中段與介質表面切齊，呼吸點裸露於空氣，下方白色鬚根完整覆土。',
    consequence: '根系吸水穩固、新葉與花序抽生順暢，成活率可達 95% 以上。',
  },
  shallow: {
    label: '過淺（根冠裸露）',
    statusText: '▲ 根系乾枯與植株倒伏風險',
    statusType: 'warning',
    crownOffsetY: -26,
    description: '上部鬚根暴露在空氣與日照下，介質與根系接觸面積不足。',
    consequence: '吸水與固著能力下降，日曬後易快速失水萎凋，新根無法向下伸展。',
  },
};

export function PlantingStageExplorer() {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [depthMode, setDepthMode] = useState<DepthMode>('optimal');

  const activeStage = CULTIVATION_STAGES[activeStageIndex];
  const depthInfo = DEPTH_DIAGNOSTICS[depthMode];

  return (
    <section id="stages" className="py-16 lg:py-24 border-t border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium tracking-wide text-rose-700 mb-2">
            完整栽培週期 · 約 95 至 120 天
          </p>
          <h2 className="text-3xl lg:text-4xl font-semibold text-slate-900 tracking-tight text-balance">
            草莓從選苗到採收的六個關鍵階段
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            點選下方各栽培階段，檢視對應的溫度門檻、肥培比例與田間實務細節；右側解剖圖可即時測試「定植深度」對芽心與根系的影響。
          </p>
        </div>

        {/* Interactive Stage Selector Tabs */}
        <div
          role="tablist"
          aria-label="草莓栽培六階段"
          className="flex items-center gap-1 p-1.5 bg-slate-100 rounded-xl overflow-x-auto mb-10 border border-slate-200"
        >
          {CULTIVATION_STAGES.map((stage, index) => {
            const isSelected = index === activeStageIndex;
            return (
              <button
                key={stage.id}
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveStageIndex(index)}
                className={`px-4 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span className="font-mono tabular-nums mr-1.5 text-xs text-rose-700">
                  {stage.stepNumber}.
                </span>
                {stage.title}
              </button>
            );
          })}
        </div>

        {/* Active Stage Split Detail + Crown Depth Interactive Lab */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Columns: Stage Instructions & Key Metrics */}
          <div className="lg:col-span-7 space-y-8">
            <div className="border border-slate-200 rounded-xl bg-slate-50/70 p-6 lg:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-3">
                <span className="font-mono tabular-nums text-rose-700 font-medium">
                  階段 {activeStage.stepNumber}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeStage.timing}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">適溫 {activeStage.tempRange}</span>
              </div>

              <h3 className="text-2xl font-semibold text-slate-900 mb-3">
                {activeStage.title}
              </h3>

              <p className="text-base text-slate-700 leading-relaxed mb-6">
                {activeStage.summary}
              </p>

              <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                {activeStage.keyRules.map((rule) => (
                  <div key={rule.label} className="py-4 grid grid-cols-1 sm:grid-cols-4 gap-2">
                    <div className="text-sm font-semibold text-slate-900 sm:col-span-1">
                      {rule.label}
                    </div>
                    <div className="text-sm text-slate-600 leading-relaxed sm:col-span-3">
                      {rule.detail}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-lg bg-white border border-slate-200">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 mb-1.5">
                    <Info className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>本階段肥培重點</span>
                  </div>
                  <p className="text-sm text-slate-700 font-mono tabular-nums">
                    {activeStage.npkRatio}
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-rose-50/70 border border-rose-200">
                  <div className="flex items-center gap-2 text-xs font-semibold text-rose-900 mb-1.5">
                    <AlertTriangle className="w-4 h-4 text-rose-700 shrink-0" />
                    <span>常見失誤避坑</span>
                  </div>
                  <p className="text-sm text-rose-900/90 leading-relaxed">
                    {activeStage.mistakeToAvoid}
                  </p>
                </div>
              </div>
            </div>

            {activeStage.image && (
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-white">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <ResilientImage
                    src={activeStage.image}
                    alt={activeStage.imageAlt || activeStage.title}
                    fallbackTitle={activeStage.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-5 py-3 border-t border-slate-200 text-xs text-slate-600 flex items-center justify-between gap-4">
                  <span>實務圖例：{activeStage.imageAlt}</span>
                  <span className="font-mono tabular-nums text-slate-500 whitespace-nowrap shrink-0">
                    階段 {activeStage.stepNumber} / 06
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Right 5 Columns: Interactive Crown Depth Cross-Section Diagram */}
          <div className="lg:col-span-5 border border-slate-200 rounded-xl bg-white p-6 lg:p-7">
            <div className="mb-4">
              <p className="text-xs text-slate-500 mb-1">
                互動解剖圖示 · 決定成活率的核心步驟
              </p>
              <h3 className="text-xl font-semibold text-slate-900">
                定植深度測試：深不埋心、淺不露根
              </h3>
            </div>

            {/* Interactive Depth Switcher */}
            <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 mb-5">
              {(['deep', 'optimal', 'shallow'] as DepthMode[]).map((mode) => {
                const active = depthMode === mode;
                const shortLabels: Record<DepthMode, string> = {
                  deep: '過深埋心',
                  optimal: '標準齊平',
                  shallow: '過淺露根',
                };
                return (
                  <button
                    key={mode}
                    onClick={() => setDepthMode(mode)}
                    className={`py-2 px-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {shortLabels[mode]}
                  </button>
                );
              })}
            </div>

            {/* Live SVG Soil Cross-Section */}
            <div className="rounded-lg border border-slate-200 bg-slate-50 overflow-hidden mb-5">
              <svg
                viewBox="0 0 360 250"
                className="w-full h-auto block"
                role="img"
                aria-label={`草莓定植深度剖面示意圖：${depthInfo.label}`}
              >
                {/* Air Backdrop */}
                <rect x="0" y="0" width="360" height="125" fill="#F8FAFC" />

                {/* Soil Layer */}
                <rect x="0" y="125" width="360" height="125" fill="#D6C7B2" />
                <rect x="0" y="125" width="360" height="8" fill="#B69F83" />

                {/* Soil Texture Dots */}
                <circle cx="48" cy="160" r="2" fill="#9C8468" />
                <circle cx="96" cy="195" r="2.5" fill="#9C8468" />
                <circle cx="275" cy="175" r="2" fill="#9C8468" />
                <circle cx="315" cy="210" r="2" fill="#9C8468" />
                <circle cx="145" cy="220" r="2" fill="#9C8468" />

                {/* Soil Line Reference */}
                <line
                  x1="16"
                  y1="125"
                  x2="344"
                  y2="125"
                  stroke="#475569"
                  strokeWidth="1.5"
                  strokeDasharray="5 4"
                />
                <text x="20" y="117" fontSize="11" fill="#475569" fontWeight="500">
                  土面基準線
                </text>

                {/* Movable Plant Assembly */}
                <g
                  style={{
                    transform: `translateY(${depthInfo.crownOffsetY}px)`,
                    transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  {/* Fibrous White Roots */}
                  <g
                    stroke={depthMode === 'shallow' ? '#D97706' : '#FFFFFF'}
                    strokeWidth="2.2"
                    fill="none"
                    strokeLinecap="round"
                  >
                    <path d="M180 132 C175 162, 152 184, 138 205" />
                    <path d="M180 132 C170 165, 165 190, 160 218" />
                    <path d="M180 132 C180 168, 180 198, 182 224" />
                    <path d="M180 132 C190 165, 200 188, 206 216" />
                    <path d="M180 132 C188 158, 212 182, 226 202" />
                  </g>

                  {/* Crown Body */}
                  <path
                    d="M167 132 C166 116, 172 104, 180 102 C188 104, 194 116, 193 132 Z"
                    fill={depthMode === 'deep' ? '#991B1B' : '#78350F'}
                  />

                  {/* Central Growing Bud (芽心) */}
                  <path
                    d="M175 106 C177 92, 183 92, 185 106 Z"
                    fill={depthMode === 'deep' ? '#DC2626' : '#84CC16'}
                  />

                  {/* Left Trifoliate Leaf */}
                  <path
                    d="M174 110 C152 94, 134 78, 124 62"
                    stroke="#15803D"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <ellipse cx="115" cy="56" rx="18" ry="11" transform="rotate(-25 115 56)" fill="#16A34A" />
                  <ellipse cx="132" cy="48" rx="15" ry="9" transform="rotate(15 132 48)" fill="#15803D" />

                  {/* Right Trifoliate Leaf */}
                  <path
                    d="M186 110 C206 94, 224 78, 236 62"
                    stroke="#15803D"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <ellipse cx="245" cy="56" rx="18" ry="11" transform="rotate(25 245 56)" fill="#16A34A" />
                  <ellipse cx="228" cy="48" rx="15" ry="9" transform="rotate(-15 228 48)" fill="#15803D" />

                  {/* Center Upright Leaf */}
                  <path
                    d="M180 104 L180 54"
                    stroke="#15803D"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <ellipse cx="180" cy="42" rx="14" ry="19" fill="#22C55E" />

                  {/* Annotation Arrow to Crown */}
                  <line x1="196" y1="108" x2="245" y2="108" stroke="#0F172A" strokeWidth="1.2" />
                  <circle cx="194" cy="108" r="2.5" fill="#0F172A" />
                  <text x="250" y="112" fontSize="11" fontWeight="600" fill="#0F172A">
                    中心芽心 (生長點)
                  </text>
                </g>

                {/* Soil translucent overlay when deep so buried crown looks submerged */}
                {depthMode === 'deep' && (
                  <rect x="0" y="125" width="360" height="30" fill="#B69F83" fillOpacity="0.58" />
                )}
              </svg>
            </div>

            {/* Dual-Coded Diagnostic Box */}
            <div
              className={`p-4 rounded-lg border ${
                depthInfo.statusType === 'nominal'
                  ? 'bg-emerald-50/70 border-emerald-200'
                  : 'bg-rose-50/70 border-rose-200'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                {depthInfo.statusType === 'nominal' ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-rose-700 shrink-0" />
                )}
                <span
                  className={`text-sm font-semibold ${
                    depthInfo.statusType === 'nominal' ? 'text-emerald-900' : 'text-rose-900'
                  }`}
                >
                  {depthInfo.statusText}
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed mb-2">{depthInfo.description}</p>
              <p className="text-xs text-slate-600 leading-relaxed">
                結果預估：{depthInfo.consequence}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
