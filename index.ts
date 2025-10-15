import { Battle } from "./src/battle";
import { BossMonster } from "./src/model/char/bossMonster";
import { Monster } from "./src/model/char/monster";
import { Player } from "./src/model/char/player";
import { Regen } from "./src/model/effect/regen";
import { Shield } from "./src/model/effect/shield";
import { HealSkill } from "./src/model/skill/healSkill";
import { PiercingStrike } from "./src/model/skill/piercingStrike";
import { FixedStrategy } from "./src/model/strategy/fixedStrategy";
import { LeveledScaledStrategy } from "./src/model/strategy/leveledScaledStrategy";

const hero = new Player("HeroVipkas", 120, 25, 5, new LeveledScaledStrategy());
hero.addSkill(new HealSkill("HealSkill"));
hero.addSkill(new PiercingStrike(1.2));
hero.addEffect(new Shield(10, 3));
hero.addEffect(new Regen(8, 4));

const boss = new BossMonster("Drake", 150, 28, 5, new FixedStrategy());
const goblin = new Monster("Goblin", 80, 12, 2, new FixedStrategy());

const battle = new Battle([hero], [boss, goblin]);
battle.run();
