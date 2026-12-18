import { readPlayerData, writePlayerData } from "./storage.js";

const KEY = "marvel:quests";

export const QUESTS = {
  first_briefing: {
    title: "First Briefing",
    description: "Report to the Avengers operations desk.",
    target: 1,
    reward: { exp: 50, coins: 25 }
  },
  training_drill: {
    title: "Training Drill",
    description: "Complete a basic combat training objective.",
    target: 5,
    reward: { exp: 100, coins: 50 }
  }
};

const DEFAULT = { active: {}, completed: [] };

export class QuestSystem {
  load(player) {
    return readPlayerData(player, KEY, DEFAULT);
  }

  save(player, data) {
    return writePlayerData(player, KEY, data);
  }

  start(player, questId) {
    if (!QUESTS[questId]) return false;
    const data = this.load(player);
    if (data.completed.includes(questId)) return false;
    if (!data.active[questId]) data.active[questId] = 0;
    this.save(player, data);
    return true;
  }

  addProgress(player, questId, amount = 1) {
    const quest = QUESTS[questId];
    const data = this.load(player);
    if (!quest || data.active[questId] === undefined) return { completed: false };
    data.active[questId] = Math.min(quest.target, data.active[questId] + Math.max(0, Math.floor(amount)));
    const completed = data.active[questId] >= quest.target;
    if (completed) {
      delete data.active[questId];
      if (!data.completed.includes(questId)) data.completed.push(questId);
    }
    this.save(player, data);
    return { completed, reward: completed ? quest.reward : null, progress: data.active[questId] ?? quest.target };
  }
}
