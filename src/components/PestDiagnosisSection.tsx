import { useMemo, useState } from 'react';
import { AlertTriangle, ShieldCheck } from 'lucide-react';
import { PEST_ISSUES, PestIssue } from '../data/strawberryData';

type SymptomFilter = 'all' | 'leaf' | 'fruit' | 'root' | 'flower';

export function PestDiagnosisSection() {
  const [symptomFilter, setSymptomFilter] = useState<SymptomFilter>('all');

  const filteredIssues = useMemo(() => {
    if (symptomFilter === 'all') return PEST_ISSUES;
    return PEST_ISSUES.filter((item) => item.symptomCategory === symptomFilter);
  }, [symptomFilter]);

  const filterTabs: { id: SymptomFilter; label: string }[] = [
    { id: 'all', label: '全部症狀' },
    { id: 'leaf', label: '葉片異常' },
    { id: 'fruit', label: '果實腐爛' },
    { id: 'root', label: '根部萎凋' },
    { id: 'flower', label: '花朵畸形' },
  ];

  return (
    <section id="diagnosis" className="py-16 lg:py-24 border-t border-slate-200 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-rose-700 mb-2">
              田間問題排除 · 有機安全防治
            </p>
            <h2 className="text-3xl lg:text-4xl font-semibold text-slate-900 tracking-tight text-balance">
              常見病蟲害診斷與友善處理方案
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              草莓為連續採收鮮食水果，家庭種植應以預防通風與生物資材為主。依據觀察到的異常部位篩選可能病因與即刻處置步驟。
            </p>
          </div>

          <div
            role="tablist"
            aria-label="病蟲害異常部位篩選"
            className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg border border-slate-200 self-start overflow-x-auto max-w-full"
          >
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={symptomFilter === tab.id}
                onClick={() => setSymptomFilter(tab.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  symptomFilter === tab.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredIssues.map((issue: PestIssue) => (
            <article
              key={issue.id}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-2">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-medium text-slate-800">{issue.symptomCategoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{issue.severityLabel}</span>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold whitespace-nowrap shrink-0 ${
                      issue.severity === 'high' ? 'text-rose-700' : 'text-amber-700'
                    }`}
                  >
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>{issue.severity === 'high' ? '▲ 優先隔離' : '● 注意管理'}</span>
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-slate-900 mb-4">{issue.name}</h3>

                <div className="space-y-3 text-sm leading-relaxed mb-5">
                  <div>
                    <span className="font-semibold text-slate-900">早期徵兆：</span>
                    <span className="text-slate-600">{issue.earlySigns}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-900">誘發原因：</span>
                    <span className="text-slate-600">{issue.rootCause}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-emerald-50/70 border border-emerald-200">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-900 mb-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>物理與友善處置步驟</span>
                </div>
                <p className="text-sm text-emerald-950/90 leading-relaxed">
                  {issue.organicAction}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
