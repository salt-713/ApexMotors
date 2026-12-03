import { applyDocumentDirection, t } from '../i18n/translator.js';
import { getAllReviews, addCustomReview } from '../state/store.js';
import { renderNavbar } from '../blocks/navbar.js';
import { renderFooter } from '../blocks/footer.js';
import { buildReviewCardHTML } from '../blocks/review-card.js';
import { renderCompareBar } from '../blocks/compare-bar.js';
import { mountModals } from '../blocks/modals.js';
import { showToast } from '../utils/toast.js';

let activeReviewFilter = 'All';

function renderReviewsPage() {
    applyDocumentDirection();
    renderNavbar('reviews', renderReviewsPage);
    mountModals(renderReviewsPage);
    renderCompareBar(renderReviewsPage);
    renderFooter();

    const allReviews = getAllReviews();
    const avgScore = (allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length).toFixed(1);
    const filtered = activeReviewFilter === 'All'
        ? allReviews
        : allReviews.filter(r => r.category === activeReviewFilter);

    const filterPills = [
        { id: 'All', label: t('filterReviewsAll') },
        { id: 'Purchase', label: t('filterReviewsPurchase') },
        { id: 'Trade-In', label: t('filterReviewsTrade') },
        { id: 'Delivery', label: t('filterReviewsDelivery') }
    ];

    const main = document.getElementById('page-content');
    main.innerHTML = `
    <!-- Reviews Hero & Scoreboard -->
    <section class="bg-apex-950 text-white py-14 lg:py-20 border-b border-slate-800">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="max-w-3xl mb-10">
                <span class="inline-block px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider mb-4">${t('reviewsTag')}</span>
                <h1 class="font-display text-3xl sm:text-5xl font-extrabold leading-tight">${t('reviewsTitle')}</h1>
                <p class="text-slate-300 mt-3 text-base leading-relaxed">${t('reviewsSub')}</p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl">
                <div class="bg-apex-900 border border-slate-800 rounded-2xl p-5">
                    <span class="text-xs uppercase tracking-wider text-slate-400 font-semibold">${t('overallRating')}</span>
                    <div class="flex items-baseline gap-2 mt-1">
                        <span class="font-display text-3xl font-extrabold text-white" dir="ltr">${avgScore} / 5.0</span>
                        <span class="text-amber-400 text-sm">★★★★★</span>
                    </div>
                    <p class="text-xs text-slate-400 mt-1">${t('basedOnReviews', { count: allReviews.length })}</p>
                </div>

                <div class="bg-apex-900 border border-slate-800 rounded-2xl p-5">
                    <span class="text-xs uppercase tracking-wider text-slate-400 font-semibold">${t('recommendRate')}</span>
                    <div class="font-display text-3xl font-extrabold text-emerald-400 mt-1" dir="ltr">98.6%</div>
                    <p class="text-xs text-slate-400 mt-1">Verified Post-Delivery Survey</p>
                </div>

                <div class="bg-apex-900 border border-slate-800 rounded-2xl p-5">
                    <span class="text-xs uppercase tracking-wider text-slate-400 font-semibold">${t('avgDeliveryTime')}</span>
                    <div class="font-display text-3xl font-extrabold text-blue-400 mt-1">${t('daysCount')}</div>
                    <p class="text-xs text-slate-400 mt-1">Enclosed Doorstep Transport</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Reviews Grid + Add Review Form -->
    <section class="py-14 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Category Filter Pills -->
        <div class="flex flex-wrap items-center gap-2 mb-8">
            ${filterPills.map(p => `
                <button data-rev-filter="${p.id}" class="rev-filter-btn px-4 py-2 rounded-xl text-sm font-semibold transition-all ${activeReviewFilter === p.id ? 'bg-slate-900 text-white shadow-sm' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'}">
                    ${p.label}
                </button>
            `).join('')}
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <!-- Reviews Feed -->
            <div class="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                ${filtered.map(buildReviewCardHTML).join('')}
            </div>

            <!-- Submit New Review Card -->
            <div class="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm sticky top-24">
                <h2 class="font-display text-lg font-bold text-slate-900">${t('writeReviewTitle')}</h2>
                <p class="text-xs text-slate-500 mt-1 mb-5">${t('writeReviewSub')}</p>

                <form id="new-review-form" class="space-y-3.5">
                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">${t('reviewerName')}</label>
                        <input type="text" id="rev-name" required placeholder="e.g. Layla Karam" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none">
                    </div>

                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">${t('reviewerCity')}</label>
                        <input type="text" id="rev-city" required placeholder="e.g. Dallas, TX" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none">
                    </div>

                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">${t('vehiclePurchased')}</label>
                        <input type="text" id="rev-vehicle" required placeholder="e.g. 2024 Porsche 911 GTS" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none">
                    </div>

                    <div class="grid grid-cols-2 gap-3">
                        <div>
                            <label class="block text-xs font-semibold text-slate-700 mb-1">${t('reviewCategory')}</label>
                            <select id="rev-category" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none">
                                <option value="Purchase">${t('filterReviewsPurchase')}</option>
                                <option value="Trade-In">${t('filterReviewsTrade')}</option>
                                <option value="Delivery">${t('filterReviewsDelivery')}</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-xs font-semibold text-slate-700 mb-1">${t('ratingLabel')}</label>
                            <select id="rev-rating" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none">
                                <option value="5" selected>5 ★★★★★</option>
                                <option value="4">4 ★★★★☆</option>
                                <option value="3">3 ★★★☆☆</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">${t('reviewHeadline')}</label>
                        <input type="text" id="rev-headline" required class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none">
                    </div>

                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">${t('reviewBody')}</label>
                        <textarea id="rev-body" rows="3" required class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"></textarea>
                    </div>

                    <button type="submit" class="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-lg shadow-blue-600/20 transition-all">
                        ${t('submitReviewBtn')}
                    </button>
                </form>
            </div>
        </div>
    </section>
    `;

    document.querySelectorAll('.rev-filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            activeReviewFilter = btn.dataset.revFilter;
            renderReviewsPage();
        });
    });

    document.getElementById('new-review-form')?.addEventListener('submit', e => {
        e.preventDefault();
        const name = document.getElementById('rev-name').value.trim();
        const city = document.getElementById('rev-city').value.trim();
        const vehicle = document.getElementById('rev-vehicle').value.trim();
        const category = document.getElementById('rev-category').value;
        const rating = parseInt(document.getElementById('rev-rating').value, 10);
        const headline = document.getElementById('rev-headline').value.trim();
        const body = document.getElementById('rev-body').value.trim();

        addCustomReview({
            id: Date.now(),
            name,
            nameAr: name,
            city,
            cityAr: city,
            rating,
            category,
            vehicle,
            date: new Date().toISOString().slice(0, 10),
            headline,
            headlineAr: headline,
            body,
            bodyAr: body
        });

        showToast(t('toastReviewAdded'), 'success');
        renderReviewsPage();
    });
}

document.addEventListener('DOMContentLoaded', renderReviewsPage);
