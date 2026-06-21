export const cn = (...classes) => classes.filter(Boolean).join(' ');
export const makeId = (prefix = 'item') => `${prefix}-${crypto.randomUUID()}`;
export const initials = (first = '', last = '') => `${first[0] || ''}${last[0] || ''}`.toUpperCase();
