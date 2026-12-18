export function renderHud(player, character) {
  const hp = Math.max(0, Math.min(character.hp, character.maxHp));
  const energy = Math.max(0, Math.min(character.energy, character.maxEnergy));
  const nextLevelExp = character.level * 100;

  const line =
    `§bSTARK  //  MARVEL AWAKENING§r  §7LV.${character.level}  ${character.rank}§r\n` +
    `§cHP §f${hp}/${character.maxHp}  §bENERGY §f${energy}/${character.maxEnergy}\n` +
    `§eEXP §f${character.exp}/${nextLevelExp}  §6COINS §f${character.coins}  §dSP §f${character.skillPoints}`;

  try {
    player.onScreenDisplay.setActionBar(line);
  } catch {
    // Keep gameplay running if a client does not support this display call.
  }
}
