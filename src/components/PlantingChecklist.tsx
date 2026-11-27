import { useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { PLANTING_CHECKLIST } from '../data/strawberryData';

export function PlantingChecklist() {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetChecklist = () => setCheckedIds([]);

  const completedCount = checkedIds.length;
  const totalCount = PLANTING_CHECKLIST.length;
  const isAllDone = completedCount === totalCount;

  return (
    <section id="checklist" className="py-16 lg:py-24 border-t border-slate-200 bg-white">
      <div className="max-w-5xl mx-auto px-6 lg:px-10">
        <div className="border border-slate-200 rounded-xl bg-slate-50 p-6 lg:p-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200 mb-6">
            <div>
              <p className="text-xs font-medium tracking-wide text-rose-700 mb-1.5">
                動手種植前確認清單
              </p>
              <h2 className="text-2xl lg:text-3xl font-semibold text-slate-900">
                草莓開種準備檢查表
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-sm font-mono tabular-nums font-semibold text-slate-900">
                已完成 {completedCount} / {totalCount} 項
              </span>
              {completedCount > 0 && (
                <button
                  onClick={resetChecklist}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 px-3 py-1.5 bg-white border border-slate-200 rounded-md cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>清除勾選</span>
                </button>
              )}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden mb-6">
            <div
              className={`h-full transition-all duration-200 ${
                isAllDone ? 'bg-emerald-700' : 'bg-rose-700'
              }`}
              style={{ width: `${(completedCount / totalCount) * 100}%` }}
            />
          </div>

          <div className="space-y-3">
            {PLANTING_CHECKLIST.map((item) => {
              const checked = checkedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-pressed={checked}
                  className={`w-full text-left p-4 rounded-lg border transition-colors flex items-start gap-4 cursor-pointer ${
                    checked
                      ? 'bg-emerald-50/70 border-emerald-200'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span
                    className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center border shrink-0 transition-colors ${
                      checked
                        ? 'bg-emerald-700 border-emerald-700 text-white'
                        : 'bg-white border-slate-300 text-transparent'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-0.5">
                      <span className="font-medium text-slate-700">{item.phase}</span>
                    </div>
                    <p
                      className={`text-sm font-semibold ${
                        checked ? 'text-emerald-950 line-through decoration-emerald-700/50' : 'text-slate-900'
                      }`}
                    >
                      {item.task}
                    </p>
                    <p className="text-xs text-slate-600 mt-1">{item.spec}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {isAllDone && (
            <div className="mt-6 p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-sm text-emerald-950 font-medium">
              ● 全部 6 項種植條件皆已就緒：可以開始進行定植作業，定植後前 3 天請保持半遮陰並維持介質微濕。
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
