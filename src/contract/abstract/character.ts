import type { StatusEffect } from "../interface/statusEffect";

export abstract class Character {
    private name: string;
    private maxHealth: number;
    private health: number;
    private atkPower: number;

    private effects: StatusEffect[] = [];

    constructor(name: string, maxHealth: number, atkPower: number) {
        if (maxHealth >= 0 && atkPower >= 0) {
            this.name = name;
            this.maxHealth = maxHealth;
            this.health = maxHealth;
            this.atkPower = atkPower;

        } else {
            throw new Error("Invalid parameters");
        }
    }

    public getName(): string {
        return this.name;
    }

    public getHealth(): number {
        return this.health;
    }

    public getMaxHealth(): number {
        return this.maxHealth;
    }

    public getAtkPower(): number {
        return this.atkPower;
    }

    public isAlive(): boolean {
        return this.health > 0;
    }

    public setHealth(health: number): void {
        if (health < 0) {
            this.health = 0;

        } else if (health > this.maxHealth) {
            this.health = this.maxHealth;

        } else {
            this.health = health;
        }
    }

    protected onIncomingDamage(damage: number): number {
        let remainingDamage = damage;

        for (const effect of this.effects) {
            if ("absorbDamage" in effect && typeof (effect as any).absorbDamage === "function") {
            remainingDamage = (effect as any).absorbDamage(remainingDamage);
            }
        }

        return remainingDamage;
    }


    public takeDamage(damage: number): void {
        if (damage < 0) {
            throw new Error("Damage cannot be negative");
        }

        const actualDamage = this.onIncomingDamage(damage);
        this.setHealth(this.health - actualDamage);
    }

    public addEffect(effect: StatusEffect): void {
        this.effects.push(effect);
    }

    public performTurn(target: Character): void {
        if (!this.isAlive()) {
            throw new Error(`${this.name} is dead and cannot perform a turn.`);
        }

        if (!target.isAlive()) {
            throw new Error(`${target.getName()} is already dead.`);
        }

        // Apply effects at the start of the turn
        this.effects.forEach(effect => effect.onTurnStart(this));
        this.effects = this.effects.filter(effect => !effect.isExpired());

        // Attack the target
        this.attack(target);

        // Apply effects at the end of the turn
        this.effects.forEach(effect => effect.onTurnEnd(this));
        this.effects = this.effects.filter(effect => !effect.isExpired());
    }

    public abstract attack(target: Character): void;
}
