import { system, world } from "@minecraft/server";
import { CharacterSystem } from "./systems/character.js";
import { renderHud } from "./ui/hud.js";

const characters = new CharacterSystem();

world.afterEvents.playerSpawn.subscribe(({ player, initialSpawn }) => {
  const character = characters.load(player);

  if (initialSpawn) {
    player.sendMessage("§b[STARK INTERFACE]§r Welcome, Trainee.");
    player.sendMessage("§7Marvel Awakening RPG 2.0 is online.");
  }

  renderHud(player, character);
});

system.runInterval(() => {
  for (const player of world.getAllPlayers()) {
    const character = characters.load(player);
    renderHud(player, character);
  }
}, 20);

world.afterEvents.playerLeave.subscribe(({ playerId }) => {
  // Dynamic properties are saved by the world automatically.
  // Keep this event reserved for future session cleanup.
});
