# MARVEL AWAKENING RPG 2.0

A Minecraft Bedrock RPG Add-On built around a player-created hero, equipment-based hero powers, progression, missions, and an Avengers operations hub.

## Project direction
- **Target:** Minecraft Bedrock 1.26.52, Android-first
- **Architecture:** Behavior Pack + Resource Pack + JavaScript Script API
- **Visual direction:** Stylized 3D with detailed materials, designed to stay practical on mid-range mobile devices
- **Interface:** Stark-inspired dark panels with cyan/blue accents
- **Design rule:** The player remains their own avatar. Hero abilities are accessed through equipment and suits rather than replacing the player with an existing hero.

## Current foundation
- Separate Behavior Pack and Resource Pack manifests with unique UUIDs
- Stable Script API dependency pinned to `@minecraft/server` 2.10.0 (the stable version documented for Bedrock 1.26.50)
- Persistent character data using player dynamic properties
- Level / XP progression, rank advancement, and a basic Stark-style HUD action bar
- Inventory data model with 24 slots and an item catalog
- Equipment slots and derived stat bonuses
- Equipment-based hero power loadouts and unlock checks
- Quest definitions, progress tracking, and reward payloads
- Combat damage / energy-cost calculations
- Skill point upgrades for attack, defense, health, and energy
- Five initial geometry files and attachable bindings for Arc Reactor, Iron Man Helmet, Iron Man Armor, Repulsor Gauntlet, and Captain America Shield
- Five custom item definitions and a shared item render controller
- Stark interface design tokens and screen specifications
- Modular folder layout for future inventory, equipment, hero powers, combat, quests, and UI assets

## Install / test
1. Import both pack folders into the Minecraft development packs location, or package them as an Add-On.
2. Activate **Marvel Awakening RPG 2.0 - Behavior** and **Marvel Awakening RPG 2.0 - Resources** in a test world.
3. Join the world and confirm the welcome message and HUD appear.
4. Test progression with the in-game script console only after a dedicated test command is added.

> This repository is the source project. It is not yet a tested `.mcaddon` release. The current equipment geometry is a first-pass blockout; PNG textures/icons and live Bedrock UI screens are not included yet. Verify the pack in Minecraft 1.26.52 before publishing or distributing it.

## Roadmap
1. Core foundation and persistent character data
2. Connect inventory, equipment, hero powers, quests, combat, and skill modules to gameplay interactions
3. Create high-detail geometry and PNG texture/icon assets for all five equipment items
4. Implement the live Stark-style Bedrock UI screens and mobile interaction wiring
5. Implement mission loops, rewards, and Avengers base interactions
6. Package and test the Add-On in Minecraft Bedrock 1.26.52

## Compatibility note
The Script API dependency is set to stable `2.10.0`, which Microsoft lists as stable for Bedrock 1.26.50. The target game version supplied for this project is 1.26.52; in-game validation is still required before claiming full compatibility.
