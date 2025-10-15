import type { Character } from "../../contract/abstract/character";
import { Enemy } from "../../contract/abstract/enemy";
import type { AttackStrategy } from "../../contract/interface/attackStrategy";

export class BossMonster extends Enemy {
    private turnCounter: number = 0;

    constructor(name: string, maxHealth: number, atkPower: number, threat: number, strategy: AttackStrategy) {
        super(name, maxHealth, atkPower, threat, strategy);
    }

    public attack(target: Character): void {
        if (!this.isAlive()) {
            throw new Error("BossMonster is dead and cannot attack");
        }

        if (!target.isAlive()) {
            throw new Error("Target is already dead");
        }

        this.turnCounter++;

        let damage: number;
        if (this.turnCounter % 3 === 0 || this.getHealth() <= this.getMaxHealth() / 2) {
            damage = this.strategy.computeDamage(this, target) * 2; // Critical hit every 3rd turn

        } else {
            damage = this.strategy.computeDamage(this, target);
        }

        target.takeDamage(damage);
    }
}
