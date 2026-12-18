export const SKILL_UPGRADES = {
  power_training: { name: "Power Training", stat: "attack", amount: 2 },
  combat_armor: { name: "Combat Armor", stat: "defense", amount: 2 },
  vitality: { name: "Vitality", stat: "maxHp", amount: 10 },
  energy_core: { name: "Energy Core", stat: "maxEnergy", amount: 5 }
};

export function purchaseSkill(character, skillId) {
  const skill = SKILL_UPGRADES[skillId];
  if (!skill) return { ok: false, reason: "Unknown skill." };
  if (character.skillPoints < 1) return { ok: false, reason: "Not enough skill points." };

  const updated = {
    ...character,
    skillPoints: character.skillPoints - 1,
    [skill.stat]: character[skill.stat] + skill.amount
  };

  if (skill.stat === "maxHp") updated.hp += skill.amount;
  if (skill.stat === "maxEnergy") updated.energy += skill.amount;
  return { ok: true, character: updated };
}
