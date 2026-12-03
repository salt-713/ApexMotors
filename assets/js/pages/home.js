import { applyDocumentDirection, t } from '../i18n/translator.js';
import { getLang, getAllVehicles, updateFilters, toggleFavoriteId, toggleCompareId } from '../state/store.js';
import { renderNavbar } from '../blocks/navbar.js';
import { renderFooter } from '../blocks/footer.js';
import { buildCarCardHTML, bindCarCardEvents } from '../blocks/car-card.js';
import { renderCompareBar } from '../blocks/compare-bar.js';
import { mountModals } from '../blocks/modals.js';
import { showToast } from '../utils/toast.js';

function renderHome() {
    applyDocumentDirection();
    const lang = getLang();
    const arrowIcon = lang === 'ar' ? 'fa-arrow-left' : 'fa-arrow-right';

    renderNavbar('home', renderHome);
    mountModals(renderHome);
    renderCompareBar(renderHome);
    renderFooter();

    const main = document.getElementById('page-content');
    const featuredCars = getAllVehicles().slice(0, 6);

    main.innerHTML = `
    <!-- HERO SECTION -->
    <section class="relative bg-apex-950 text-white overflow-hidden">
        <div class="absolute inset-0 z-0">
            <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2000&q=80" 
                 alt="Luxury Sports Car" 
                 class="w-full h-full object-cover object-center opacity-45 scale-105"
                 onerror="this.src='https://placehold.co/1920x1080/090b0f/3b82f6?text=Apex+Motors+Showroom'">
            <div class="absolute inset-0 bg-gradient-to-t from-apex-950 via-apex-950/75 to-apex-950/40"></div>
        </div>

        <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 lg:pt-24 lg:pb-32">
            <div class="max-w-3xl">
                <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/15 border border-blue-400/30 text-blue-300 text-xs font-semibold tracking-wide uppercase mb-6">
                    <span class="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
                    ${t('heroBadge')}
                </div>
                <h1 class="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15] mb-6">
                    ${t('heroTitle1')} <br>
                    <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-white">${t('heroTitle2')}</span>
                </h1>
                <p class="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed mb-10">
                    ${t('heroDesc')}
                </p>
            </div>

            <!-- Quick Search Bar -->
            <div class="bg-white/10 backdrop-blur-xl border border-white/15 p-4 sm:p-6 rounded-2xl shadow-2xl max-w-5xl">
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div>
                        <label for="hero-make" class="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">${t('makeBrand')}</label>
                        <select id="hero-make" class="w-full rounded-xl bg-apex-900/90 border border-slate-700 text-white px-3.5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                            <option value="All">${t('allMakes')}</option>
                            <option value="Porsche">Porsche</option>
                            <option value="BMW">BMW</option>
                            <option value="Mercedes-Benz">Mercedes-Benz</option>
                            <option value="Audi">Audi</option>
                            <option value="Tesla">Tesla</option>
                            <option value="Rivian">Rivian</option>
                            <option value="Land Rover">Land Rover</option>
                            <option value="Lexus">Lexus</option>
                        </select>
                    </div>

                    <div>
                        <label for="hero-body" class="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">${t('bodyStyle')}</label>
                        <select id="hero-body" class="w-full rounded-xl bg-apex-900/90 border border-slate-700 text-white px-3.5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                            <option value="All">${t('allBodyTypes')}</option>
                            <option value="Sports">${t('catSports')}</option>
                            <option value="SUV">${t('catSUV')}</option>
                            <option value="Sedan">${t('catSedan')}</option>
                            <option value="Electric">${t('catElectric')}</option>
                        </select>
                    </div>

                    <div>
                        <label for="hero-price" class="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">${t('maxBudget')}</label>
                        <select id="hero-price" class="w-full rounded-xl bg-apex-900/90 border border-slate-700 text-white px-3.5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                            <option value="999999">${t('noPriceLimit')}</option>
                            <option value="60000">${t('under60k')}</option>
                            <option value="85000">${t('under85k')}</option>
                            <option value="110000">${t('under110k')}</option>
                            <option value="150000">${t('under150k')}</option>
                        </select>
                    </div>

                    <div class="flex items-end">
                        <button id="hero-search-btn" class="w-full py-3 px-6 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center gap-2 active:scale-95">
                            <i class="fa-solid fa-magnifying-glass"></i>
                            <span>${t('searchVehicles')}</span>
                        </button>
                    </div>
                </div>

                <div class="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-300">
                    <div class="flex items-center gap-6">
                        <span><strong class="text-white">0%</strong> ${t('statFees')}</span>
                        <a href="reviews.html" class="hover:text-white"><strong class="text-white">4.9★</strong> ${t('statRating')}</a>
                        <span class="hidden sm:inline"><strong class="text-white">${t('instant')}</strong> ${t('statFinancing')}</span>
                    </div>
                    <a href="sell-trade.html" class="text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-1.5">
                        <span>${t('heroSellLink')}</span>
                        <i class="fa-solid ${arrowIcon} text-[10px]"></i>
                    </a>
                </div>
            </div>
        </div>
    </section>

    <!-- FEATURED SHOWCASE -->
    <section class="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
                <span class="text-blue-600 font-bold text-xs uppercase tracking-widest">${t('curatedShowroom')}</span>
                <h2 class="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">${t('featuredInventory')}</h2>
                <p class="text-slate-600 mt-2 text-sm sm:text-base">${t('inventorySub')}</p>
            </div>
            <a href="inventory.html" class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-blue-600 text-white text-sm font-semibold transition-colors self-start sm:self-auto">
                <span>${t('viewAllInventory')}</span>
                <i class="fa-solid ${arrowIcon} text-xs"></i>
            </a>
        </div>

        <div id="home-featured-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            ${featuredCars.map(buildCarCardHTML).join('')}
        </div>
    </section>

    <!-- WHY APEX HIGHLIGHTS -->
    <section class="py-16 bg-white border-t border-slate-200/80">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center max-w-2xl mx-auto mb-14">
                <span class="text-blue-600 font-bold text-xs uppercase tracking-widest">${t('apexStandard')}</span>
                <h2 class="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">${t('whyTitle')}</h2>
                <p class="text-slate-600 mt-3 text-sm sm:text-base">${t('whySub')}</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div class="bg-slate-50 p-6 rounded-2xl border border-slate-200/80">
                    <div class="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center text-xl mb-5">
                        <i class="fa-solid fa-clipboard-check"></i>
                    </div>
                    <h3 class="font-display text-lg font-bold text-slate-900 mb-2">${t('card1Title')}</h3>
                    <p class="text-slate-600 text-sm leading-relaxed">${t('card1Desc')}</p>
                </div>

                <div class="bg-slate-50 p-6 rounded-2xl border border-slate-200/80">
                    <div class="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center text-xl mb-5">
                        <i class="fa-solid fa-rotate-left"></i>
                    </div>
                    <h3 class="font-display text-lg font-bold text-slate-900 mb-2">${t('card2Title')}</h3>
                    <p class="text-slate-600 text-sm leading-relaxed">${t('card2Desc')}</p>
                </div>

                <div class="bg-slate-50 p-6 rounded-2xl border border-slate-200/80">
                    <div class="w-12 h-12 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center text-xl mb-5">
                        <i class="fa-solid fa-percent"></i>
                    </div>
                    <h3 class="font-display text-lg font-bold text-slate-900 mb-2">${t('card3Title')}</h3>
                    <p class="text-slate-600 text-sm leading-relaxed">${t('card3Desc')}</p>
                </div>

                <div class="bg-slate-50 p-6 rounded-2xl border border-slate-200/80">
                    <div class="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center text-xl mb-5">
                        <i class="fa-solid fa-truck-fast"></i>
                    </div>
                    <h3 class="font-display text-lg font-bold text-slate-900 mb-2">${t('card4Title')}</h3>
                    <p class="text-slate-600 text-sm leading-relaxed">${t('card4Desc')}</p>
                </div>
            </div>
        </div>
    </section>
    `;

    document.getElementById('hero-search-btn')?.addEventListener('click', () => {
        updateFilters({
            make: document.getElementById('hero-make').value,
            category: document.getElementById('hero-body').value,
            maxPrice: parseInt(document.getElementById('hero-price').value, 10)
        });
        window.location.href = 'inventory.html';
    });

    const grid = document.getElementById('home-featured-grid');
    bindCarCardEvents(grid, {
        onFavorite: id => {
            const car = getAllVehicles().find(v => v.id === id);
            const added = toggleFavoriteId(id);
            if (car) {
                showToast(
                    t(added ? 'toastAddedSaved' : 'toastRemovedSaved', { car: `${car.year} ${car.make} ${car.model}` }),
                    added ? 'success' : 'info'
                );
            }
            renderHome();
        },
        onCompare: id => {
            const res = toggleCompareId(id);
            if (!res.ok) showToast(t('toastMaxCompare'), 'warning');
            renderHome();
        },
        onDetails: id => window.ApexModals?.openVehicle(id)
    });
}

document.addEventListener('DOMContentLoaded', renderHome);
