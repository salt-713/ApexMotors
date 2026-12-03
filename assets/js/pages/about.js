import { applyDocumentDirection, t } from '../i18n/translator.js';
import { renderNavbar } from '../blocks/navbar.js';
import { renderFooter } from '../blocks/footer.js';
import { renderCompareBar } from '../blocks/compare-bar.js';
import { mountModals } from '../blocks/modals.js';

function renderAboutPage() {
    applyDocumentDirection();
    renderNavbar('about', renderAboutPage);
    mountModals(renderAboutPage);
    renderCompareBar(renderAboutPage);
    renderFooter();

    const main = document.getElementById('page-content');
    main.innerHTML = `
    <section class="bg-apex-950 text-white py-16 lg:py-24 border-b border-slate-800">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="max-w-3xl">
                <span class="inline-block px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider mb-4">${t('aboutHeroTag')}</span>
                <h1 class="font-display text-3xl sm:text-5xl font-extrabold leading-tight">${t('aboutHeroTitle')}</h1>
                <p class="text-slate-300 mt-4 text-base sm:text-lg leading-relaxed">${t('aboutHeroDesc')}</p>
            </div>
        </div>
    </section>

    <!-- 4 Core Pillars -->
    <section class="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
                <div class="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl mb-5">
                    <i class="fa-solid fa-clipboard-check"></i>
                </div>
                <h3 class="font-display text-lg font-bold text-slate-900 mb-2">${t('card1Title')}</h3>
                <p class="text-slate-600 text-sm leading-relaxed">${t('card1Desc')}</p>
            </div>

            <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
                <div class="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-xl mb-5">
                    <i class="fa-solid fa-rotate-left"></i>
                </div>
                <h3 class="font-display text-lg font-bold text-slate-900 mb-2">${t('card2Title')}</h3>
                <p class="text-slate-600 text-sm leading-relaxed">${t('card2Desc')}</p>
            </div>

            <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
                <div class="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center text-xl mb-5">
                    <i class="fa-solid fa-percent"></i>
                </div>
                <h3 class="font-display text-lg font-bold text-slate-900 mb-2">${t('card3Title')}</h3>
                <p class="text-slate-600 text-sm leading-relaxed">${t('card3Desc')}</p>
            </div>

            <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
                <div class="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-xl mb-5">
                    <i class="fa-solid fa-truck-fast"></i>
                </div>
                <h3 class="font-display text-lg font-bold text-slate-900 mb-2">${t('card4Title')}</h3>
                <p class="text-slate-600 text-sm leading-relaxed">${t('card4Desc')}</p>
            </div>
        </div>

        <!-- 150-Point Deep Dive -->
        <div class="mt-16 bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-sm">
            <h2 class="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mb-8">${t('inspectionStepsTitle')}</h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div class="space-y-3">
                    <span class="inline-flex w-9 h-9 rounded-xl bg-blue-600 text-white font-display font-bold items-center justify-center">01</span>
                    <h3 class="font-display text-lg font-bold text-slate-900">${t('step1Title')}</h3>
                    <p class="text-sm text-slate-600 leading-relaxed">${t('step1Desc')}</p>
                </div>
                <div class="space-y-3">
                    <span class="inline-flex w-9 h-9 rounded-xl bg-blue-600 text-white font-display font-bold items-center justify-center">02</span>
                    <h3 class="font-display text-lg font-bold text-slate-900">${t('step2Title')}</h3>
                    <p class="text-sm text-slate-600 leading-relaxed">${t('step2Desc')}</p>
                </div>
                <div class="space-y-3">
                    <span class="inline-flex w-9 h-9 rounded-xl bg-blue-600 text-white font-display font-bold items-center justify-center">03</span>
                    <h3 class="font-display text-lg font-bold text-slate-900">${t('step3Title')}</h3>
                    <p class="text-sm text-slate-600 leading-relaxed">${t('step3Desc')}</p>
                </div>
            </div>
        </div>
    </section>
    `;
}

document.addEventListener('DOMContentLoaded', renderAboutPage);
