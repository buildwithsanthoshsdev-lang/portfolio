export const PROJECT_STORE_KEY = 'portfolio_projects_custom_v1';
export const PROJECT_ADMIN_AUTH_KEY = 'project_admin_auth';

const DEFAULT_STORE = {
  customProjects: [],
  overrides: {},
  deletedIds: [],
  order: [],
};

export function getDefaultProjectStore() {
  return { ...DEFAULT_STORE };
}

export function loadProjectStore() {
  if (typeof window === 'undefined') return getDefaultProjectStore();
  try {
    const raw = localStorage.getItem(PROJECT_STORE_KEY);
    if (!raw) return getDefaultProjectStore();
    const parsed = JSON.parse(raw);
    return {
      customProjects: Array.isArray(parsed?.customProjects) ? parsed.customProjects : [],
      overrides: parsed?.overrides && typeof parsed.overrides === 'object' ? parsed.overrides : {},
      deletedIds: Array.isArray(parsed?.deletedIds) ? parsed.deletedIds : [],
      order: Array.isArray(parsed?.order) ? parsed.order : [],
    };
  } catch {
    return getDefaultProjectStore();
  }
}

export function saveProjectStore(store) {
  if (typeof window === 'undefined') return true;
  try {
    localStorage.setItem(PROJECT_STORE_KEY, JSON.stringify(store));
    return true;
  } catch {
    return false;
  }
}

export function mergeProjectsWithStore(baseProjects, store = loadProjectStore()) {
  const deletedSet = new Set(store.deletedIds || []);
  const customMap = new Map((store.customProjects || []).map((p) => [p.id, p]));

  const mergedBuiltIns = baseProjects
    .filter((p) => !deletedSet.has(p.id))
    .map((p) => (store.overrides?.[p.id] ? { ...p, ...store.overrides[p.id] } : p));

  const customList = (store.customProjects || [])
    .filter((p) => !deletedSet.has(p.id))
    .map((p) => (store.overrides?.[p.id] ? { ...p, ...store.overrides[p.id] } : p));

  const combined = [...customList, ...mergedBuiltIns];
  if (!store.order || store.order.length === 0) return combined;

  const orderIndex = new Map(store.order.map((id, idx) => [id, idx]));
  return [...combined].sort((a, b) => {
    const ia = orderIndex.has(a.id) ? orderIndex.get(a.id) : customMap.has(a.id) ? -1 : 9999;
    const ib = orderIndex.has(b.id) ? orderIndex.get(b.id) : customMap.has(b.id) ? -1 : 9999;
    return ia - ib;
  });
}
