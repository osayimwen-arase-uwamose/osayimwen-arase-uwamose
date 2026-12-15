import { projects } from '../data/projects.js';

export const getProjectById = (id) => projects.find((p) => p.id === id);
export const getProjectsByService = (serviceId) => projects.filter((p) => p.serviceId === serviceId);
