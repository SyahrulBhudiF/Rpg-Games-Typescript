import type { Character } from "../abstract/character";

export interface Skill {
    name: string;
    apply(self: Character, target: Character): void;
}
