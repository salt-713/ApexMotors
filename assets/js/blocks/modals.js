import {
    getState,
    getLang,
    getAllVehicles,
    addCustomVehicle,
    toggleFavoriteId,
    resetFilters
} from '../state/store.js';
import { ALLOWED_FAKE_CARDS, validateFakeCard } from '../data/fake-cards.js';
import { t } from '../i18n/translator.js';
import { showToast } from '../utils/toast.js';

export function mountModals(onStateChange) {
    let host = document.getElementById('block-modals');
    if (!host) {
        host = document.createElement('div');
        host.id = 'block-modals';
        document.body.appendChild(host);
    }

    host.innerHTML = `
    <!-- VEHICLE DETAILS & FINANCING MODAL -->
    <div id="vehicle-modal" class="fixed inset-0 z-50 hidden overflow-y-auto bg-slate-950/80 backdrop-blur-sm p-3 sm:p-6">
        <div class="min-h-full flex items-center justify-center">
            <div class="bg-white w-full max-w-5xl rounded-3xl shadow-2xl overflow-hidden border border-slate-200 relative my-8">
                <button id="close-vehicle-modal" class="absolute top-4 end-4 z-20 w-10 h-10 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white flex items-center justify-center transition-colors" aria-label="Close modal">
                    <i class="fa-solid fa-xmark text-lg"></i>
                </button>
                <div id="vehicle-modal-content"></div>
            </div>
        </div>
    </div>

    <!-- COMPARISON MODAL -->
    <div id="compare-modal" class="fixed inset-0 z-50 hidden overflow-y-auto bg-slate-950/80 backdrop-blur-sm p-3 sm:p-6">
        <div class="min-h-full flex items-center justify-center">
            <div class="bg-white w-full max-w-5xl rounded-3xl shadow-2xl overflow-hidden border border-slate-200 relative my-8">
                <div class="flex items-center justify-between px-6 py-5 bg-apex-950 text-white">
                    <div>
                        <h3 class="font-display text-xl font-bold">${t('compareModalTitle')}</h3>
                        <p class="text-xs text-slate-400">${t('compareModalSub')}</p>
                    </div>
                    <button id="close-compare-modal" class="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center transition-colors">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>
                <div id="compare-modal-body" class="p-6 overflow-x-auto"></div>
            </div>
        </div>
    </div>

    <!-- SAVED FAVORITES MODAL -->
    <div id="favorites-modal" class="fixed inset-0 z-50 hidden overflow-y-auto bg-slate-950/80 backdrop-blur-sm p-3 sm:p-6">
        <div class="min-h-full flex items-center justify-center">
            <div class="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden border border-slate-200 relative my-8">
                <div class="flex items-center justify-between px-6 py-5 bg-apex-950 text-white">
                    <div class="flex items-center gap-2.5">
                        <i class="fa-solid fa-heart text-rose-500"></i>
                        <h3 class="font-display text-lg font-bold">${t('savedGarage')}</h3>
                    </div>
                    <button id="close-favorites-modal" class="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>
                <div id="favorites-modal-body" class="p-6 max-h-[70vh] overflow-y-auto space-y-4"></div>
            </div>
        </div>
    </div>

    <!-- LIST YOUR CAR MODAL -->
    <div id="list-car-modal" class="fixed inset-0 z-50 hidden overflow-y-auto bg-slate-950/80 backdrop-blur-sm p-3 sm:p-6">
        <div class="min-h-full flex items-center justify-center">
            <div class="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden border border-slate-200 relative my-8">
                <div class="flex items-center justify-between px-6 py-5 bg-apex-950 text-white">
                    <div>
                        <h3 class="font-display text-lg font-bold">${t('listModalTitle')}</h3>
                        <p class="text-xs text-slate-400">${t('listModalSub')}</p>
                    </div>
                    <button id="close-list-car-modal" class="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>
                <form id="list-car-form" class="p-6 space-y-4">
                    <div class="grid grid-cols-2 gap-3">
                        <div>
                            <label class="block text-xs font-semibold text-slate-700 mb-1">${t('year')}</label>
                            <input type="number" id="list-year" required min="1990" max="2026" value="2024" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none">
                        </div>
                        <div>
                            <label class="block text-xs font-semibold text-slate-700 mb-1">${t('bodyStyle')}</label>
                            <select id="list-category" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none">
                                <option value="Sports">${t('pillSports')}</option>
                                <option value="SUV">${t('pillSUV')}</option>
                                <option value="Sedan">${t('pillSedan')}</option>
                                <option value="Electric">${t('pillElectric')}</option>
                            </select>
                        </div>
                    </div>
                    <div class="grid grid-cols-2 gap-3">
                        <div>
                            <label class="block text-xs font-semibold text-slate-700 mb-1">${t('make')}</label>
                            <input type="text" id="list-make" required placeholder="Porsche" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none">
                        </div>
                        <div>
                            <label class="block text-xs font-semibold text-slate-700 mb-1">${t('modelTrim')}</label>
                            <input type="text" id="list-model" required placeholder="911 Carrera S" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none">
                        </div>
                    </div>
                    <div class="grid grid-cols-2 gap-3">
                        <div>
                            <label class="block text-xs font-semibold text-slate-700 mb-1">${t('askingPrice')}</label>
                            <input type="number" id="list-price" required min="5000" placeholder="95000" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none">
                        </div>
                        <div>
                            <label class="block text-xs font-semibold text-slate-700 mb-1">${t('mileage')}</label>
                            <input type="number" id="list-mileage" required min="0" placeholder="8500" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none">
                        </div>
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">${t('fuelPowertrain')}</label>
                        <select id="list-fuel" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none">
                            <option value="Gasoline">${t('fuelGas')}</option>
                            <option value="Hybrid">${t('fuelHybrid')}</option>
                            <option value="Electric">${t('fuelElectric')}</option>
                        </select>
                    </div>
                    <button type="submit" class="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-lg shadow-blue-600/20 transition-all">
                        ${t('publishListing')}
                    </button>
                </form>
            </div>
        </div>
    </div>
    `;

    const closeModal = id => {
        document.getElementById(id)?.classList.add('hidden');
        document.body.style.overflow = '';
    };

    document.getElementById('close-vehicle-modal')?.addEventListener('click', () => closeModal('vehicle-modal'));
    document.getElementById('close-compare-modal')?.addEventListener('click', () => closeModal('compare-modal'));
    document.getElementById('close-favorites-modal')?.addEventListener('click', () => closeModal('favorites-modal'));
    document.getElementById('close-list-car-modal')?.addEventListener('click', () => closeModal('list-car-modal'));

    function openVehicle(carId) {
        const car = getAllVehicles().find(v => v.id === carId);
        if (!car) return;

        const lang = getLang();
        const badgeText = lang === 'ar' && car.badgeAr ? car.badgeAr : car.badge;
        const driveText = lang === 'ar' && car.drivetrainAr ? car.drivetrainAr : car.drivetrain;
        const extText = lang === 'ar' && car.exteriorColorAr ? car.exteriorColorAr : car.exteriorColor;
        const feats = lang === 'ar' && car.featuresAr ? car.featuresAr : car.features;
        const defaultDown = Math.round(car.price * 0.15);

        const modalBody = document.getElementById('vehicle-modal-content');
        modalBody.innerHTML = `
            <div class="grid grid-cols-1 lg:grid-cols-12">
                <div class="lg:col-span-7 bg-slate-50 p-6 sm:p-8 border-b lg:border-b-0 lg:border-e border-slate-200">
                    <div class="relative rounded-2xl overflow-hidden bg-slate-900 aspect-[16/10] shadow-md mb-6">
                        <img src="${car.image}" alt="${car.year} ${car.make} ${car.model}" class="w-full h-full object-cover"
                             onerror="this.src='https://placehold.co/800x500/10141d/ffffff?text=${encodeURIComponent(car.make + ' ' + car.model)}'">
                        <span class="absolute top-3 start-3 px-3 py-1 rounded-lg ${car.badgeColor} text-white text-xs font-bold uppercase tracking-wider">${badgeText}</span>
                    </div>

                    <div class="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                        <div>
                            <span class="text-xs font-bold uppercase tracking-wider text-blue-600">${car.year} • ${car.make}</span>
                            <h2 class="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">${car.model}</h2>
                        </div>
                        <div class="text-end">
                            <span class="font-display text-2xl sm:text-3xl font-extrabold text-slate-900" dir="ltr">$${car.price.toLocaleString()}</span>
                            <span class="block text-xs text-emerald-600 font-semibold">${t('noHagglePrice')}</span>
                        </div>
                    </div>

                    <h4 class="font-display text-sm font-bold uppercase tracking-wider text-slate-400 mt-6 mb-3">${t('vehicleSpecs')}</h4>
                    <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
                        <div class="bg-white p-3 rounded-xl border border-slate-200/80">
                            <span class="block text-xs text-slate-400">${t('specMileage')}</span>
                            <strong class="text-slate-900">${car.mileage.toLocaleString()} ${t('mi')}</strong>
                        </div>
                        <div class="bg-white p-3 rounded-xl border border-slate-200/80">
                            <span class="block text-xs text-slate-400">${t('specPowertrain')}</span>
                            <strong class="text-slate-900 text-xs" dir="ltr">${car.engine}</strong>
                        </div>
                        <div class="bg-white p-3 rounded-xl border border-slate-200/80">
                            <span class="block text-xs text-slate-400">${t('specOutput')}</span>
                            <strong class="text-slate-900" dir="ltr">${car.horsepower}</strong>
                        </div>
                        <div class="bg-white p-3 rounded-xl border border-slate-200/80">
                            <span class="block text-xs text-slate-400">${t('specDrivetrain')}</span>
                            <strong class="text-slate-900">${driveText}</strong>
                        </div>
                        <div class="bg-white p-3 rounded-xl border border-slate-200/80">
                            <span class="block text-xs text-slate-400">${t('specEfficiency')}</span>
                            <strong class="text-slate-900" dir="ltr">${car.mpg}</strong>
                        </div>
                        <div class="bg-white p-3 rounded-xl border border-slate-200/80">
                            <span class="block text-xs text-slate-400">${t('specExterior')}</span>
                            <strong class="text-slate-900">${extText}</strong>
                        </div>
                    </div>

                    <div class="mt-3 text-xs text-slate-500 flex items-center justify-between bg-white px-3.5 py-2 rounded-xl border border-slate-200/80">
                        <span dir="ltr"><strong>VIN:</strong> ${car.vin}</span>
                        <span class="text-emerald-600 font-semibold"><i class="fa-solid fa-circle-check me-1"></i>${t('cleanCarfax')}</span>
                    </div>

                    <h4 class="font-display text-sm font-bold uppercase tracking-wider text-slate-400 mt-6 mb-3">${t('notableEquipment')}</h4>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        ${feats.map(feat => `
                            <div class="flex items-center gap-2 text-xs font-medium text-slate-700 bg-white px-3 py-2 rounded-lg border border-slate-200/60">
                                <i class="fa-solid fa-check text-blue-600"></i>
                                <span>${feat}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Right Column: Financing + Inquiry + Fake Card Checkout -->
                <div class="lg:col-span-5 p-6 sm:p-8 flex flex-col space-y-6 bg-white">
                    <div class="bg-apex-950 text-white rounded-2xl p-5 shadow-lg">
                        <div class="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                            <span class="text-xs font-bold uppercase tracking-wider text-blue-400">${t('paymentEstimator')}</span>
                            <span class="text-xs text-slate-400">${t('estMonthlyShort')}</span>
                        </div>

                        <div class="text-center mb-5">
                            <div id="calc-monthly-output" class="font-display text-4xl font-extrabold text-white" dir="ltr">$1,412/mo</div>
                            <p id="calc-financed-subtitle" class="text-[11px] text-slate-400 mt-1"></p>
                        </div>

                        <div class="space-y-4 text-xs">
                            <div>
                                <div class="flex justify-between mb-1">
                                    <span class="text-slate-300 font-medium">${t('downPayment')}</span>
                                    <strong id="calc-down-label" class="text-white" dir="ltr">$${defaultDown.toLocaleString()}</strong>
                                </div>
                                <input type="range" id="calc-down-slider" min="0" max="${Math.round(car.price * 0.6)}" step="500" value="${defaultDown}" class="w-full cursor-pointer">
                            </div>

                            <div class="grid grid-cols-2 gap-3 pt-1">
                                <div>
                                    <label class="block text-slate-300 font-medium mb-1">${t('loanTerm')}</label>
                                    <select id="calc-term" class="w-full rounded-xl bg-apex-800 border border-slate-700 px-3 py-2 text-white font-semibold focus:outline-none">
                                        <option value="36">36 ${t('months')}</option>
                                        <option value="48">48 ${t('months')}</option>
                                        <option value="60" selected>60 ${t('months')}</option>
                                        <option value="72">72 ${t('months')}</option>
                                    </select>
                                </div>
                                <div>
                                    <label class="block text-slate-300 font-medium mb-1">${t('estApr')}</label>
                                    <input type="number" id="calc-apr" value="5.49" step="0.1" min="0" max="20" class="w-full rounded-xl bg-apex-800 border border-slate-700 px-3 py-2 text-white font-semibold focus:outline-none">
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h4 class="font-display text-base font-bold text-slate-900 mb-1">${t('scheduleTitle')}</h4>
                        <p class="text-xs text-slate-500 mb-4">${t('scheduleSub')}</p>

                        <form id="test-drive-form" class="space-y-3">
                            <input type="text" required placeholder="${t('fullName')}" class="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none">
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <input type="email" required placeholder="${t('emailAddress')}" class="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none">
                                <input type="tel" required placeholder="${t('phoneNumber')}" class="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none">
                            </div>
                            <select class="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-700 focus:ring-2 focus:ring-blue-600 focus:outline-none">
                                <option value="test-drive">${t('optTestDrive')}</option>
                                <option value="virtual-walkaround">${t('optWalkaround')}</option>
                                <option value="reserve">${t('optReserve')}</option>
                            </select>
                            <button type="submit" class="w-full py-3 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-lg shadow-blue-600/25 transition-all active:scale-95">
                                ${t('confirmAppointment')}
                            </button>
                        </form>

                        <div id="inquiry-confirmation" class="hidden bg-emerald-50 border border-emerald-200 rounded-2xl p-5 text-center space-y-2">
                            <div class="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto text-xl">
                                <i class="fa-solid fa-check"></i>
                            </div>
                            <h5 class="font-display font-bold text-slate-900">${t('requestConfirmed')}</h5>
                            <p class="text-xs text-slate-600 leading-relaxed">
                                ${t('requestConfirmedDesc', { car: `${car.year} ${car.make} ${car.model}` })}
                            </p>
                        </div>
                    </div>

                    <!-- FAKE ANIMATED CREDIT CARD CHECKOUT -->
                    <div class="border-t border-slate-200 pt-5 space-y-4">
                        <div class="flex items-center justify-between gap-2">
                            <div>
                                <h4 class="font-display text-sm font-bold text-slate-900">${t('buyWithFakeCard')}</h4>
                                <p class="text-[11px] text-amber-700 font-medium">${t('fakeCardBadge')}</p>
                            </div>
                            <button type="button" id="autofill-fake-card" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold transition-colors">
                                ${t('fillDemoCardBtn')}
                            </button>
                        </div>

                        <!-- 3D Flipping Fake Card Visual -->
                        <div class="card-3d-scene w-full max-w-sm mx-auto">
                            <div id="fake-card-3d" class="card-3d-inner w-full aspect-[1.6/1]">
                                <div id="fake-card-front" class="card-face absolute inset-0 rounded-2xl bg-gradient-to-br ${ALLOWED_FAKE_CARDS[0].gradient} text-white p-5 shadow-xl flex flex-col justify-between">
                                    <div class="flex items-center justify-between">
                                        <span class="px-2 py-0.5 rounded bg-white/15 text-[10px] font-bold tracking-wider uppercase">DEMO CARD</span>
                                        <span id="preview-card-brand" class="font-display font-extrabold text-sm tracking-widest">VISA</span>
                                    </div>
                                    <div id="preview-card-number" class="font-mono text-base sm:text-lg tracking-widest text-white/95" dir="ltr">
                                        •••• •••• •••• 0001
                                    </div>
                                    <div class="flex items-end justify-between text-xs">
                                        <div>
                                            <span class="block text-[9px] uppercase text-white/60">${t('cardHolderLabel')}</span>
                                            <span id="preview-card-holder" class="font-semibold tracking-wide uppercase">TARIQ AL-MANSOOR</span>
                                        </div>
                                        <div class="text-end" dir="ltr">
                                            <span class="block text-[9px] uppercase text-white/60">EXP</span>
                                            <span id="preview-card-exp" class="font-mono font-semibold">12/28</span>
                                        </div>
                                    </div>
                                </div>

                                <div class="card-face card-face-back absolute inset-0 rounded-2xl bg-gradient-to-br from-slate-800 via-slate-900 to-black text-white shadow-xl flex flex-col justify-between overflow-hidden">
                                    <div class="w-full h-9 bg-slate-950 mt-5"></div>
                                    <div class="px-5">
                                        <span class="block text-[10px] uppercase tracking-wider text-slate-400 mb-1">CVV</span>
                                        <div class="bg-white text-slate-900 font-mono font-bold text-sm px-3 py-1.5 rounded text-end" dir="ltr">
                                            <span id="preview-card-cvv">424</span>
                                        </div>
                                    </div>
                                    <div class="px-5 pb-4 flex items-center justify-between text-[10px] text-slate-400">
                                        <span>APEX SIMULATED GATEWAY</span>
                                        <span>NO REAL CHARGE</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="bg-slate-50 border border-slate-200 rounded-xl p-3 text-[11px] text-slate-600 space-y-1">
                            <p class="font-semibold text-slate-800">${t('allowedCardsHint')}</p>
                            <div class="font-mono text-[10px] space-y-0.5" dir="ltr">
                                <div>1) 4532 0151 1283 0001 • Exp 12/28 • CVV 424 • TARIQ AL-MANSOOR</div>
                                <div>2) 5412 7512 3412 0002 • Exp 09/29 • CVV 888 • NADIA HADDAD</div>
                                <div>3) 3782 8224 6310 0003 • Exp 06/28 • CVV 1004 • DEVON PATEL</div>
                            </div>
                        </div>

                        <form id="fake-card-form" class="space-y-3">
                            <input type="text" id="fc-holder" required placeholder="${t('cardHolderLabel')}" class="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm uppercase focus:ring-2 focus:ring-blue-600 focus:outline-none">
                            <input type="text" id="fc-number" required placeholder="${t('cardNumberLabel')}" dir="ltr" class="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-mono focus:ring-2 focus:ring-blue-600 focus:outline-none">
                            <div class="grid grid-cols-2 gap-3">
                                <input type="text" id="fc-expiry" required placeholder="${t('cardExpiryLabel')}" maxlength="5" dir="ltr" class="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-mono focus:ring-2 focus:ring-blue-600 focus:outline-none">
                                <input type="text" id="fc-cvv" required placeholder="${t('cardCvvLabel')}" maxlength="4" dir="ltr" class="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-mono focus:ring-2 focus:ring-blue-600 focus:outline-none">
                            </div>
                            <p id="fc-error" class="hidden text-xs font-semibold text-rose-600"></p>
                            <button type="submit" id="fc-submit-btn" class="w-full py-3 px-5 rounded-xl bg-slate-900 hover:bg-blue-600 text-white font-bold text-sm transition-all flex items-center justify-center gap-2">
                                <i class="fa-regular fa-credit-card"></i>
                                <span>${t('payFakeCardBtn')}</span>
                            </button>
                        </form>

                        <div id="fc-processing" class="hidden text-center py-4 text-xs font-semibold text-blue-600">
                            <i class="fa-solid fa-spinner fa-spin me-1.5"></i> ${t('cardProcessingText')}
                        </div>

                        <div id="fc-success" class="hidden bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-center space-y-1.5">
                            <div class="text-emerald-600 text-xl"><i class="fa-solid fa-circle-check"></i></div>
                            <h5 class="font-display font-bold text-slate-900 text-sm">${t('cardSuccessTitle')}</h5>
                            <p id="fc-success-msg" class="text-xs text-slate-600"></p>
                        </div>
                    </div>
                </div>
            </div>
        `;

        const recalc = () => {
            const down = parseFloat(document.getElementById('calc-down-slider').value) || 0;
            const months = parseInt(document.getElementById('calc-term').value, 10) || 60;
            const apr = parseFloat(document.getElementById('calc-apr').value) || 0;
            const principal = Math.max(0, car.price - down);

            document.getElementById('calc-down-label').textContent = `$${down.toLocaleString()}`;
            document.getElementById('calc-financed-subtitle').textContent = t('basedOnFinanced', {
                amount: `$${principal.toLocaleString()}`
            });

            let monthly = 0;
            if (principal > 0) {
                if (apr === 0) monthly = principal / months;
                else {
                    const r = apr / 100 / 12;
                    monthly = (principal * r) / (1 - Math.pow(1 + r, -months));
                }
            }
            document.getElementById('calc-monthly-output').textContent = `$${Math.round(monthly).toLocaleString()}/mo`;
        };

        document.getElementById('calc-down-slider').addEventListener('input', recalc);
        document.getElementById('calc-term').addEventListener('change', recalc);
        document.getElementById('calc-apr').addEventListener('input', recalc);
        document.getElementById('test-drive-form').addEventListener('submit', e => {
            e.preventDefault();
            document.getElementById('test-drive-form').classList.add('hidden');
            document.getElementById('inquiry-confirmation').classList.remove('hidden');
            showToast(t('toastInquirySent'), 'success');
        });

        const card3d = document.getElementById('fake-card-3d');
        const cardFront = document.getElementById('fake-card-front');
        const fcHolder = document.getElementById('fc-holder');
        const fcNumber = document.getElementById('fc-number');
        const fcExpiry = document.getElementById('fc-expiry');
        const fcCvv = document.getElementById('fc-cvv');
        const fcError = document.getElementById('fc-error');

        const syncCardPreview = () => {
            const digits = (fcNumber.value || '').replace(/\D/g, '');
            const matchPreset = ALLOWED_FAKE_CARDS.find(c => c.number.startsWith(digits) && digits.length >= 4);

            if (matchPreset) {
                document.getElementById('preview-card-brand').textContent = matchPreset.brand;
                cardFront.className = `card-face absolute inset-0 rounded-2xl bg-gradient-to-br ${matchPreset.gradient} text-white p-5 shadow-xl flex flex-col justify-between`;
            }

            document.getElementById('preview-card-number').textContent = fcNumber.value.trim() || '•••• •••• •••• 0001';
            document.getElementById('preview-card-holder').textContent = (fcHolder.value || 'TARIQ AL-MANSOOR').toUpperCase();
            document.getElementById('preview-card-exp').textContent = fcExpiry.value.trim() || '12/28';
            document.getElementById('preview-card-cvv').textContent = fcCvv.value.trim() || '424';
        };

        fcHolder.addEventListener('input', syncCardPreview);
        fcNumber.addEventListener('input', syncCardPreview);
        fcExpiry.addEventListener('input', syncCardPreview);
        fcCvv.addEventListener('input', syncCardPreview);
        fcCvv.addEventListener('focus', () => card3d.classList.add('is-flipped'));
        fcCvv.addEventListener('blur', () => card3d.classList.remove('is-flipped'));

        document.getElementById('autofill-fake-card')?.addEventListener('click', () => {
            const preset = ALLOWED_FAKE_CARDS[0];
            fcHolder.value = preset.holder;
            fcNumber.value = preset.number.replace(/(.{4})/g, '$1 ').trim();
            fcExpiry.value = preset.expiry;
            fcCvv.value = preset.cvv;
            fcError.classList.add('hidden');
            syncCardPreview();
        });

        document.getElementById('fake-card-form')?.addEventListener('submit', e => {
            e.preventDefault();
            const check = validateFakeCard({
                holder: fcHolder.value,
                number: fcNumber.value,
                expiry: fcExpiry.value,
                cvv: fcCvv.value
            });

            if (!check.valid) {
                fcError.textContent = t('cardInvalidError');
                fcError.classList.remove('hidden');
                return;
            }

            fcError.classList.add('hidden');
            document.getElementById('fake-card-form').classList.add('hidden');
            document.getElementById('fc-processing').classList.remove('hidden');
            card3d.classList.add('card-processing');

            setTimeout(() => {
                card3d.classList.remove('card-processing');
                document.getElementById('fc-processing').classList.add('hidden');
                document.getElementById('fc-success-msg').textContent = t('cardSuccessDesc', {
                    car: `${car.year} ${car.make} ${car.model}`,
                    brand: check.card.brand,
                    masked: check.card.masked
                });
                document.getElementById('fc-success').classList.remove('hidden');
                showToast(t('cardSuccessTitle'), 'success');
            }, 1200);
        });

        recalc();
        document.getElementById('vehicle-modal').classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    function openCompare() {
        const { compareList } = getState();
        if (compareList.length < 2) {
            showToast(t('toastMinCompare'), 'warning');
            return;
        }
        const vehicles = getAllVehicles();
        const selectedCars = compareList.map(id => vehicles.find(v => v.id === id)).filter(Boolean);

        const specs = [
            { label: t('price'), render: c => `<span class="font-display font-extrabold text-lg text-slate-900" dir="ltr">$${c.price.toLocaleString()}</span>` },
            { label: t('specMileage'), render: c => `${c.mileage.toLocaleString()} ${t('mi')}` },
            { label: t('bodyStyle'), render: c => c.category },
            { label: t('specPowertrain'), render: c => `<span dir="ltr">${c.engine}</span>` },
            { label: t('specOutput'), render: c => `<strong dir="ltr">${c.horsepower}</strong>` },
            { label: t('specDrivetrain'), render: c => (getLang() === 'ar' && c.drivetrainAr ? c.drivetrainAr : c.drivetrain) },
            { label: t('transmission'), render: c => (getLang() === 'ar' && c.transmissionAr ? c.transmissionAr : c.transmission) },
            { label: t('specEfficiency'), render: c => `<span dir="ltr">${c.mpg}</span>` },
            { label: t('specExterior'), render: c => (getLang() === 'ar' && c.exteriorColorAr ? c.exteriorColorAr : c.exteriorColor) }
        ];

        document.getElementById('compare-modal-body').innerHTML = `
            <table class="w-full text-start border-collapse min-w-[600px]">
                <thead>
                    <tr>
                        <th class="p-3 w-40 text-xs font-bold uppercase tracking-wider text-slate-400 align-bottom text-start">${t('specification')}</th>
                        ${selectedCars.map(car => `
                            <th class="p-3 align-top text-start">
                                <div class="rounded-xl overflow-hidden aspect-[16/10] bg-slate-900 mb-3">
                                    <img src="${car.image}" alt="${car.model}" class="w-full h-full object-cover">
                                </div>
                                <span class="text-xs font-bold text-blue-600 uppercase">${car.year} ${car.make}</span>
                                <h4 class="font-display text-base font-bold text-slate-900">${car.model}</h4>
                            </th>
                        `).join('')}
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-200 text-sm">
                    ${specs.map(s => `
                        <tr class="hover:bg-slate-50">
                            <td class="p-3.5 font-semibold text-slate-500 text-xs uppercase tracking-wider">${s.label}</td>
                            ${selectedCars.map(car => `<td class="p-3.5 text-slate-800">${s.render(car)}</td>`).join('')}
                        </tr>
                    `).join('')}
                    <tr>
                        <td class="p-3.5"></td>
                        ${selectedCars.map(car => `
                            <td class="p-3.5">
                                <button data-pick-car="${car.id}" class="pick-compare-car w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors">
                                    ${t('selectVehicle')}
                                </button>
                            </td>
                        `).join('')}
                    </tr>
                </tbody>
            </table>
        `;

        document.querySelectorAll('.pick-compare-car').forEach(btn => {
            btn.addEventListener('click', () => {
                closeModal('compare-modal');
                openVehicle(Number(btn.dataset.pickCar));
            });
        });

        document.getElementById('compare-modal').classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    function openFavorites() {
        const { favorites } = getState();
        const vehicles = getAllVehicles();
        const body = document.getElementById('favorites-modal-body');

        if (favorites.length === 0) {
            body.innerHTML = `
                <div class="text-center py-10">
                    <i class="fa-regular fa-heart text-4xl text-slate-300 mb-3"></i>
                    <p class="font-display font-bold text-slate-800">${t('noSavedTitle')}</p>
                    <p class="text-xs text-slate-500 mt-1">${t('noSavedDesc')}</p>
                </div>
            `;
        } else {
            body.innerHTML = favorites.map(id => {
                const car = vehicles.find(v => v.id === id);
                if (!car) return '';
                return `
                    <div class="flex items-center justify-between gap-4 p-3 rounded-2xl border border-slate-200 hover:bg-slate-50 transition-colors">
                        <div class="flex items-center gap-3.5">
                            <img src="${car.image}" alt="${car.model}" class="w-20 h-14 rounded-xl object-cover bg-slate-900">
                            <div>
                                <h4 class="font-display font-bold text-sm text-slate-900">${car.year} ${car.make} ${car.model}</h4>
                                <p class="text-xs text-slate-500">${car.mileage.toLocaleString()} ${t('mi')} • $${car.price.toLocaleString()}</p>
                            </div>
                        </div>
                        <div class="flex items-center gap-2">
                            <button data-view-fav="${car.id}" class="view-fav-btn px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-blue-600 transition-colors">
                                ${t('view')}
                            </button>
                            <button data-del-fav="${car.id}" class="del-fav-btn p-2 text-slate-400 hover:text-rose-500" aria-label="Remove">
                                <i class="fa-solid fa-trash-can text-xs"></i>
                            </button>
                        </div>
                    </div>
                `;
            }).join('');

            body.querySelectorAll('.view-fav-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    closeModal('favorites-modal');
                    openVehicle(Number(btn.dataset.viewFav));
                });
            });

            body.querySelectorAll('.del-fav-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = Number(btn.dataset.delFav);
                    const car = vehicles.find(v => v.id === id);
                    toggleFavoriteId(id);
                    if (car) showToast(t('toastRemovedSaved', { car: `${car.make} ${car.model}` }), 'info');
                    if (typeof onStateChange === 'function') onStateChange();
                    openFavorites();
                });
            });
        }

        document.getElementById('favorites-modal').classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    function openListCar() {
        document.getElementById('list-car-modal').classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    document.getElementById('list-car-form')?.addEventListener('submit', e => {
        e.preventDefault();
        const year = parseInt(document.getElementById('list-year').value, 10);
        const category = document.getElementById('list-category').value;
        const make = document.getElementById('list-make').value.trim();
        const model = document.getElementById('list-model').value.trim();
        const price = parseInt(document.getElementById('list-price').value, 10);
        const mileage = parseInt(document.getElementById('list-mileage').value, 10);
        const fuel = document.getElementById('list-fuel').value;

        const newCar = {
            id: Date.now(),
            year,
            make,
            model,
            category,
            price,
            mileage,
            fuel,
            fuelAr: fuel === 'Electric' ? 'كهربائية' : fuel === 'Hybrid' ? 'هايبرد' : 'بنزين',
            transmission: fuel === 'Electric' ? 'Direct Drive' : 'Automatic',
            transmissionAr: fuel === 'Electric' ? 'دفع مباشر' : 'أوتوماتيك',
            badge: 'New Arrival',
            badgeAr: 'وصل حديثاً',
            badgeColor: 'bg-indigo-600',
            image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=80',
            engine: fuel === 'Electric' ? 'Dual-Motor EV' : 'Turbocharged Powertrain',
            horsepower: '420 hp',
            mpg: fuel === 'Electric' ? '310 mi Range' : '22 City / 29 Hwy',
            drivetrain: 'All-Wheel Drive',
            drivetrainAr: 'دفع كلي',
            vin: 'APX' + Math.floor(10000000000000 + Math.random() * 90000000000000),
            exteriorColor: 'Metallic Obsidian',
            exteriorColorAr: 'أسود أوبسيديان ميتاليك',
            features: ['Apex 150-Point Certified', 'Clean Title Verified', 'Premium Leather Interior', 'Navigation & Apple CarPlay'],
            featuresAr: ['فحص أبيكس 150 نقطة', 'سجل ملكية نظيف وموثق', 'مقصورة جلدية فاخرة', 'نظام ملاحة وأبل كاربلاي']
        };

        addCustomVehicle(newCar);
        resetFilters();
        closeModal('list-car-modal');
        showToast(t('toastListingLive', { car: `${year} ${make} ${model}` }), 'success');
        if (typeof onStateChange === 'function') onStateChange();
    });

    window.ApexModals = {
        openVehicle,
        openCompare,
        openFavorites,
        openListCar
    };
}
