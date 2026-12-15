import { services } from '../data/services.js';

export const getServiceBySlug = (slug) => services.find((s) => s.slug === slug);
export const getServiceById = (id) => services.find((s) => s.id === id);
