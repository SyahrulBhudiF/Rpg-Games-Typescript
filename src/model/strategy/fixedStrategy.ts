import type { Character } from "../../contract/abstract/character";
import type { AttackStrategy } from "../../contract/interface/attackStrategy";

export class FixedStrategy implements AttackStrategy {
    computeDamage(self: Character, target: Character): number {
        const variance = Math.random() * 0.2 + 0.9;
        return Math.floor(self.getAtkPower() * variance);
    }
}
