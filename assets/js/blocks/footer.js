import { t } from '../i18n/translator.js';
import { updateFilters } from '../state/store.js';

export function renderFooter() {
    const host = document.getElementById('block-footer');
    if (!host) return;

    host.innerHTML = `
    <footer class="bg-apex-950 text-slate-400 border-t border-slate-800">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                <!-- Brand Col -->
                <div class="space-y-4">
                    <div class="flex items-center gap-3">
                        <div class="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center">
                            <i class="fa-solid fa-gauge-high text-white"></i>
                        </div>
                        <span class="font-display font-extrabold text-lg text-white">APEX<span class="text-blue-500">MOTORS</span></span>
                    </div>
                    <p class="text-sm leading-relaxed">${t('footerTagline')}</p>
                    <div class="flex items-center gap-3 pt-1">
                        <a href="about.html" class="w-9 h-9 rounded-lg bg-slate-800 hover:bg-blue-600 text-white flex items-center justify-center transition-colors" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
                        <a href="about.html" class="w-9 h-9 rounded-lg bg-slate-800 hover:bg-blue-600 text-white flex items-center justify-center transition-colors" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
                        <a href="about.html" class="w-9 h-9 rounded-lg bg-slate-800 hover:bg-blue-600 text-white flex items-center justify-center transition-colors" aria-label="X"><i class="fa-brands fa-x-twitter"></i></a>
                    </div>
                </div>

                <!-- Inventory Links -->
                <div>
                    <h4 class="text-white font-semibold text-sm uppercase tracking-wider mb-4">${t('navInventory')}</h4>
                    <ul class="space-y-2.5 text-sm">
                        <li><a href="inventory.html" data-footer-cat="Sports" class="footer-cat-link hover:text-white transition-colors">${t('catSports')}</a></li>
                        <li><a href="inventory.html" data-footer-cat="SUV" class="footer-cat-link hover:text-white transition-colors">${t('catSUV')}</a></li>
                        <li><a href="inventory.html" data-footer-cat="Sedan" class="footer-cat-link hover:text-white transition-colors">${t('catSedan')}</a></li>
                        <li><a href="inventory.html" data-footer-cat="Electric" class="footer-cat-link hover:text-white transition-colors">${t('catElectric')}</a></li>
                    </ul>
                </div>

                <!-- Services -->
                <div>
                    <h4 class="text-white font-semibold text-sm uppercase tracking-wider mb-4">${t('services')}</h4>
                    <ul class="space-y-2.5 text-sm">
                        <li><a href="sell-trade.html" class="hover:text-white transition-colors">${t('instantValuation')}</a></li>
                        <li><button id="footer-list-car" class="hover:text-white transition-colors text-start">${t('consignList')}</button></li>
                        <li><a href="reviews.html" class="hover:text-white transition-colors">${t('navReviews')}</a></li>
                        <li><a href="about.html" class="hover:text-white transition-colors">${t('nationwideShipping')}</a></li>
                    </ul>
                </div>

                <!-- Showroom Contact -->
                <div>
                    <h4 class="text-white font-semibold text-sm uppercase tracking-wider mb-4">${t('flagshipShowroom')}</h4>
                    <ul class="space-y-2.5 text-sm">
                        <li class="flex items-start gap-2.5"><i class="fa-solid fa-location-dot text-blue-500 mt-1"></i> <span>450 Motorway Boulevard, Suite 100<br>Scottsdale, AZ 85251</span></li>
                        <li class="flex items-center gap-2.5"><i class="fa-solid fa-phone text-blue-500"></i> <span dir="ltr">(800) 555-APEX</span></li>
                        <li class="flex items-center gap-2.5"><i class="fa-solid fa-clock text-blue-500"></i> <span>${t('hoursText')}</span></li>
                    </ul>
                </div>
            </div>

            <div class="border-t border-slate-800/80 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
                <p>${t('copyright')}</p>
                <div class="flex items-center gap-6">
                    <a href="about.html" class="hover:text-white transition-colors">${t('privacy')}</a>
                    <a href="about.html" class="hover:text-white transition-colors">${t('terms')}</a>
                    <a href="about.html" class="hover:text-white transition-colors">${t('disclosures')}</a>
                </div>
            </div>
        </div>
    </footer>
    `;

    host.querySelectorAll('.footer-cat-link').forEach(link => {
        link.addEventListener('click', () => {
            updateFilters({ category: link.dataset.footerCat });
        });
    });

    document.getElementById('footer-list-car')?.addEventListener('click', () => {
        window.ApexModals?.openListCar();
    });
}
