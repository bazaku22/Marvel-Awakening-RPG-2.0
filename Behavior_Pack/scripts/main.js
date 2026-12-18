import { system, world } from "@minecraft/server";
import { CharacterSystem } from "./systems/character.js";
import { InventorySystem } from "./systems/inventory.js";
import { EquipmentSystem } from "./systems/equipment.js";
import { HeroPowerSystem } from "./systems/hero-powers.js";
import { QuestSystem } from "./systems/quests.js";
import { renderHud } from "./ui/hud.js";

const characters = new CharacterSystem();
const inventory = new InventorySystem();
const equipment = new EquipmentSystem(inventory);
const heroPowers = new HeroPowerSystem(equipment);
const quests = new QuestSystem();

function initializePlayer(player) {
  const character = characters.load(player);
  inventory.load(player);
  equipment.load(player);
  heroPowers.load(player);
  quests.load(player);
  return character;
}

world.afterEvents.playerSpawn.subscribe(({ player, initialSpawn }) => {
  const character = initializePlayer(player);

  if (initialSpawn) {
    player.sendMessage("§b[STARK INTERFACE]§r Welcome, Trainee.");
    player.sendMessage("§7Your profile and RPG systems are ready to initialize.");
  }

  renderHud(player, character);
});

system.runInterval(() => {
  for (const player of world.getAllPlayers()) {
    const character = characters.load(player);
    renderHud(player, character);
  }
}, 20);
