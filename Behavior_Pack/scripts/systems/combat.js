export function calculateDamage(attackerAttack, defenderDefense, skillPower = 0) {
  const attack = Math.max(0, Number(attackerAttack) || 0);
  const defense = Math.max(0, Number(defenderDefense) || 0);
  const power = Math.max(0, Number(skillPower) || 0);
  return Math.max(1, Math.floor(attack + power - defense * 0.5));
}

export function applyEnergyCost(character, amount) {
  const cost = Math.max(0, Math.floor(Number(amount) || 0));
  if (character.energy < cost) return { ok: false, character };
  return {
    ok: true,
    character: { ...character, energy: character.energy - cost }
  };
}
