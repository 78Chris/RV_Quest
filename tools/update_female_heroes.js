const fs = require('fs');

let js = fs.readFileSync('RV_Quest/tools/build_full_rules_book_a5.js', 'utf8');

// Update all prompts to explicitly lock:
// - Human Arcane Scholar Mage: female human, raven black hair, scholarly robes
// - Elven Blade Dancer: female elf with pointed ears, long flowing blonde hair, dual scimitars
const updates = [
  {
    num: 2,
    prompt: "atmospheric scene of an armored barbarian warrior and an attractive female human arcane mage with long black hair studying an ancient glowing illuminated parchment map in dim torchlight",
    desc: "Farbige Szene: Berserker und schwarzhaarige Magierin studieren im Fackelschein eine uralte leuchtende Pergamentkarte."
  },
  {
    num: 3,
    prompt: "four diverse fantasy heroes entering a dark mossy dungeon hall with drawn weapons: male barbarian, blonde female elven blade dancer, sneaky male goblin rogue, female human mage with raven black hair holding a flaming torch",
    desc: "Farbige Szene: Die vier Helden (u. a. blonde Elfen-Kriegstänzerin & schwarzhaarige Magierin) betreten eine Halle."
  },
  {
    num: 5,
    prompt: "graceful female elven blade dancer with long blonde hair and pointed ears leaping dynamically to parry an incoming spear thrust with curved twin scimitars in an ancient crypt",
    desc: "Farbige Szene: Blonde elfische Kriegstänzerin weicht geschmeidig mit Krummsäbeln einem Speerstoss aus."
  },
  {
    num: 15,
    prompt: "female human imperial mage with long raven black hair in scholar robes touching glowing blue arcane warding runes on an ancient stone portal with her fingertips to dispel them",
    desc: "Farbige Szene: Weibliche, schwarzhaarige Magiegelehrte bannt mit leuchtenden Fingerspitzen ein arkanes Siegel."
  },
  {
    num: 19,
    prompt: "peaceful dark fantasy scene of four heroes resting around a campfire in dungeon alcove: male barbarian, blonde female elf dancer binding wounds, hooded goblin rogue, female human mage with black hair reading scroll",
    desc: "Farbige Szene: Vier Helden (blonde Elfe, schwarzhaarige Magierin, Berserker, Goblin) rasten am Lagerfeuer."
  },
  {
    num: 22,
    prompt: "triumphant fantasy party standing victorious at sunrise: barbarian warrior, blonde female elven blade dancer holding twin scimitars, female human mage with black hair raising glowing staff, hooded goblin rogue",
    desc: "Farbige Szene: Siegreiche Helden (u. a. blonde Elfen-Tänzerin & schwarzhaarige Magierin) im Morgenlicht."
  },
  {
    num: 23,
    prompt: "heroic party of four adventurers raising a celebratory toast around a tavern table: barbarian, blonde female elven blade dancer, female human mage with black hair, grinning goblin rogue",
    desc: "Farbige Szene: Die vier Helden stoßen in der Schänke an (blonde Elfe, schwarzhaarige Magierin, Berserker, Goblin)."
  }
];

updates.forEach(u => {
  const regex = new RegExp(`(num:\\s*${u.num},[\\s\\S]*?prompt:\\s*')(.*?)(',[\\s\\S]*?imageDesc:\\s*')(.*?)(')`, 'm');
  js = js.replace(regex, `$1${u.prompt}$3${u.desc}$5`);
});

fs.writeFileSync('RV_Quest/tools/build_full_rules_book_a5.js', js, 'utf8');
console.log('Updated female hero specifications in build_full_rules_book_a5.js');
