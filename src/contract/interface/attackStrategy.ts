import { Character } from "../abstract/character";

export interface AttackStrategy {
    computeDamage(self: Character, target: Character): number;
}
