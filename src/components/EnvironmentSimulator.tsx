import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react';

type GrowthPhase = 'vegetative' | 'flowering' | 'ripening';

interface Preset {
  id: string;
  label: string;
  temp: number;
  ph: number;
  sunlight: number;
  moisture: number;
  phase: GrowthPhase;
}

const PRESETS: Preset[] = [
  {
    id: 'optimal-winter',
    label: '台灣冬春標準氣候',
    temp: 19,
    ph: 6.0,
    sunlight: 7.5,
    moisture: 62,
    phase: 'ripening',
  },
  {
    id: 'summer-heat',
    label: '夏季陽台高溫逆境',
    temp: 32,
    ph: 6.4,
    sunlight: 9.0,
    moisture: 40,
    phase: 'vegetative',
  },
  {
    id: 'wet-acidic',
    label: '連日陰雨過濕酸性土',
    temp: 16,
    ph: 4.8,
    sunlight: 2.5,
    moisture: 88,
    phase: 'flowering',
  },
];

const PHASE_LABELS: Record<GrowthPhase, string> = {
  vegetative: '營養生長期',
  flowering: '開花授粉期',
  ripening: '轉色成熟期',
};

export function EnvironmentSimulator() {
  const [temp, setTemp] = useState(19);
  const [ph, setPh] = useState(6.0);
  const [sunlight, setSunlight] = useState(7.5);
  const [moisture, setMoisture] = useState(62);
  const [phase, setPhase] = useState<GrowthPhase>('ripening');

  const simulation = useMemo(() => {
    // Temperature score (optimal 15 - 23C; flowering prefers 14 - 20C)
    const idealTemp = phase === 'flowering' ? 17 : 19;
    const tempDiff = Math.abs(temp - idealTemp);
    const tempScore = Math.max(0, 100 - tempDiff * (temp > 26 ? 11 : 7));

    // pH score (optimal 5.5 - 6.5)
    let phScore = 100;
    if (ph < 5.5) phScore = Math.max(15, 100 - (5.5 - ph) * 60);
    if (ph > 6.5) phScore = Math.max(15, 100 - (ph - 6.5) * 65);

    // Sunlight score (optimal 6 - 9 hr)
    const sunScore =
      sunlight >= 6
        ? Math.min(100, 88 + (sunlight - 6) * 3)
        : Math.max(20, (sunlight / 6) * 85);

    // Moisture score (optimal 55 - 70%)
    let moistureScore = 100;
    if (moisture < 55) moistureScore = Math.max(15, 100 - (55 - moisture) * 2.5);
    if (moisture > 70) moistureScore = Math.max(15, 100 - (moisture - 70) * 3.2);

    const vigorIndex = Math.round(
      tempScore * 0.32 + phScore * 0.24 + sunScore * 0.24 + moistureScore * 0.2
    );

    // Estimated Brix sweetness (6.0 to 13.5)
    const brixBase = 5.5 + (sunScore / 100) * 4.5 + (temp <= 22 && temp >= 12 ? 2.4 : 0.6);
    const brixPenalty = moisture > 78 ? 1.5 : 0;
    const estimatedBrix = Math.max(5.5, Math.min(13.8, Number((brixBase - brixPenalty).toFixed(1))));

    // Diagnostics list (never hue-only)
    const alerts: { type: 'nominal' | 'warning'; text: string }[] = [];

    if (temp > 28) {
      alerts.push({
        type: 'warning',
        text: '▲ 高溫逆境（>28°C）：花粉活性下降、抑制花芽分化，需架設 50% 黑網遮陰降溫。',
      });
    } else if (temp < 10) {
      alerts.push({
        type: 'warning',
        text: '▲ 低溫緩長（<10°C）：蜜蜂活動減少、易產生畸形果，建議夜間覆蓋防寒布。',
      });
    }

    if (ph < 5.3) {
      alerts.push({
        type: 'warning',
        text: '▲ 土壤過酸（pH <5.3）：磷、鈣吸收受阻，建議混入少量苦土石灰調節酸鹼值。',
      });
    } else if (ph > 6.8) {
      alerts.push({
        type: 'warning',
        text: '▲ 土壤偏鹼（pH >6.8）：鐵元素固定造成新葉黃化（缺鐵症），應改用酸性泥炭土。',
      });
    }

    if (moisture > 76) {
      alerts.push({
        type: 'warning',
        text: '▲ 積水爛根與灰黴風險（>76%）：根系缺氧易患根腐病，請停止澆水並改善盆底排水。',
      });
    } else if (moisture < 42) {
      alerts.push({
        type: 'warning',
        text: '▲ 乾旱缺水脅迫（<42%）：葉緣焦枯且易誘發紅蜘蛛爆發，應立即晨間澆透。',
      });
    }

    if (sunlight < 4.5) {
      alerts.push({
        type: 'warning',
        text: '▲ 光照不足（<4.5 小時）：葉柄徒長軟弱、果實糖度難以累積，建議移至南向窗台或補植物燈。',
      });
    }

    if (alerts.length === 0) {
      alerts.push({
        type: 'nominal',
        text: '● 適宜生長區間：微酸性透氣基質搭配溫涼氣候，光合產物正穩定轉運至中心芽與果托。',
      });
    }

    // Visual response state for SVG
    const isHeatStressed = temp > 27 || moisture < 40;
    const isWaterlogged = moisture > 78;
    const isHealthy = alerts.every((a) => a.type === 'nominal');

    return {
      vigorIndex,
      estimatedBrix,
      alerts,
      isHeatStressed,
      isWaterlogged,
      isHealthy,
      nutrientFlowSpeed: Math.max(0.3, Math.min(1, vigorIndex / 100)),
    };
  }, [temp, ph, sunlight, moisture, phase]);

  const applyPreset = (p: Preset) => {
    setTemp(p.temp);
    setPh(p.ph);
    setSunlight(p.sunlight);
    setMoisture(p.moisture);
    setPhase(p.phase);
  };

  const resetToDefault = () => applyPreset(PRESETS[0]);

  return (
    <section id="simulator" className="py-16 lg:py-24 border-t border-slate-200 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-rose-700 mb-2">
              環境與生理回應模擬器
            </p>
            <h2 className="text-3xl lg:text-4xl font-semibold text-slate-900 tracking-tight text-balance">
              調節溫濕度與酸鹼值，觀察草莓生理變化
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              草莓屬於淺根且怕高溫積水的作物。拖動右側控制滑桿，即時查看根系吸肥效率、開花授粉與預估果實糖度（Brix）的連動反應。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {PRESETS.map((preset) => (
              <button
                key={preset.id}
                onClick={() => applyPreset(preset)}
                className="px-3.5 py-2 text-xs font-medium bg-white text-slate-700 border border-slate-200 rounded-lg hover:border-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Two-Zone Sandbox Layout: Left 62% Stage / Right 38% Control Deck */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Zone: Interactive Botanical Stage & Response Curve */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 lg:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200 mb-6">
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <span className="font-semibold text-slate-900">
                    當前模擬期：{PHASE_LABELS[phase]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    活力評估 {simulation.vigorIndex} / 100
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    預估糖度 {simulation.estimatedBrix}° Brix
                  </span>
                </div>
                <span
                  className={`text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                    simulation.isHealthy ? 'text-emerald-700' : 'text-rose-700'
                  }`}
                >
                  {simulation.isHealthy ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>● 適宜生長</span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-4 h-4" />
                      <span>▲ 環境警示</span>
                    </>
                  )}
                </span>
              </div>

              {/* Dynamic SVG Botanical Physiology Stage */}
              <div className="rounded-lg border border-slate-200 bg-slate-50 overflow-hidden mb-6">
                <svg
                  viewBox="0 0 600 320"
                  className="w-full h-auto block"
                  role="img"
                  aria-label="草莓植物生理回應動態圖表"
                >
                  {/* Sky / Ambient Background responding to sunlight & temp */}
                  <rect
                    x="0"
                    y="0"
                    width="600"
                    height="200"
                    fill={temp > 28 ? '#FEF2F2' : sunlight < 4.5 ? '#E2E8F0' : '#F0F9FF'}
                  />

                  {/* Sun Indicator */}
                  <g opacity={Math.max(0.2, sunlight / 10)}>
                    <circle cx="520" cy="56" r="24" fill="#FBBF24" />
                    <circle cx="520" cy="56" r="34" fill="#FBBF24" fillOpacity="0.18" />
                  </g>
                  <text x="488" y="106" fontSize="12" fill="#475569" fontFamily="IBM Plex Mono">
                    日照 {sunlight.toFixed(1)}h
                  </text>

                  {/* Soil Zone */}
                  <rect
                    x="0"
                    y="200"
                    width="600"
                    height="120"
                    fill={simulation.isWaterlogged ? '#78716C' : '#C7B299'}
                  />
                  <line x1="0" y1="200" x2="600" y2="200" stroke="#475569" strokeWidth="1.5" />

                  {/* Water table indicator if over-watered */}
                  {simulation.isWaterlogged && (
                    <rect x="0" y="248" width="600" height="72" fill="#0EA5E9" fillOpacity="0.28" />
                  )}

                  {/* Soil Readout Labels */}
                  <text x="24" y="226" fontSize="12" fill="#1E293B" fontWeight="600">
                    土壤基質帶 · pH {ph.toFixed(1)} · 含水量 {moisture}%
                  </text>
                  <text x="24" y="246" fontSize="11" fill="#334155">
                    {ph < 5.3
                      ? '微酸過強：鈣磷吸收受限'
                      : ph > 6.8
                      ? '偏鹼性：鐵元素沉澱不易吸收'
                      : '酸鹼度適宜（5.5–6.5）：根毛養分交換活躍'}
                  </text>

                  {/* Root Network */}
                  <g
                    stroke={simulation.isWaterlogged ? '#7F1D1D' : '#FFFFFF'}
                    strokeWidth="2.5"
                    fill="none"
                    strokeLinecap="round"
                  >
                    <path d="M300 202 C285 235, 240 265, 210 292" />
                    <path d="M300 202 C288 242, 272 272, 260 302" />
                    <path d="M300 202 C300 245, 300 278, 300 306" />
                    <path d="M300 202 C312 242, 328 272, 342 300" />
                    <path d="M300 202 C318 235, 360 265, 392 292" />
                  </g>

                  {/* Xylem / Phloem Flow Arrows */}
                  <g opacity={simulation.nutrientFlowSpeed}>
                    <line
                      x1="286"
                      y1="260"
                      x2="286"
                      y2="165"
                      stroke="#0284C7"
                      strokeWidth="2.5"
                      strokeDasharray="4 4"
                    />
                    <polygon points="286,158 281,168 291,168" fill="#0284C7" />
                    <text x="172" y="176" fontSize="11" fill="#0369A1" fontWeight="500">
                      木質部水分與無機鹽上升
                    </text>

                    {phase === 'ripening' && (
                      <>
                        <line
                          x1="316"
                          y1="140"
                          x2="352"
                          y2="178"
                          stroke="#D97706"
                          strokeWidth="2.5"
                          strokeDasharray="4 4"
                        />
                        <text x="366" y="148" fontSize="11" fill="#B45309" fontWeight="500">
                          韌皮部糖分向果實轉運
                        </text>
                      </>
                    )}
                  </g>

                  {/* Crown & Foliage Canopy */}
                  <g
                    style={{
                      transform: simulation.isHeatStressed ? 'translateY(8px)' : 'translateY(0px)',
                      transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    {/* Crown */}
                    <path d="M286 202 C286 184, 294 176, 300 174 C306 176, 314 184, 314 202 Z" fill="#78350F" />

                    {/* Stems & Leaves */}
                    <path d="M294 184 C264 156, 232 134, 212 118" stroke="#15803D" strokeWidth="3.5" fill="none" />
                    <path d="M300 178 L300 105" stroke="#15803D" strokeWidth="3.5" fill="none" />
                    <path d="M306 184 C336 156, 368 134, 388 118" stroke="#15803D" strokeWidth="3.5" fill="none" />

                    {/* Leaf Blades (color responds to chlorosis / heat) */}
                    <g fill={ph > 6.8 ? '#A3E635' : simulation.isHeatStressed ? '#65A30D' : '#16A34A'}>
                      <ellipse cx="204" cy="112" rx="26" ry="15" transform="rotate(-20 204 112)" />
                      <ellipse cx="228" cy="100" rx="20" ry="12" transform="rotate(15 228 100)" />
                      <ellipse cx="300" cy="92" rx="22" ry="28" />
                      <ellipse cx="280" cy="108" rx="18" ry="13" transform="rotate(-35 280 108)" />
                      <ellipse cx="320" cy="108" rx="18" ry="13" transform="rotate(35 320 108)" />
                      <ellipse cx="396" cy="112" rx="26" ry="15" transform="rotate(20 396 112)" />
                      <ellipse cx="372" cy="100" rx="20" ry="12" transform="rotate(-15 372 100)" />
                    </g>

                    {/* Phase-Specific Blossoms or Fruit */}
                    {phase === 'flowering' && (
                      <g>
                        <path d="M310 182 C345 170, 366 152, 378 142" stroke="#16A34A" strokeWidth="2.5" fill="none" />
                        <circle cx="382" cy="138" r="11" fill="#FFFFFF" stroke="#E2E8F0" />
                        <circle cx="382" cy="138" r="4.5" fill="#FACC15" />

                        <path d="M290 182 C255 170, 234 152, 222 144" stroke="#16A34A" strokeWidth="2.5" fill="none" />
                        <circle cx="218" cy="140" r="10" fill="#FFFFFF" stroke="#E2E8F0" />
                        <circle cx="218" cy="140" r="4" fill="#FACC15" />
                      </g>
                    )}

                    {phase === 'ripening' && (
                      <g>
                        {/* Straw cushion */}
                        <line x1="335" y1="198" x2="395" y2="198" stroke="#EAB308" strokeWidth="4" strokeLinecap="round" />
                        <line x1="205" y1="198" x2="260" y2="198" stroke="#EAB308" strokeWidth="4" strokeLinecap="round" />

                        {/* Hanging Fruit Right */}
                        <path d="M312 182 C346 172, 362 180, 366 188" stroke="#16A34A" strokeWidth="2.5" fill="none" />
                        <path
                          d="M366 184 C354 184, 352 204, 366 212 C380 204, 378 184, 366 184 Z"
                          fill={sunlight < 4.5 ? '#FB7185' : '#C81E32'}
                        />
                        <path d="M360 184 L366 188 L372 184 Z" fill="#15803D" />

                        {/* Hanging Fruit Left */}
                        <path d="M288 182 C254 172, 238 180, 234 188" stroke="#16A34A" strokeWidth="2.5" fill="none" />
                        <path
                          d="M234 184 C224 184, 222 200, 234 207 C246 200, 244 184, 234 184 Z"
                          fill={sunlight < 4.5 ? '#FDA4AF' : '#DC2626'}
                        />
                        <path d="M229 184 L234 188 L239 184 Z" fill="#15803D" />
                      </g>
                    )}
                  </g>
                </svg>
              </div>
            </div>

            {/* Diagnostic Readout Feed */}
            <div className="space-y-2.5">
              {simulation.alerts.map((alert, idx) => (
                <div
                  key={idx}
                  className={`px-4 py-3 rounded-lg border text-sm leading-relaxed ${
                    alert.type === 'nominal'
                      ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                      : 'bg-rose-50/70 border-rose-200 text-rose-950'
                  }`}
                >
                  {alert.text}
                </div>
              ))}
            </div>
          </div>

          {/* Right Zone: Parameter Controls & Phase Selector */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 lg:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <h3 className="text-lg font-semibold text-slate-900">環境參數控制面板</h3>
                <button
                  onClick={resetToDefault}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 px-3 py-1.5 rounded-md border border-slate-200 hover:border-slate-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>重設標準值</span>
                </button>
              </div>

              {/* Phase Toggle */}
              <div className="mb-7">
                <span className="block text-xs font-medium text-slate-600 mb-2">
                  植物當前發育期
                </span>
                <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
                  {(['vegetative', 'flowering', 'ripening'] as GrowthPhase[]).map((p) => (
                    <button
                      key={p}
                      onClick={() => setPhase(p)}
                      className={`py-2 px-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        phase === p
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {PHASE_LABELS[p]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Labeled Numeric Sliders */}
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <label htmlFor="slider-temp" className="font-medium text-slate-800">
                      日均氣溫
                    </label>
                    <span className="font-mono tabular-nums font-semibold text-slate-900">
                      {temp}°C
                    </span>
                  </div>
                  <input
                    id="slider-temp"
                    type="range"
                    min={6}
                    max={36}
                    step={1}
                    value={temp}
                    onChange={(e) => setTemp(Number(e.target.value))}
                    className="w-full accent-rose-700 cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-slate-500 mt-1 font-mono tabular-nums">
                    <span>6°C</span>
                    <span>適溫 15–23°C</span>
                    <span>36°C</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <label htmlFor="slider-ph" className="font-medium text-slate-800">
                      土壤酸鹼度 (pH)
                    </label>
                    <span className="font-mono tabular-nums font-semibold text-slate-900">
                      pH {ph.toFixed(1)}
                    </span>
                  </div>
                  <input
                    id="slider-ph"
                    type="range"
                    min={4.2}
                    max={7.8}
                    step={0.1}
                    value={ph}
                    onChange={(e) => setPh(Number(e.target.value))}
                    className="w-full accent-rose-700 cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-slate-500 mt-1 font-mono tabular-nums">
                    <span>4.2 強酸</span>
                    <span>理想 5.5–6.5</span>
                    <span>7.8 鹼性</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <label htmlFor="slider-sun" className="font-medium text-slate-800">
                      每日有效日照時數
                    </label>
                    <span className="font-mono tabular-nums font-semibold text-slate-900">
                      {sunlight.toFixed(1)} 小時
                    </span>
                  </div>
                  <input
                    id="slider-sun"
                    type="range"
                    min={1}
                    max={12}
                    step={0.5}
                    value={sunlight}
                    onChange={(e) => setSunlight(Number(e.target.value))}
                    className="w-full accent-rose-700 cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-slate-500 mt-1 font-mono tabular-nums">
                    <span>1 hr</span>
                    <span>建議 ≥ 6 hr</span>
                    <span>12 hr</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <label htmlFor="slider-moisture" className="font-medium text-slate-800">
                      介質相對含水量
                    </label>
                    <span className="font-mono tabular-nums font-semibold text-slate-900">
                      {moisture}%
                    </span>
                  </div>
                  <input
                    id="slider-moisture"
                    type="range"
                    min={25}
                    max={95}
                    step={1}
                    value={moisture}
                    onChange={(e) => setMoisture(Number(e.target.value))}
                    className="w-full accent-rose-700 cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-slate-500 mt-1 font-mono tabular-nums">
                    <span>25% 乾旱</span>
                    <span>標準 55–70%</span>
                    <span>95% 積水</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-200 grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-slate-500">生長活力指標</p>
                <p className="text-2xl font-semibold font-mono tabular-nums text-slate-900 mt-0.5">
                  {simulation.vigorIndex}
                  <span className="text-sm font-normal text-slate-500"> / 100</span>
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">預估果實甜度</p>
                <p className="text-2xl font-semibold font-mono tabular-nums text-rose-700 mt-0.5">
                  {simulation.estimatedBrix}°
                  <span className="text-sm font-normal text-slate-500"> Brix</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
