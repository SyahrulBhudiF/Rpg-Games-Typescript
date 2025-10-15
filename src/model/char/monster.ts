import type { Character } from "../../contract/abstract/character";
import { Enemy } from "../../contract/abstract/enemy";
import type { AttackStrategy } from "../../contract/interface/attackStrategy";

export class Monster extends Enemy {
    constructor(name: string, maxHealth: number, atkPower: number, threat: number, strategy: AttackStrategy) {
        super(name, maxHealth, atkPower, threat, strategy);
    }

    public attack(target: Character): void {
        if (!this.isAlive()) {
            throw new Error("Monster is dead and cannot attack");
        }

        if (!target.isAlive()) {
            throw new Error("Target is already dead");
        }

        const damage = this.strategy.computeDamage(this, target);
        target.takeDamage(damage);
    }
}
