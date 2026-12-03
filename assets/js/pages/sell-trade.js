import { applyDocumentDirection, t } from '../i18n/translator.js';
import { renderNavbar } from '../blocks/navbar.js';
import { renderFooter } from '../blocks/footer.js';
import { renderCompareBar } from '../blocks/compare-bar.js';
import { mountModals } from '../blocks/modals.js';
import { showToast } from '../utils/toast.js';

function renderSellTradePage() {
    applyDocumentDirection();
    renderNavbar('sell-trade', renderSellTradePage);
    mountModals(renderSellTradePage);
    renderCompareBar(renderSellTradePage);
    renderFooter();

    const main = document.getElementById('page-content');
    main.innerHTML = `
    <section class="py-16 lg:py-24 bg-apex-900 text-white relative overflow-hidden">
        <div class="absolute -top-24 -end-24 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <!-- Left Copy -->
                <div class="lg:col-span-5 space-y-6">
                    <span class="inline-block px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider">${t('instantValuation')}</span>
                    <h1 class="font-display text-3xl sm:text-4xl font-extrabold leading-tight">
                        ${t('sellTitle')}
                    </h1>
                    <p class="text-slate-300 text-base leading-relaxed">
                        ${t('sellDesc')}
                    </p>
                    <ul class="space-y-3.5 text-sm text-slate-200 pt-2">
                        <li class="flex items-center gap-3">
                            <span class="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs shrink-0"><i class="fa-solid fa-check"></i></span>
                            <span>${t('sellPerk1')}</span>
                        </li>
                        <li class="flex items-center gap-3">
                            <span class="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs shrink-0"><i class="fa-solid fa-check"></i></span>
                            <span>${t('sellPerk2')}</span>
                        </li>
                        <li class="flex items-center gap-3">
                            <span class="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs shrink-0"><i class="fa-solid fa-check"></i></span>
                            <span>${t('sellPerk3')}</span>
                        </li>
                    </ul>

                    <div class="pt-4">
                        <button id="sell-open-list-btn" class="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-sm font-semibold transition-colors inline-flex items-center gap-2">
                            <i class="fa-solid fa-plus text-blue-400"></i>
                            <span>${t('consignList')}</span>
                        </button>
                    </div>
                </div>

                <!-- Right Calculator -->
                <div class="lg:col-span-7">
                    <div class="bg-apex-800/90 backdrop-blur-md border border-slate-700/80 rounded-2xl p-6 sm:p-8 shadow-2xl">
                        <form id="trade-in-form" class="space-y-5">
                            <div class="flex items-center justify-between border-b border-slate-700 pb-4">
                                <h2 class="font-display text-lg font-bold text-white">${t('offerCalcTitle')}</h2>
                                <span class="text-xs text-slate-400"><i class="fa-solid fa-shield-halved text-blue-400 me-1"></i>${t('liveMarketData')}</span>
                            </div>

                            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div>
                                    <label class="block text-xs font-semibold text-slate-300 mb-1.5">${t('modelYear')}</label>
                                    <select id="trade-year" required class="w-full rounded-xl bg-apex-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white focus:ring-2 focus:ring-blue-500 focus:outline-none">
                                        <option value="2025">2025</option>
                                        <option value="2024">2024</option>
                                        <option value="2023" selected>2023</option>
                                        <option value="2022">2022</option>
                                        <option value="2021">2021</option>
                                        <option value="2020">2020</option>
                                        <option value="2019">2019</option>
                                        <option value="2018">${t('older2018')}</option>
                                    </select>
                                </div>
                                <div>
                                    <label class="block text-xs font-semibold text-slate-300 mb-1.5">${t('make')}</label>
                                    <input type="text" id="trade-make" required placeholder="BMW, Audi, Porsche" 
                                           class="w-full rounded-xl bg-apex-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:outline-none">
                                </div>
                                <div>
                                    <label class="block text-xs font-semibold text-slate-300 mb-1.5">${t('model')}</label>
                                    <input type="text" id="trade-model" required placeholder="M3, Q7, Macan" 
                                           class="w-full rounded-xl bg-apex-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:outline-none">
                                </div>
                            </div>

                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-xs font-semibold text-slate-300 mb-1.5">${t('currentMileage')}</label>
                                    <input type="number" id="trade-mileage" required min="0" max="300000" placeholder="24500" 
                                           class="w-full rounded-xl bg-apex-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:outline-none">
                                </div>
                                <div>
                                    <label class="block text-xs font-semibold text-slate-300 mb-1.5">${t('overallCondition')}</label>
                                    <select id="trade-condition" class="w-full rounded-xl bg-apex-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white focus:ring-2 focus:ring-blue-500 focus:outline-none">
                                        <option value="excellent">${t('condExcellent')}</option>
                                        <option value="good" selected>${t('condGood')}</option>
                                        <option value="fair">${t('condFair')}</option>
                                    </select>
                                </div>
                            </div>

                            <button type="submit" class="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-blue-600/30 transition-all active:scale-95">
                                ${t('getValuation')}
                            </button>
                        </form>

                        <!-- Valuation Result -->
                        <div id="trade-in-result" class="hidden mt-6 pt-6 border-t border-slate-700 animate-fade-in">
                            <div class="bg-apex-900/90 border border-emerald-500/40 rounded-xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                                <div>
                                    <span class="text-xs font-bold uppercase tracking-wider text-emerald-400">${t('estCashOffer')}</span>
                                    <p id="trade-vehicle-title" class="text-sm text-slate-300 mt-0.5"></p>
                                    <div id="trade-offer-amount" class="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1" dir="ltr">$42,850</div>
                                    <p class="text-xs text-slate-400 mt-1">${t('valid7Days')}</p>
                                </div>
                                <div class="flex flex-col gap-2 w-full sm:w-auto">
                                    <button id="lock-trade-btn" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors text-center">
                                        ${t('lockInOffer')}
                                    </button>
                                    <button id="recalc-trade-btn" class="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors text-center">
                                        ${t('recalculate')}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    `;

    document.getElementById('sell-open-list-btn')?.addEventListener('click', () => {
        window.ApexModals?.openListCar();
    });

    document.getElementById('trade-in-form')?.addEventListener('submit', e => {
        e.preventDefault();
        const year = parseInt(document.getElementById('trade-year').value, 10);
        const make = document.getElementById('trade-make').value.trim();
        const model = document.getElementById('trade-model').value.trim();
        const mileage = parseInt(document.getElementById('trade-mileage').value, 10) || 0;
        const condition = document.getElementById('trade-condition').value;

        let baseValue = 52000;
        const luxuryBrands = ['porsche', 'ferrari', 'lamborghini', 'mercedes', 'mercedes-benz', 'bmw', 'audi', 'land rover', 'rivian', 'lucid', 'lexus'];
        if (luxuryBrands.includes(make.toLowerCase())) baseValue = 68000;

        const age = Math.max(0, 2026 - year);
        const ageDepreciation = Math.pow(0.89, age);
        const mileageDeduction = mileage * 0.16;
        let conditionMultiplier = 1.0;
        if (condition === 'excellent') conditionMultiplier = 1.07;
        if (condition === 'fair') conditionMultiplier = 0.86;

        let estimatedOffer = Math.round(((baseValue * ageDepreciation) - mileageDeduction) * conditionMultiplier);
        estimatedOffer = Math.max(4500, estimatedOffer);

        document.getElementById('trade-vehicle-title').textContent = `${year} ${make} ${model} (${mileage.toLocaleString()} ${t('mi')})`;
        document.getElementById('trade-offer-amount').textContent = `$${estimatedOffer.toLocaleString()}`;
        document.getElementById('trade-in-result').classList.remove('hidden');
    });

    document.getElementById('lock-trade-btn')?.addEventListener('click', () => {
        showToast(t('toastTradeLocked'), 'success');
    });

    document.getElementById('recalc-trade-btn')?.addEventListener('click', () => {
        document.getElementById('trade-in-result').classList.add('hidden');
    });
}

document.addEventListener('DOMContentLoaded', renderSellTradePage);
