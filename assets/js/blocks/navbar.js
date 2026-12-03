import { getState } from '../state/store.js';
import { t, toggleLanguage } from '../i18n/translator.js';

export function renderNavbar(activePage, onRerender) {
    const host = document.getElementById('block-navbar');
    if (!host) return;

    const { favorites } = getState();

    const links = [
        { id: 'home', href: 'index.html', label: t('navHome') },
        { id: 'inventory', href: 'inventory.html', label: t('navInventory') },
        { id: 'sell-trade', href: 'sell-trade.html', label: t('navSellTrade') },
        { id: 'reviews', href: 'reviews.html', label: t('navReviews') },
        { id: 'about', href: 'about.html', label: t('navAbout') }
    ];

    host.innerHTML = `
    <header class="sticky top-0 z-40 bg-apex-950/95 backdrop-blur-md border-b border-slate-800 text-white transition-all">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-20">
                <!-- Logo -->
                <a href="index.html" class="flex items-center gap-3 group">
                    <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-600/30 group-hover:scale-105 transition-transform">
                        <i class="fa-solid fa-gauge-high text-white text-lg"></i>
                    </div>
                    <div>
                        <span class="font-display font-extrabold text-xl tracking-tight text-white">APEX<span class="text-blue-500">MOTORS</span></span>
                        <span class="block text-[10px] uppercase tracking-widest text-slate-400 -mt-1">${t('brandSub')}</span>
                    </div>
                </a>

                <!-- Desktop Navigation -->
                <nav class="hidden lg:flex items-center gap-7 text-sm font-medium">
                    ${links.map(link => `
                        <a href="${link.href}" class="py-2 transition-colors ${activePage === link.id ? 'text-white font-bold border-b-2 border-blue-500' : 'text-slate-300 hover:text-white'}">
                            ${link.label}
                        </a>
                    `).join('')}
                </nav>

                <!-- Action Controls -->
                <div class="flex items-center gap-2.5 sm:gap-3">
                    <!-- Language Switcher -->
                    <button id="nav-lang-btn" class="px-3 py-2 rounded-xl bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-slate-100 text-xs font-bold transition-colors flex items-center gap-1.5" aria-label="Switch Language">
                        <i class="fa-solid fa-globe text-blue-400"></i>
                        <span>${t('langSwitch')}</span>
                    </button>

                    <!-- Saved Favorites Button -->
                    <button id="nav-favorites-btn" class="relative p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 transition-colors flex items-center gap-2" aria-label="Saved Vehicles">
                        <i class="fa-solid fa-heart text-rose-500"></i>
                        <span class="hidden sm:inline text-xs font-semibold">${t('saved')}</span>
                        <span id="favorites-count" class="inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white bg-blue-600 rounded-full">${favorites.length}</span>
                    </button>

                    <!-- List Your Car CTA -->
                    <button id="nav-list-car-btn" class="px-3.5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-blue-600/25 transition-all flex items-center gap-2 active:scale-95">
                        <i class="fa-solid fa-plus"></i>
                        <span class="hidden sm:inline">${t('listYourCar')}</span>
                    </button>

                    <!-- Mobile Menu Toggle -->
                    <button id="nav-mobile-toggle" class="lg:hidden p-2.5 rounded-xl bg-slate-800 text-slate-200 hover:bg-slate-700" aria-label="Menu">
                        <i class="fa-solid fa-bars"></i>
                    </button>
                </div>
            </div>
        </div>

        <!-- Mobile Menu Dropdown -->
        <div id="mobile-menu" class="hidden lg:hidden bg-apex-900 border-b border-slate-800 px-4 pt-2 pb-5 space-y-1.5">
            ${links.map(link => `
                <a href="${link.href}" class="block px-3 py-2.5 rounded-lg text-base font-medium ${activePage === link.id ? 'bg-blue-600/20 text-white font-bold' : 'text-slate-200 hover:bg-slate-800'}">
                    ${link.label}
                </a>
            `).join('')}
        </div>
    </header>
    `;

    document.getElementById('nav-lang-btn')?.addEventListener('click', () => {
        toggleLanguage(onRerender);
    });

    document.getElementById('nav-favorites-btn')?.addEventListener('click', () => {
        window.ApexModals?.openFavorites();
    });

    document.getElementById('nav-list-car-btn')?.addEventListener('click', () => {
        window.ApexModals?.openListCar();
    });

    document.getElementById('nav-mobile-toggle')?.addEventListener('click', () => {
        document.getElementById('mobile-menu')?.classList.toggle('hidden');
    });
}
