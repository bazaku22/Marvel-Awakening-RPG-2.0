import { readPlayerData, writePlayerData } from "./storage.js";
import { EquipmentSystem } from "./equipment.js";

const KEY = "marvel:hero_power";
const DEFAULT = { activePower: "none", unlocked: ["basic_training"] };

export const HERO_POWERS = {
  basic_training: { name: "Basic Training", energyCost: 0, requiredSuit: null },
  iron_man_repulsor: { name: "Repulsor Blast", energyCost: 10, requiredSuit: "marvel:iron_man_chest" },
  captain_shield_bash: { name: "Shield Bash", energyCost: 8, requiredSuit: "marvel:captain_america_shield" },
  thor_lightning: { name: "Lightning Strike", energyCost: 20, requiredSuit: "marvel:thor_armor" }
};

export class HeroPowerSystem {
  constructor(equipment = new EquipmentSystem()) {
    this.equipment = equipment;
  }

  load(player) {
    return readPlayerData(player, KEY, DEFAULT);
  }

  save(player, data) {
    return writePlayerData(player, KEY, data);
  }

  unlock(player, powerId) {
    if (!HERO_POWERS[powerId]) return false;
    const data = this.load(player);
    if (!data.unlocked.includes(powerId)) data.unlocked.push(powerId);
    this.save(player, data);
    return true;
  }

  activate(player, powerId) {
    const power = HERO_POWERS[powerId];
    if (!power) return { ok: false, reason: "Unknown power." };
    const data = this.load(player);
    if (!data.unlocked.includes(powerId)) return { ok: false, reason: "Power is locked." };

    if (power.requiredSuit) {
      const equipment = this.equipment.load(player);
      const hasRequiredItem = Object.values(equipment).includes(power.requiredSuit);
      if (!hasRequiredItem) return { ok: false, reason: "Required hero equipment is not equipped." };
    }

    data.activePower = powerId;
    this.save(player, data);
    return { ok: true, power };
  }
}
