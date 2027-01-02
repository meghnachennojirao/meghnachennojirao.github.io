// Every structure in the museum is tagged and time stamped here, so versions can be tracked.
export const registry = [];
export function tag(id, kind, built, version, detail = {}) {
  const item = { id, kind, built, version, ...detail };
  registry.push(item);
  return item;
}
export const clearRegistry = () => { registry.length = 0; };
