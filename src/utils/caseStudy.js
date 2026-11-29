export function contentText(value) {
  return typeof value === 'string' ? value.trim() : '';
}

export function isCaseStudyId(value) {
  return typeof value === 'string' && /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(value);
}

export function uniqueItems(items, isValid) {
  const seen = new Set();
  return (Array.isArray(items) ? items : []).filter(item => {
    if (!isValid(item) || seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}

export function resolveEvidence(ids, resources) {
  const wanted = new Set(Array.isArray(ids) ? ids : []);
  return resources.filter(resource => wanted.has(resource.id));
}
