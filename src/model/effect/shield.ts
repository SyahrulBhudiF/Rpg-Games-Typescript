import type { Character } from "../../contract/abstract/character";
import type { StatusEffect } from "../../contract/interface/statusEffect";

export class Shield implements StatusEffect {
    private remainingTurns: number;
    private shieldValue: number;

    constructor(shieldValue: number, duration: number) {
        this.shieldValue = shieldValue;
        this.remainingTurns = duration;
    }

    onTurnStart(character: Character): void {
        if (this.remainingTurns < 0) {
            return;
        }
    }

    onTurnEnd(character: Character): void {
        this.remainingTurns--;
    }

    isExpired(): boolean {
        return this.remainingTurns <= 0 || this.shieldValue <= 0;
    }

    absorbDamage(amount: number): number {
        const absorbed = Math.min(this.shieldValue, amount);
        this.shieldValue -= absorbed;
        return amount - absorbed;
    }
}
