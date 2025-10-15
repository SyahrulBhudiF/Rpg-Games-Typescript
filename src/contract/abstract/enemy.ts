import {Character} from "./character.ts";
import type {AttackStrategy} from "../interface/attackStrategy.ts";

export abstract class Enemy extends Character {
    private threatLevel: number = 1;
    protected strategy: AttackStrategy;

    constructor(name: string, maxHealth: number, atkPower: number, threat: number,strategy: AttackStrategy) {
        super(name, maxHealth, atkPower);

        if (threat < 0) {
            throw new Error("Threat level cannot be negative");
        }

        this.threatLevel = threat;

        if (!strategy) {
            throw new Error("Invalid attack strategy");
        }

        this.strategy = strategy;
    }

    public getThreatLevel(): number {
        return this.threatLevel;
    }

    public setStrategy(strategy: AttackStrategy): void {
        if (!strategy) {
            throw new Error("Invalid attack strategy");
        }

        this.strategy = strategy;
    }
}
