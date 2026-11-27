import { ArrowDown } from 'lucide-react';
import { HERO_IMAGE } from './data/strawberryData';
import { ResilientImage } from './components/ResilientImage';
import { PlantingStageExplorer } from './components/PlantingStageExplorer';
import { EnvironmentSimulator } from './components/EnvironmentSimulator';
import { VarietyAndSubstrateSection } from './components/VarietyAndSubstrateSection';
import { PestDiagnosisSection } from './components/PestDiagnosisSection';
import { PlantingChecklist } from './components/PlantingChecklist';

export default function App() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar: Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            莓園農誌
          </a>

          {/* Zone 2: 4 concise single-line text nav links */}
          <nav
            aria-label="主導覽列"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <a
              href="#stages"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              栽培步驟
            </a>
            <a
              href="#simulator"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              環境模擬
            </a>
            <a
              href="#varieties"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              品種介質
            </a>
            <a
              href="#diagnosis"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              病蟲診斷
            </a>
          </nav>

          {/* Zone 3: 1 primary CTA button */}
          <div className="flex items-center shrink-0">
            <button
              onClick={() => scrollToSection('checklist')}
              className="px-4 py-2 text-xs font-medium text-white bg-rose-700 rounded-lg hover:bg-rose-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700"
            >
              種植檢查表
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Split + 4-Column Agronomic Baseline Strip */}
        <section className="bg-slate-50 pt-10 pb-14 lg:pt-14 lg:pb-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left Copy Column */}
              <div className="lg:col-span-6 flex flex-col justify-center py-2">
                <p className="text-xs font-medium text-slate-500 mb-3">
                  家庭陽台盆栽與高畦露地適用 · 完整園藝栽培手冊
                </p>

                <h1 className="text-4xl lg:text-5xl font-semibold text-slate-900 tracking-tight leading-[1.18] text-balance mb-5">
                  草莓如何從選苗到採收？掌握微酸透氣土與關鍵定植深度
                </h1>

                <p className="text-base lg:text-lg text-slate-600 leading-relaxed mb-8 max-w-xl">
                  種好草莓的核心不在昂貴肥料，而是「秋涼定植、深不埋心、微酸高排水介質、充足日照與清晨人工授粉」。透過下方互動指南，一次掌握從幼苗到紅果轉色的全部條件。
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => scrollToSection('stages')}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-rose-700 rounded-lg hover:bg-rose-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>瀏覽六階段實務教學</span>
                    <ArrowDown className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => scrollToSection('simulator')}
                    className="px-5 py-3 text-sm font-medium text-slate-800 bg-white border border-slate-300 rounded-lg hover:border-slate-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    開啟環境參數模擬器
                  </button>
                </div>
              </div>

              {/* Right Photography Column (items-stretch balanced height) */}
              <div className="lg:col-span-6">
                <div className="h-full min-h-[280px] lg:min-h-[400px] rounded-xl overflow-hidden border border-slate-200 bg-white">
                  <ResilientImage
                    src={HERO_IMAGE}
                    alt="高畦栽培並鋪設乾燥稻草覆蓋層的成熟草莓園，紅果與白花並存"
                    fallbackTitle="高畦草莓栽培實景"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Baseline Metrics Strip below Hero Split */}
            <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              <div>
                <p className="text-xs text-slate-500 mb-1">最佳定植與生長溫度</p>
                <p className="text-2xl font-semibold font-mono tabular-nums text-slate-900">
                  15°C – 23°C
                </p>
                <p className="text-xs text-slate-600 mt-1">台灣平地適合每年 10 至 11 月定植</p>
              </div>

              <div>
                <p className="text-xs text-slate-500 mb-1">理想土壤酸鹼範圍</p>
                <p className="text-2xl font-semibold font-mono tabular-nums text-slate-900">
                  pH 5.5 – 6.5
                </p>
                <p className="text-xs text-slate-600 mt-1">微酸性疏鬆透氣無土介質最佳</p>
              </div>

              <div>
                <p className="text-xs text-slate-500 mb-1">每日有效日照需求</p>
                <p className="text-2xl font-semibold font-mono tabular-nums text-slate-900">
                  ≥ 6 小時
                </p>
                <p className="text-xs text-slate-600 mt-1">充足日照直接決定果實甜度與轉色</p>
              </div>

              <div>
                <p className="text-xs text-slate-500 mb-1">定植至首批採收期</p>
                <p className="text-2xl font-semibold font-mono tabular-nums text-slate-900">
                  95 – 120 天
                </p>
                <p className="text-xs text-slate-600 mt-1">花謝至果實完全轉紅約需 30–35 天</p>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Cultivation Stages & Crown Depth Anatomy */}
        <PlantingStageExplorer />

        {/* Two-Zone Environmental Physiology Simulator */}
        <EnvironmentSimulator />

        {/* Varieties & Container Substrate Volume Calculator */}
        <VarietyAndSubstrateSection />

        {/* Symptom-Based Pest & Disease Diagnosis */}
        <PestDiagnosisSection />

        {/* Interactive Planting Readiness Checklist */}
        <PlantingChecklist />
      </main>

      {/* Clean Minimal Footer */}
      <footer className="bg-white border-t border-slate-200 py-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-display font-semibold text-slate-800">莓園農誌</span>
            <span aria-hidden="true">·</span>
            <span>草莓家庭栽培與園藝實務參考</span>
          </div>
          <div className="flex items-center gap-5">
            <a href="#stages" className="hover:text-slate-800 transition-colors whitespace-nowrap">
              栽培步驟
            </a>
            <a href="#simulator" className="hover:text-slate-800 transition-colors whitespace-nowrap">
              環境模擬
            </a>
            <a href="#varieties" className="hover:text-slate-800 transition-colors whitespace-nowrap">
              品種介質
            </a>
            <a href="#diagnosis" className="hover:text-slate-800 transition-colors whitespace-nowrap">
              病蟲診斷
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
