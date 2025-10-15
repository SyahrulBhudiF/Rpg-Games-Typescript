import type { Character } from "../../contract/abstract/character";
import type { AttackStrategy } from "../../contract/interface/attackStrategy";
import type { Player } from "../char/player";

export class LeveledScaledStrategy implements AttackStrategy {
    computeDamage(self: Character, target: Character): number {
        const baseAtk = self.getAtkPower();
        const level = (self as Player).getLevel()

        const levelMultiplier = 1 + (level * 0.05);
        let damage = baseAtk * levelMultiplier;

        const variance = 0.1; // 10%
        const randomFactor = 1 + (Math.random() * 2 - 1) * variance;
        damage *= randomFactor;

        return Math.max(1, Math.floor(damage));
    }
}
