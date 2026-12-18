export function readPlayerData(player, key, fallback) {
  try {
    const value = player.getDynamicProperty(key);
    if (typeof value !== "string" || value.length === 0) return structuredClone(fallback);
    return { ...structuredClone(fallback), ...JSON.parse(value) };
  } catch {
    return structuredClone(fallback);
  }
}

export function writePlayerData(player, key, value) {
  player.setDynamicProperty(key, JSON.stringify(value));
  return value;
}
