import type { Character } from "../../contract/abstract/character";
import type { Skill } from "../../contract/interface/skill";

export class PiercingStrike implements Skill {
    name: string;
    private multiplier: number;

    constructor(multiplier: number = 1.5) {
        this.name = "Piercing Strike";
        this.multiplier = multiplier;
    }

    apply(self: Character, target: Character): void {
        if (!self.isAlive() || !target.isAlive()) return;

        const baseDamage = Math.floor(self.getAtkPower() * this.multiplier);

        const originalDamageHandler = (target as any).onIncomingDamage.bind(target);
        (target as any).onIncomingDamage = (damage: number) => {
            const reduced = originalDamageHandler(damage);
            return reduced + (damage - reduced) * 0.25;
        };

        target.takeDamage(baseDamage);

        (target as any).onIncomingDamage = originalDamageHandler;

        console.log(`${self.getName()} uses ${this.name}, dealing ${baseDamage} damage ignoring 25% reduction.`);
    }
}
