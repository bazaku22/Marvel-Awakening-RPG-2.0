const PROPERTY_KEY = "marvel:character";

const DEFAULT_CHARACTER = {
  schemaVersion: 1,
  level: 1,
  exp: 0,
  rank: "Trainee",
  hp: 100,
  maxHp: 100,
  energy: 50,
  maxEnergy: 50,
  attack: 10,
  defense: 5,
  coins: 0,
  skillPoints: 0
};

function clampNumber(value, fallback, min = 0, max = 999999) {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;
  return Math.max(min, Math.min(max, Math.floor(number)));
}

function normalizeCharacter(raw) {
  const data = { ...DEFAULT_CHARACTER, ...(raw ?? {}) };
  data.schemaVersion = 1;
  data.level = clampNumber(data.level, 1, 1, 999);
  data.exp = clampNumber(data.exp, 0);
  data.maxHp = clampNumber(data.maxHp, 100, 1);
  data.maxEnergy = clampNumber(data.maxEnergy, 50, 1);
  data.hp = clampNumber(data.hp, data.maxHp, 0, data.maxHp);
  data.energy = clampNumber(data.energy, data.maxEnergy, 0, data.maxEnergy);
  data.attack = clampNumber(data.attack, 10);
  data.defense = clampNumber(data.defense, 5);
  data.coins = clampNumber(data.coins, 0);
  data.skillPoints = clampNumber(data.skillPoints, 0);
  if (typeof data.rank !== "string") data.rank = "Trainee";
  return data;
}

export class CharacterSystem {
  load(player) {
    try {
      const saved = player.getDynamicProperty(PROPERTY_KEY);
      if (typeof saved === "string" && saved.length > 0) {
        const character = normalizeCharacter(JSON.parse(saved));
        this.save(player, character);
        return character;
      }
    } catch (error) {
      player.sendMessage("§c[STARK INTERFACE] Character data could not be read. A fresh profile was created.");
    }

    const character = { ...DEFAULT_CHARACTER };
    this.save(player, character);
    return character;
  }

  save(player, character) {
    const safeCharacter = normalizeCharacter(character);
    player.setDynamicProperty(PROPERTY_KEY, JSON.stringify(safeCharacter));
    return safeCharacter;
  }

  addExperience(player, amount) {
    const character = this.load(player);
    character.exp += clampNumber(amount, 0);

    let required = character.level * 100;
    let levelsGained = 0;

    while (character.exp >= required && character.level < 999) {
      character.exp -= required;
      character.level += 1;
      character.skillPoints += 1;
      character.maxHp += 10;
      character.maxEnergy += 5;
      character.hp = character.maxHp;
      character.energy = character.maxEnergy;
      levelsGained += 1;
      required = character.level * 100;
    }

    if (character.level >= 10) character.rank = "Agent";
    if (character.level >= 25) character.rank = "Avenger";
    if (character.level >= 50) character.rank = "Earth's Mightiest";

    this.save(player, character);
    return { character, levelsGained };
  }
}
