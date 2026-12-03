import { INITIAL_VEHICLES } from '../data/vehicles.js';
import { INITIAL_REVIEWS } from '../data/reviews.js';

const STORAGE_KEY = 'apex_motors_state_v1';

const defaultState = {
    lang: 'en',
    filters: {
        category: 'All',
        make: 'All',
        maxPrice: 999999,
        searchQuery: '',
        sortBy: 'featured'
    },
    favorites: [1, 3],
    compareList: [],
    customVehicles: [],
    customReviews: []
};

function loadState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return structuredClone(defaultState);
        const parsed = JSON.parse(raw);
        return {
            ...structuredClone(defaultState),
            ...parsed,
            filters: { ...defaultState.filters, ...(parsed.filters || {}) }
        };
    } catch {
        return structuredClone(defaultState);
    }
}

let state = loadState();

function saveState() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
        console.warn('Could not persist state:', e);
    }
}

export function getState() {
    return state;
}

export function getLang() {
    return state.lang || 'en';
}

export function setLang(lang) {
    state.lang = lang === 'ar' ? 'ar' : 'en';
    saveState();
}

export function getAllVehicles() {
    return [...state.customVehicles, ...INITIAL_VEHICLES];
}

export function addCustomVehicle(car) {
    state.customVehicles.unshift(car);
    saveState();
}

export function getAllReviews() {
    return [...state.customReviews, ...INITIAL_REVIEWS];
}

export function addCustomReview(review) {
    state.customReviews.unshift(review);
    saveState();
}

export function updateFilters(partial) {
    state.filters = { ...state.filters, ...partial };
    saveState();
}

export function resetFilters() {
    state.filters = { ...defaultState.filters };
    saveState();
}

export function toggleFavoriteId(carId) {
    const idx = state.favorites.indexOf(carId);
    let added = false;
    if (idx > -1) {
        state.favorites.splice(idx, 1);
    } else {
        state.favorites.push(carId);
        added = true;
    }
    saveState();
    return added;
}

export function toggleCompareId(carId) {
    const idx = state.compareList.indexOf(carId);
    if (idx > -1) {
        state.compareList.splice(idx, 1);
        saveState();
        return { ok: true, added: false };
    }
    if (state.compareList.length >= 3) {
        return { ok: false, reason: 'max' };
    }
    state.compareList.push(carId);
    saveState();
    return { ok: true, added: true };
}

export function removeCompareId(carId) {
    state.compareList = state.compareList.filter(id => id !== carId);
    saveState();
}

export function clearCompareIds() {
    state.compareList = [];
    saveState();
}
