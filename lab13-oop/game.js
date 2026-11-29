class Character {
    #health;

    constructor(name, health, attackPower) {
        this.name = name;
        this.#health = health;
        this.attackPower = attackPower;
    }

    getHealth() {
        return this.#health;
    }

    takeDamage(damage) {
        this.#health = this.#health - damage;
        if (this.#health < 0) {
            this.#health = 0;
        }
    }

    isAlive() {
        return this.#health > 0;
    }

    attack(target) {
        target.takeDamage(this.attackPower);
        console.log(this.name + " атакує!");
        console.log(target.name + " отримує " + this.attackPower + " урону, здоров'я: " + target.getHealth() + " HP");
        console.log("");
    }

    showStatus() {
        console.log(this.role + ": " + this.name);
        console.log("Здоров'я: " + this.#health + " HP");
    }
}

class Player extends Character {
    constructor(name) {
        super(name, 100, 20);
        this.role = "Гравець";
        this.inventory = ["меч", "щит", "зілля здоров'я"];
    }

    showStatus() {
        super.showStatus();
        console.log("Інвентар: " + this.inventory.join(", "));
    }
}

class Monster extends Character {
    constructor(name) {
        super(name, 80, 15);
        this.role = "Монстр";
    }
}

const player = new Player("Герой");
const monster = new Monster("Гоблін");

console.log("Гра «Битва з монстром»");
console.log("");
player.showStatus();
console.log("");
monster.showStatus();
console.log("");

let round = 1;

while (player.isAlive() && monster.isAlive()) {
    console.log("=== Раунд " + round + " ===");
    player.attack(monster);
    if (monster.isAlive()) {
        monster.attack(player);
    }
    round++;
}

if (player.isAlive()) {
    console.log("🏆 Перемога!");
    console.log(player.name + " переміг монстра!");
} else {
    console.log("💀 Поразка!");
    console.log(monster.name + " переміг гравця.");
}
