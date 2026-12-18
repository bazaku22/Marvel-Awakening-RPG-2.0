function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

export function readPlayerData(player, key, fallback) {
  try {
    const value = player.getDynamicProperty(key);
    if (typeof value !== "string" || value.length === 0) return clone(fallback);
    return { ...clone(fallback), ...JSON.parse(value) };
  } catch {
    return clone(fallback);
  }
}

export function writePlayerData(player, key, value) {
  player.setDynamicProperty(key, JSON.stringify(value));
  return value;
}
