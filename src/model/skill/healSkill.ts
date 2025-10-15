import type { Character } from "../../contract/abstract/character";
import type { Skill } from "../../contract/interface/skill";

export class HealSkill implements Skill{
    name: string;

    constructor(name: string){
        this.name = name;
    }

    apply(self: Character, target: Character): void {
        if (!self.isAlive()) {
            throw new Error("Character is dead and cannot heal");
        }

        if (!target.isAlive()) {
            throw new Error("Target is dead and cannot be healed");
        }

        const healAmount = Math.floor(self.getMaxHealth() * 0.3); // Heal 30% of max health
        target.setHealth(target.getHealth() + healAmount);
    }
}
