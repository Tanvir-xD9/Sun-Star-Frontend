// Helpers for the category catalog: categories may sit under a parent (parentId).

// A category whose parent is missing (e.g. hidden) counts as top level.
export const topLevel = (categories = []) =>
  categories.filter((c) => !c.parentId || !categories.some((p) => p.id === c.parentId));

export const childrenOf = (categories = [], id) =>
  categories.filter((c) => c.parentId === id);

// The category's own id plus every sub-category below it.
export const subtreeIds = (categories = [], id) => {
  const ids = [id];
  for (let i = 0; i < ids.length; i++) {
    childrenOf(categories, ids[i]).forEach((c) => {
      if (!ids.includes(c.id)) ids.push(c.id);
    });
  }
  return ids;
};

// Products in the category and all its sub-categories.
export const productCount = (categories = [], id) =>
  subtreeIds(categories, id).reduce(
    (sum, cid) => sum + (categories.find((c) => c.id === cid)?._count?.products || 0),
    0,
  );

// [topLevel, ..., category] for the given category.
export const pathTo = (categories = [], category) => {
  const path = [];
  let current = category;
  while (current && !path.includes(current)) {
    path.unshift(current);
    current = categories.find((c) => c.id === current.parentId);
  }
  return path;
};
