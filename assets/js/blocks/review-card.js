import { getLang } from '../state/store.js';
import { t } from '../i18n/translator.js';

export function buildReviewCardHTML(review) {
    const lang = getLang();
    const name = lang === 'ar' && review.nameAr ? review.nameAr : review.name;
    const city = lang === 'ar' && review.cityAr ? review.cityAr : review.city;
    const headline = lang === 'ar' && review.headlineAr ? review.headlineAr : review.headline;
    const body = lang === 'ar' && review.bodyAr ? review.bodyAr : review.body;

    const initials = name
        .split(' ')
        .map(part => part[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();

    const stars = Array.from({ length: 5 }, (_, i) =>
        i < review.rating
            ? '<i class="fa-solid fa-star text-amber-400"></i>'
            : '<i class="fa-regular fa-star text-slate-300"></i>'
    ).join('');

    const catBadgeMap = {
        'Purchase': { label: t('filterReviewsPurchase'), cls: 'bg-blue-50 text-blue-700 border-blue-200' },
        'Trade-In': { label: t('filterReviewsTrade'), cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
        'Delivery': { label: t('filterReviewsDelivery'), cls: 'bg-indigo-50 text-indigo-700 border-indigo-200' }
    };
    const catInfo = catBadgeMap[review.category] || catBadgeMap['Purchase'];

    return `
    <article class="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
        <div>
            <div class="flex items-start justify-between gap-3 mb-4">
                <div class="flex items-center gap-3">
                    <div class="w-11 h-11 rounded-full bg-gradient-to-br from-slate-800 to-blue-700 text-white font-display font-bold text-sm flex items-center justify-center shrink-0">
                        ${initials}
                    </div>
                    <div>
                        <div class="flex items-center gap-2">
                            <h3 class="font-display font-bold text-slate-900 text-sm">${name}</h3>
                            <span class="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                                <i class="fa-solid fa-circle-check"></i> ${t('verifiedBuyer')}
                            </span>
                        </div>
                        <p class="text-xs text-slate-500">${city} • ${review.date}</p>
                    </div>
                </div>
                <span class="px-2.5 py-1 rounded-lg border text-[11px] font-semibold ${catInfo.cls}">
                    ${catInfo.label}
                </span>
            </div>

            <div class="flex items-center gap-1 text-xs mb-3">${stars}</div>

            <h4 class="font-display font-bold text-slate-900 text-base leading-snug mb-2">
                "${headline}"
            </h4>
            <p class="text-slate-600 text-sm leading-relaxed">
                ${body}
            </p>
        </div>

        <div class="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span><strong class="text-slate-700">${t('purchasedLabel')}</strong> ${review.vehicle}</span>
            <i class="fa-solid fa-quote-right text-slate-200 text-base"></i>
        </div>
    </article>
    `;
}
