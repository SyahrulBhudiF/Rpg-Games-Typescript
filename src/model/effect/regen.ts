import type { Character } from "../../contract/abstract/character";
import type { StatusEffect } from "../../contract/interface/statusEffect";

export class Regen implements StatusEffect {
    private turnsRemaining: number;
    private amount: number;

    constructor(amount: number, duration: number) {
        this.amount = amount;
        this.turnsRemaining = duration;
    }

    onTurnStart(character: Character): void {
        if (this.turnsRemaining < 0) {
            return;
        }
        
        character.setHealth(character.getHealth() + this.amount);
    }

    onTurnEnd(character: Character): void {
        this.turnsRemaining--;
    }

    isExpired(): boolean {
        return this.turnsRemaining <= 0;
    }
}
