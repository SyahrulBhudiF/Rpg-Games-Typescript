import type { Character } from "./contract/abstract/character";

export class Battle {
  private teamA: Character[];
  private teamB: Character[];
  private turn = 1;

  constructor(teamA: Character[], teamB: Character[]) {
    this.teamA = teamA;
    this.teamB = teamB;
  }

  public run(): void {
    console.log("=== SETUP ===");
    this.printTeam("Team A", this.teamA);
    this.printTeam("Team B", this.teamB);
    console.log("\n=== BATTLE START ===");

    while (!this.isTeamDefeated(this.teamA) && !this.isTeamDefeated(this.teamB)) {
      console.log(`\n=== TURN ${this.turn} ===`);

      // TEAM A TURN
      this.teamA
        .filter(p => p.isAlive())
        .forEach(p => {
          const target = this.autoTargetEnemy(this.teamB);
          if (target) {
            console.log(`[Team A] ${p.getName()} attacks ${target.getName()}`);
            p.performTurn(target);
            console.log(
              `${target.getName()} HP: ${target.getHealth()}/${target.getMaxHealth()}`
            );
          }
        });

      if (this.isTeamDefeated(this.teamB)) break;

      // TEAM B TURN
      this.teamB
        .filter(e => e.isAlive())
        .forEach(e => {
          const target = this.autoTargetPlayer(this.teamA);
          if (target) {
            console.log(`[Team B] ${e.getName()} attacks ${target.getName()}`);
            e.performTurn(target);
            console.log(
              `${target.getName()} HP: ${target.getHealth()}/${target.getMaxHealth()}`
            );
          }
        });

      this.turn++;
    }

    console.log("\n=== RESULT ===");
    if (this.isTeamDefeated(this.teamB)) console.log("Team A menang!");
    else console.log("Team B menang!");
    this.printFinalStats();
  }

  private autoTargetEnemy(enemies: Character[]): Character | null {
    const alive = enemies.filter(e => e.isAlive());
    if (alive.length === 0) return null;

    return alive.sort(
      (a: any, b: any) =>
        (b.getThreatLevel?.() ?? 0) - (a.getThreatLevel?.() ?? 0) ||
        a.getHealth() - b.getHealth()
    )[0];
  }

  private autoTargetPlayer(players: Character[]): Character | null {
    const alive = players.filter(p => p.isAlive());
    if (alive.length === 0) return null;
    return alive.sort((a, b) => b.getHealth() - a.getHealth())[0];
  }

  private isTeamDefeated(team: Character[]): boolean {
    return team.every(c => !c.isAlive());
  }

  private printTeam(name: string, team: Character[]): void {
    console.log(`${name}:`);

    for (const c of team) {
      const level = (c as any).getLevel?.() ?? 1;
      const skills = (c as any).getSkills?.() ?? [];
      const effects = (c as any).getEffects?.() ?? [];

      console.log(
        `- ${c.getName()} (HP=${c.getHealth()}/${c.getMaxHealth()}, AP=${c.getAtkPower()}, Lv=${level})`
      );
      if (skills.length > 0)
        console.log(`  Skills: [${skills.map((s: any) => s.name).join(", ")}]`);
      if (effects.length > 0)
        console.log(
          `  Effects: [${effects.map((e: any) => `${e.name}(dur=${e.duration})`).join(", ")}]`
        );
    }
  }

  private printFinalStats(): void {
    console.log("\nSisa HP:");
    [...this.teamA, ...this.teamB].forEach(c =>
      console.log(`- ${c.getName()}: ${Math.max(0, c.getHealth())}/${c.getMaxHealth()}`)
    );
  }
}
