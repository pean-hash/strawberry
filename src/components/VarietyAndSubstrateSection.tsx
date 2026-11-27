import { useMemo, useState } from 'react';
import { STRAWBERRY_VARIETIES, StrawberryVariety } from '../data/strawberryData';

type VarietyFilter = 'all' | 'beginner' | 'aromatic' | 'everbearing';
type ContainerType = 'single-pot' | 'planter-box' | 'raised-bed';
type ClimateMode = 'humid' | 'dry';

const CONTAINER_SPECS: Record<
  ContainerType,
  { label: string; volumeLiters: number; plantCapacity: string }
> = {
  'single-pot': {
    label: '20cm 單株圓盆（約 4 公升）',
    volumeLiters: 4,
    plantCapacity: '建議種植 1 株',
  },
  'planter-box': {
    label: '50cm 長條花槽（約 14 公升）',
    volumeLiters: 14,
    plantCapacity: '建議種植 2 株（株距 25cm）',
  },
  'raised-bed': {
    label: '90cm 高架栽培箱（約 40 公升）',
    volumeLiters: 40,
    plantCapacity: '建議種植 4–5 株交錯排列',
  },
};

export function VarietyAndSubstrateSection() {
  const [filter, setFilter] = useState<VarietyFilter>('all');
  const [container, setContainer] = useState<ContainerType>('planter-box');
  const [climate, setClimate] = useState<ClimateMode>('humid');

  const filteredVarieties = useMemo(() => {
    if (filter === 'all') return STRAWBERRY_VARIETIES;
    return STRAWBERRY_VARIETIES.filter((v) => v.category === filter);
  }, [filter]);

  const substrateMix = useMemo(() => {
    const spec = CONTAINER_SPECS[container];
    const total = spec.volumeLiters;

    // Humid climates need higher aeration (perlite), dry balconies benefit from moisture retention (coco coir)
    const ratios =
      climate === 'humid'
        ? { peat: 0.45, perlite: 0.3, coco: 0.15, compost: 0.1 }
        : { peat: 0.45, perlite: 0.2, coco: 0.25, compost: 0.1 };

    return {
      total,
      plantCapacity: spec.plantCapacity,
      components: [
        {
          name: '酸性泥炭土（主結構・調節 pH）',
          percent: Math.round(ratios.peat * 100),
          liters: (total * ratios.peat).toFixed(1),
          barClass: 'bg-slate-800',
        },
        {
          name: '中粒珍珠石（透氣排水・防爛根）',
          percent: Math.round(ratios.perlite * 100),
          liters: (total * ratios.perlite).toFixed(1),
          barClass: 'bg-sky-600',
        },
        {
          name: '水洗低鹽椰纖土（保水緩衝）',
          percent: Math.round(ratios.coco * 100),
          liters: (total * ratios.coco).toFixed(1),
          barClass: 'bg-amber-600',
        },
        {
          name: '完全腐熟有機堆肥（基肥緩釋）',
          percent: Math.round(ratios.compost * 100),
          liters: (total * ratios.compost).toFixed(1),
          barClass: 'bg-emerald-700',
        },
      ],
    };
  }, [container, climate]);

  const filterButtons: { id: VarietyFilter; label: string }[] = [
    { id: 'all', label: '全部品種' },
    { id: 'beginner', label: '新手首選' },
    { id: 'aromatic', label: '高香高甜' },
    { id: 'everbearing', label: '四季結果' },
  ];

  return (
    <section id="varieties" className="py-16 lg:py-24 border-t border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Part 1: Strawberry Variety Selection */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-rose-700 mb-2">
              品種特性與介質配方
            </p>
            <h2 className="text-3xl lg:text-4xl font-semibold text-slate-900 tracking-tight text-balance">
              挑選合適品種，並配置透氣微酸土壤
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="草莓品種篩選"
            className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 self-start"
          >
            {filterButtons.map((btn) => (
              <button
                key={btn.id}
                role="tab"
                aria-selected={filter === btn.id}
                onClick={() => setFilter(btn.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === btn.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Tabular Variety Cards (Zero-Pill Metadata) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredVarieties.map((variety: StrawberryVariety) => (
            <article
              key={variety.id}
              className="border border-slate-200 rounded-xl p-6 bg-white flex flex-col justify-between hover:border-slate-300 transition-colors"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                  <span className="font-medium text-rose-700">{variety.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{variety.harvestWindow}</span>
                </div>

                <h3 className="text-xl font-semibold text-slate-900">{variety.name}</h3>
                <p className="text-xs text-slate-500 mt-1 mb-4">{variety.scientificOrOrigin}</p>

                <p className="text-sm text-slate-700 leading-relaxed mb-5">{variety.notes}</p>
              </div>

              <div className="pt-4 border-t border-slate-200 space-y-2 text-xs">
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">糖度表現</span>
                  <span className="font-mono tabular-nums font-medium text-slate-900">
                    {variety.brix}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">單果平均重</span>
                  <span className="font-mono tabular-nums font-medium text-slate-900">
                    {variety.fruitWeight}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">抗病力評估</span>
                  <span className="font-medium text-slate-900 text-right">
                    {variety.diseaseResistance}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">推薦方式</span>
                  <span className="font-medium text-slate-900 text-right">{variety.bestMethod}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Part 2: Interactive Substrate Ratio Calculator */}
        <div className="border border-slate-200 rounded-xl bg-slate-50 p-6 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-medium text-rose-700 mb-1">
                  介質體積即時換算 · 拒絕黏重園土
                </p>
                <h3 className="text-2xl font-semibold text-slate-900">
                  盆栽黃金無土介質配比計算器
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  草莓根系極需氧氣，純培養土容易過度保水導致爛根。選擇你的花盆尺寸與環境濕度，直接取得精準公升數配方。
                </p>
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-800 mb-2">
                  1. 選擇種植容器規格
                </span>
                <div className="space-y-2">
                  {(Object.keys(CONTAINER_SPECS) as ContainerType[]).map((key) => {
                    const active = container === key;
                    return (
                      <button
                        key={key}
                        onClick={() => setContainer(key)}
                        className={`w-full text-left px-4 py-3 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-white border-rose-700 text-slate-900 shadow-sm'
                            : 'bg-white/60 border-slate-200 text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {CONTAINER_SPECS[key].label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-800 mb-2">
                  2. 選擇種植地點濕度與通風條件
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setClimate('humid')}
                    className={`px-3.5 py-2.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                      climate === 'humid'
                        ? 'bg-white border-rose-700 text-slate-900 shadow-sm'
                        : 'bg-white/60 border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    多雨潮濕 / 半封閉陽台
                  </button>
                  <button
                    onClick={() => setClimate('dry')}
                    className={`px-3.5 py-2.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                      climate === 'dry'
                        ? 'bg-white border-rose-700 text-slate-900 shadow-sm'
                        : 'bg-white/60 border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    乾燥強風 / 頂樓全日照
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 lg:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-200 mb-6">
                <div>
                  <span className="text-xs text-slate-500 block">總介質需求量</span>
                  <span className="text-3xl font-semibold font-mono tabular-nums text-slate-900">
                    {substrateMix.total} 公升
                  </span>
                </div>
                <span className="text-sm font-medium text-emerald-800">
                  {substrateMix.plantCapacity}
                </span>
              </div>

              {/* Stacked Ratio Bar */}
              <div
                className="h-4 w-full rounded-md overflow-hidden flex mb-6 border border-slate-200"
                aria-label="介質體積比例條"
              >
                {substrateMix.components.map((item) => (
                  <div
                    key={item.name}
                    style={{ width: `${item.percent}%` }}
                    className={`${item.barClass} h-full transition-all duration-200`}
                    title={`${item.name}: ${item.percent}%`}
                  />
                ))}
              </div>

              {/* Breakdown Rows */}
              <div className="divide-y divide-slate-200">
                {substrateMix.components.map((item) => (
                  <div
                    key={item.name}
                    className="py-3.5 flex items-center justify-between gap-4 text-sm"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-3 h-3 rounded-sm shrink-0 ${item.barClass}`}
                        aria-hidden="true"
                      />
                      <span className="font-medium text-slate-800 truncate">{item.name}</span>
                    </div>
                    <div className="flex items-center gap-4 shrink-0 font-mono tabular-nums">
                      <span className="text-xs text-slate-500">{item.percent}%</span>
                      <span className="font-semibold text-slate-900 w-20 text-right">
                        {item.liters} 公升
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-5 pt-4 border-t border-slate-200 text-xs text-slate-600 leading-relaxed">
                混合技巧：先將泥炭土與椰纖充分噴水拌勻至「微潮潤、手握成團但輕觸即散」，再拌入珍珠石與腐熟堆肥，避免珍珠石粉塵飛揚且確保基質不斥水。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
