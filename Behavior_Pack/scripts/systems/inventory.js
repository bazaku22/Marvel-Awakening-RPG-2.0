import { readPlayerData, writePlayerData } from "./storage.js";

const KEY = "marvel:inventory";
export const INVENTORY_CAPACITY = 24;

export const ITEM_CATALOG = {
  "marvel:arc_reactor": { name: "Arc Reactor", maxStack: 1, category: "artifact" },
  "marvel:iron_man_helmet": { name: "Iron Man Helmet", maxStack: 1, category: "armor" },
  "marvel:iron_man_chest": { name: "Iron Man Armor", maxStack: 1, category: "armor" },
  "marvel:repulsor_gauntlet": { name: "Repulsor Gauntlet", maxStack: 1, category: "weapon" },
  "marvel:captain_america_shield": { name: "Captain America Shield", maxStack: 1, category: "weapon" }
};

const EMPTY = { slots: Array(INVENTORY_CAPACITY).fill(null) };

export class InventorySystem {
  load(player) {
    const data = readPlayerData(player, KEY, EMPTY);
    data.slots = Array.isArray(data.slots) ? data.slots.slice(0, INVENTORY_CAPACITY) : [];
    while (data.slots.length < INVENTORY_CAPACITY) data.slots.push(null);
    return this.save(player, data);
  }

  save(player, data) {
    return writePlayerData(player, KEY, data);
  }

  addItem(player, typeId, amount = 1) {
    const definition = ITEM_CATALOG[typeId];
    if (!definition) return { added: 0, remaining: amount };
    const inventory = this.load(player);
    let remaining = Math.max(0, Math.floor(amount));

    for (const slot of inventory.slots) {
      if (remaining <= 0) break;
      if (slot?.typeId === typeId && slot.amount < definition.maxStack) {
        const moved = Math.min(remaining, definition.maxStack - slot.amount);
        slot.amount += moved;
        remaining -= moved;
      }
    }

    for (let i = 0; i < inventory.slots.length && remaining > 0; i++) {
      if (inventory.slots[i] !== null) continue;
      const moved = Math.min(remaining, definition.maxStack);
      inventory.slots[i] = { typeId, amount: moved };
      remaining -= moved;
    }

    this.save(player, inventory);
    return { added: amount - remaining, remaining };
  }

  removeItem(player, typeId, amount = 1) {
    const inventory = this.load(player);
    let remaining = Math.max(0, Math.floor(amount));
    for (let i = 0; i < inventory.slots.length && remaining > 0; i++) {
      const slot = inventory.slots[i];
      if (slot?.typeId !== typeId) continue;
      const moved = Math.min(remaining, slot.amount);
      slot.amount -= moved;
      remaining -= moved;
      if (slot.amount <= 0) inventory.slots[i] = null;
    }
    this.save(player, inventory);
    return { removed: amount - remaining, remaining };
  }
}
