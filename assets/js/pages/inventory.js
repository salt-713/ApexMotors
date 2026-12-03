import { applyDocumentDirection, t } from '../i18n/translator.js';
import {
    getState,
    getAllVehicles,
    updateFilters,
    resetFilters,
    toggleFavoriteId,
    toggleCompareId
} from '../state/store.js';
import { filterAndSortVehicles } from '../data/vehicles.js';
import { renderNavbar } from '../blocks/navbar.js';
import { renderFooter } from '../blocks/footer.js';
import { buildCarCardHTML, bindCarCardEvents } from '../blocks/car-card.js';
import { renderCompareBar } from '../blocks/compare-bar.js';
import { mountModals } from '../blocks/modals.js';
import { showToast } from '../utils/toast.js';

function renderInventoryPage() {
    applyDocumentDirection();
    renderNavbar('inventory', renderInventoryPage);
    mountModals(renderInventoryPage);
    renderCompareBar(renderInventoryPage);
    renderFooter();

    const { filters } = getState();
    const vehicles = getAllVehicles();
    const filtered = filterAndSortVehicles(vehicles, filters);
    const isFiltered =
        filters.category !== 'All' ||
        filters.make !== 'All' ||
        filters.maxPrice < 999999 ||
        filters.searchQuery !== '';

    const unitLabel = filtered.length === 1 ? t('vehicleSingular') : t('vehiclePlural');
    const main = document.getElementById('page-content');

    const categories = [
        { id: 'All', label: t('pillAll') },
        { id: 'SUV', label: t('pillSUV') },
        { id: 'Sedan', label: t('pillSedan') },
        { id: 'Sports', label: t('pillSports') },
        { id: 'Electric', label: `<i class="fa-solid fa-bolt text-emerald-500 me-1"></i>${t('pillElectric')}` }
    ];

    main.innerHTML = `
    <section class="py-12 lg:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header & Controls -->
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
                <span class="text-blue-600 font-bold text-xs uppercase tracking-widest">${t('curatedShowroom')}</span>
                <h1 class="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">${t('fullCatalog')}</h1>
                <p class="text-slate-600 mt-2 text-sm sm:text-base">${t('inventorySub')}</p>
            </div>

            <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div class="relative">
                    <i class="fa-solid fa-search absolute start-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
                    <input type="text" id="inventory-search" value="${filters.searchQuery}" placeholder="${t('searchPlaceholder')}" 
                           class="w-full sm:w-64 ps-10 pe-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm">
                </div>

                <select id="inventory-sort" class="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm">
                    <option value="featured" ${filters.sortBy === 'featured' ? 'selected' : ''}>${t('sortFeatured')}</option>
                    <option value="price-asc" ${filters.sortBy === 'price-asc' ? 'selected' : ''}>${t('sortPriceAsc')}</option>
                    <option value="price-desc" ${filters.sortBy === 'price-desc' ? 'selected' : ''}>${t('sortPriceDesc')}</option>
                    <option value="year-desc" ${filters.sortBy === 'year-desc' ? 'selected' : ''}>${t('sortYearDesc')}</option>
                    <option value="mileage-asc" ${filters.sortBy === 'mileage-asc' ? 'selected' : ''}>${t('sortMileageAsc')}</option>
                </select>
            </div>
        </div>

        <!-- Category Pills & Reset -->
        <div class="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div class="flex flex-wrap items-center gap-2">
                ${categories.map(cat => `
                    <button data-cat="${cat.id}" class="inv-cat-pill px-4 py-2 rounded-xl text-sm font-semibold transition-all ${filters.category === cat.id ? 'bg-slate-900 text-white shadow-sm' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'}">
                        ${cat.label}
                    </button>
                `).join('')}
            </div>

            <div class="flex items-center gap-3 text-sm text-slate-500">
                <span class="font-medium text-slate-700">${t('showingCount', { count: filtered.length, unit: unitLabel })}</span>
                ${isFiltered ? `<button id="inv-reset-btn" class="text-blue-600 hover:text-blue-700 font-semibold underline">${t('resetFilters')}</button>` : ''}
            </div>
        </div>

        <!-- Grid or Empty State -->
        ${filtered.length === 0 ? `
            <div class="text-center py-16 bg-white rounded-2xl border border-slate-200">
                <div class="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4 text-2xl">
                    <i class="fa-solid fa-car-rear"></i>
                </div>
                <h3 class="font-display text-xl font-bold text-slate-900">${t('emptyTitle')}</h3>
                <p class="text-slate-500 text-sm mt-1 max-w-md mx-auto">${t('emptyDesc')}</p>
                <button id="empty-reset-btn" class="mt-5 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors">${t('clearAllFilters')}</button>
            </div>
        ` : `
            <div id="inventory-cars-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                ${filtered.map(buildCarCardHTML).join('')}
            </div>
        `}
    </section>
    `;

    // Events
    document.querySelectorAll('.inv-cat-pill').forEach(btn => {
        btn.addEventListener('click', () => {
            updateFilters({ category: btn.dataset.cat });
            renderInventoryPage();
        });
    });

    const searchInput = document.getElementById('inventory-search');
    searchInput?.addEventListener('input', e => {
        const cursorPos = e.target.selectionStart;
        updateFilters({ searchQuery: e.target.value });
        renderInventoryPage();
        const restored = document.getElementById('inventory-search');
        if (restored) {
            restored.focus();
            restored.setSelectionRange(cursorPos, cursorPos);
        }
    });

    document.getElementById('inventory-sort')?.addEventListener('change', e => {
        updateFilters({ sortBy: e.target.value });
        renderInventoryPage();
    });

    const handleReset = () => {
        resetFilters();
        renderInventoryPage();
    };
    document.getElementById('inv-reset-btn')?.addEventListener('click', handleReset);
    document.getElementById('empty-reset-btn')?.addEventListener('click', handleReset);

    const grid = document.getElementById('inventory-cars-grid');
    if (grid) {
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
                renderInventoryPage();
            },
            onCompare: id => {
                const res = toggleCompareId(id);
                if (!res.ok) showToast(t('toastMaxCompare'), 'warning');
                renderInventoryPage();
            },
            onDetails: id => window.ApexModals?.openVehicle(id)
        });
    }
}

document.addEventListener('DOMContentLoaded', renderInventoryPage);
