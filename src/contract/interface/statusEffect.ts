import type { Character } from "../abstract/character";

export interface StatusEffect {
    onTurnStart(character: Character): void;
    onTurnEnd(character: Character): void;
    isExpired(): boolean;
}
