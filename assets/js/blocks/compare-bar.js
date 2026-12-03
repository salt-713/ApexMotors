import { getState, getAllVehicles, removeCompareId, clearCompareIds } from '../state/store.js';
import { t } from '../i18n/translator.js';

export function renderCompareBar(onStateChange) {
    const host = document.getElementById('block-compare-bar');
    if (!host) return;

    const { compareList } = getState();
    const vehicles = getAllVehicles();
    const isVisible = compareList.length > 0;

    host.innerHTML = `
    <div id="compare-bar" class="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[95%] max-w-3xl bg-apex-900/95 backdrop-blur-xl border border-slate-700 text-white rounded-2xl shadow-2xl p-3.5 sm:px-5 transition-all duration-300 ${isVisible ? '' : 'translate-y-32 opacity-0 pointer-events-none'}">
        <div class="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div class="flex items-center gap-3 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
                <span class="text-xs font-bold uppercase tracking-wider text-blue-400 whitespace-nowrap">
                    ${t('compareLabel', { count: compareList.length })}
                </span>
                <div class="flex items-center gap-2">
                    ${compareList.map(id => {
                        const car = vehicles.find(v => v.id === id);
                        if (!car) return '';
                        return `
                            <div class="flex items-center gap-2 bg-slate-800 border border-slate-700 px-2.5 py-1.5 rounded-xl text-xs whitespace-nowrap">
                                <span class="font-semibold text-white">${car.year} ${car.make} ${car.model.split(' ')[0]}</span>
                                <button data-remove-compare="${car.id}" class="remove-compare-btn text-slate-400 hover:text-rose-400" aria-label="Remove">
                                    <i class="fa-solid fa-xmark"></i>
                                </button>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
            <div class="flex items-center gap-2 w-full sm:w-auto justify-end">
                <button id="compare-clear-btn" class="px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 transition-colors">
                    ${t('clear')}
                </button>
                <button id="compare-now-btn" ${compareList.length < 2 ? 'disabled' : ''} class="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold shadow-lg shadow-blue-600/30 transition-all">
                    ${t('compareSideBySide')}
                </button>
            </div>
        </div>
    </div>
    `;

    host.querySelectorAll('.remove-compare-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            removeCompareId(Number(btn.dataset.removeCompare));
            if (typeof onStateChange === 'function') onStateChange();
        });
    });

    document.getElementById('compare-clear-btn')?.addEventListener('click', () => {
        clearCompareIds();
        if (typeof onStateChange === 'function') onStateChange();
    });

    document.getElementById('compare-now-btn')?.addEventListener('click', () => {
        window.ApexModals?.openCompare();
    });
}
