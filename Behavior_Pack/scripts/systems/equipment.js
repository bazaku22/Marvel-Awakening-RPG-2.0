import { readPlayerData, writePlayerData } from "./storage.js";
import { ITEM_CATALOG, InventorySystem } from "./inventory.js";

const KEY = "marvel:equipment";
const EMPTY = { helmet: null, chest: null, legs: null, boots: null, weapon: null, artifact: null };

const EQUIPMENT_RULES = {
  "marvel:arc_reactor": { slot: "artifact", stats: { maxEnergy: 30, energy: 10 } },
  "marvel:iron_man_helmet": { slot: "helmet", stats: { defense: 3 } },
  "marvel:iron_man_chest": { slot: "chest", stats: { defense: 12, maxHp: 20 } },
  "marvel:repulsor_gauntlet": { slot: "weapon", stats: { attack: 8 } },
  "marvel:captain_america_shield": { slot: "weapon", stats: { defense: 8, attack: 3 } }
};

export class EquipmentSystem {
  constructor(inventory = new InventorySystem()) {
    this.inventory = inventory;
  }

  load(player) {
    return readPlayerData(player, KEY, EMPTY);
  }

  save(player, equipment) {
    return writePlayerData(player, KEY, equipment);
  }

  equip(player, typeId) {
    const rule = EQUIPMENT_RULES[typeId];
    if (!rule || !ITEM_CATALOG[typeId]) return { ok: false, reason: "Unknown equipment." };
    const removed = this.inventory.removeItem(player, typeId, 1);
    if (removed.removed !== 1) return { ok: false, reason: "Item is not in inventory." };

    const equipment = this.load(player);
    const previous = equipment[rule.slot];
    equipment[rule.slot] = typeId;
    this.save(player, equipment);
    if (previous) this.inventory.addItem(player, previous, 1);
    return { ok: true, slot: rule.slot, replaced: previous };
  }

  getBonuses(player) {
    const equipment = this.load(player);
    const bonuses = { attack: 0, defense: 0, maxHp: 0, maxEnergy: 0, energy: 0 };
    for (const typeId of Object.values(equipment)) {
      const stats = EQUIPMENT_RULES[typeId]?.stats;
      if (!stats) continue;
      for (const [key, value] of Object.entries(stats)) bonuses[key] += value;
    }
    return bonuses;
  }
}
