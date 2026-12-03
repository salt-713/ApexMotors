export const ALLOWED_FAKE_CARDS = [
    {
        id: 'visa-demo',
        brand: 'VISA',
        number: '4532015112830001',
        masked: '•••• •••• •••• 0001',
        expiry: '12/28',
        cvv: '424',
        holder: 'ABDULRAHMAN HUSSAIN',
        gradient: 'from-blue-600 via-indigo-700 to-slate-900'
    },
    {
        id: 'mc-demo',
        brand: 'MASTERCARD',
        number: '5412751234120002',
        masked: '•••• •••• •••• 0002',
        expiry: '09/29',
        cvv: '888',
        holder: 'HANNA HADDAD',
        gradient: 'from-rose-600 via-amber-600 to-slate-900'
    },
    {
        id: 'amex-demo',
        brand: 'AMEX',
        number: '3782822463100003',
        masked: '•••• •••••• 0003',
        expiry: '06/28',
        cvv: '1004',
        holder: 'KAIS KAMEL',
        gradient: 'from-emerald-600 via-teal-700 to-slate-900'
    }
];

export function normalizeCardNumber(raw = '') {
    return raw.replace(/\D/g, '');
}

export function validateFakeCard({ number, expiry, cvv, holder }) {
    const cleanNum = normalizeCardNumber(number);
    const cleanExp = (expiry || '').trim();
    const cleanCvv = (cvv || '').trim();
    const cleanHolder = (holder || '').trim().toUpperCase();

    const matched = ALLOWED_FAKE_CARDS.find(
        c =>
            c.number === cleanNum &&
            c.expiry === cleanExp &&
            c.cvv === cleanCvv &&
            c.holder === cleanHolder
    );

    return {
        valid: Boolean(matched),
        card: matched || null
    };
}
