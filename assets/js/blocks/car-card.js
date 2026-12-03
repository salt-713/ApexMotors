import { getLang, getState } from '../state/store.js';
import { t } from '../i18n/translator.js';

export function buildCarCardHTML(car) {
    const lang = getLang();
    const { favorites, compareList } = getState();
    const isFav = favorites.includes(car.id);
    const isCompared = compareList.includes(car.id);
    const estMonthly = Math.round((car.price * 0.85) / 60);

    const badgeText = lang === 'ar' && car.badgeAr ? car.badgeAr : car.badge;
    const fuelText = lang === 'ar' && car.fuelAr ? car.fuelAr : car.fuel;
    const driveText = lang === 'ar' && car.drivetrainAr ? car.drivetrainAr : car.drivetrain.split(' ')[0];
    const arrowIcon = lang === 'ar' ? 'fa-arrow-left' : 'fa-arrow-right';

    return `
    <article class="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
        <!-- Image Container -->
        <div class="relative aspect-[16/10] bg-slate-900 overflow-hidden">
            <img src="${car.image}" alt="${car.year} ${car.make} ${car.model}" 
                 class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                 onerror="this.src='https://placehold.co/800x500/10141d/ffffff?text=${encodeURIComponent(car.make + ' ' + car.model)}'">
            <div class="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"></div>
            
            <!-- Top Start Badge -->
            <span class="absolute top-3.5 start-3.5 px-3 py-1 rounded-lg ${car.badgeColor} text-white text-[11px] font-bold uppercase tracking-wider shadow-md">
                ${badgeText}
            </span>

            <!-- Top End Favorite Heart Button -->
            <button data-fav-id="${car.id}" 
                    class="car-fav-btn absolute top-3.5 end-3.5 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md hover:bg-white flex items-center justify-center shadow-md transition-transform active:scale-90"
                    aria-label="Save to favorites">
                <i class="${isFav ? 'fa-solid text-rose-500' : 'fa-regular text-slate-700'} fa-heart text-base"></i>
            </button>

            <!-- Bottom Image Info -->
            <div class="absolute bottom-3 start-3.5 end-3.5 flex items-center justify-between text-white text-xs">
                <span class="px-2.5 py-1 rounded-md bg-black/55 backdrop-blur-sm font-medium">${car.category}</span>
                <span class="px-2.5 py-1 rounded-md bg-black/55 backdrop-blur-sm font-medium">${car.mileage.toLocaleString()} ${t('mi')}</span>
            </div>
        </div>

        <!-- Card Content -->
        <div class="p-5 flex-1 flex flex-col justify-between">
            <div>
                <p class="text-xs font-bold text-blue-600 uppercase tracking-wider">${car.year} • ${car.make}</p>
                <h3 class="font-display text-lg font-bold text-slate-900 mt-0.5 line-clamp-1">${car.model}</h3>

                <!-- Price Row -->
                <div class="mt-3 flex items-baseline justify-between border-b border-slate-100 pb-3.5">
                    <span class="font-display text-2xl font-extrabold text-slate-900" dir="ltr">$${car.price.toLocaleString()}</span>
                    <span class="text-xs text-slate-500 font-medium">${t('estMonthly', { amount: estMonthly.toLocaleString() })}</span>
                </div>

                <!-- Key Specs Pills -->
                <div class="grid grid-cols-3 gap-2 py-3.5 text-xs text-slate-600">
                    <div class="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg">
                        <i class="fa-solid fa-gas-pump text-slate-400"></i>
                        <span class="truncate font-medium">${fuelText}</span>
                    </div>
                    <div class="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg">
                        <i class="fa-solid fa-gears text-slate-400"></i>
                        <span class="truncate font-medium">${driveText}</span>
                    </div>
                    <div class="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg">
                        <i class="fa-solid fa-gauge text-slate-400"></i>
                        <span class="truncate font-medium" dir="ltr">${car.horsepower}</span>
                    </div>
                </div>
            </div>

            <!-- Actions Footer -->
            <div class="pt-2 flex items-center justify-between gap-3">
                <label class="inline-flex items-center gap-2 cursor-pointer select-none text-xs font-semibold text-slate-600 hover:text-slate-900 py-2">
                    <input type="checkbox" ${isCompared ? 'checked' : ''} data-compare-id="${car.id}" 
                           class="car-compare-checkbox w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer">
                    <span>${t('compare')}</span>
                </label>

                <button data-details-id="${car.id}" 
                        class="car-details-btn flex-1 py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-blue-600 text-white text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-2">
                    <span>${t('viewDetails')}</span>
                    <i class="fa-solid ${arrowIcon} text-xs"></i>
                </button>
            </div>
        </div>
    </article>
    `;
}

export function bindCarCardEvents(container, { onFavorite, onCompare, onDetails }) {
    container.querySelectorAll('.car-fav-btn').forEach(btn => {
        btn.addEventListener('click', () => onFavorite(Number(btn.dataset.favId)));
    });
    container.querySelectorAll('.car-compare-checkbox').forEach(cb => {
        cb.addEventListener('change', () => onCompare(Number(cb.dataset.compareId)));
    });
    container.querySelectorAll('.car-details-btn').forEach(btn => {
        btn.addEventListener('click', () => onDetails(Number(btn.dataset.detailsId)));
    });
}
