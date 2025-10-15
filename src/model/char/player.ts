import { Character } from "../../contract/abstract/character";
import type { AttackStrategy } from "../../contract/interface/attackStrategy";
import type { Skill } from "../../contract/interface/skill";

export class Player extends Character {
    private level: number;
    private strategy: AttackStrategy;

    private skills: Skill[] = [];

    constructor(name: string, maxHealth: number, atkPower: number, level: number, strategy: AttackStrategy) {
        super(name, maxHealth, atkPower);

        if (level < 1) {
            throw new Error("Level must be at least 1");
        }

        this.level = level;

        if (!strategy) {
            throw new Error("Invalid attack strategy");
        }

        this.strategy = strategy;
    }

    public addSkill(skill: Skill): void {
        this.skills.push(skill);
    }

    public attack(target: Character): void {
       if (!this.isAlive() || !target.isAlive()) return;

        const piercingSkills = this.skills.filter(s => s.name === "Piercing Strike");

        if (piercingSkills.length > 0 && Math.random() < 0.5) {
            const chosen = piercingSkills[Math.floor(Math.random() * piercingSkills.length)];
            chosen.apply(this, target);

        } else {
            const damage = this.strategy.computeDamage(this, target);
            target.takeDamage(damage);
        }
    }

    public getLevel(): number {
        return this.level;
    }

    public useSkill(skillName: string, target: Character): void {
        const skill = this.skills.find(s => s.name === skillName);

        if (skill) {
            skill.apply(this, target);

        } else {
            throw new Error(`Skill ${skillName} not found`);
        }
    }
}
