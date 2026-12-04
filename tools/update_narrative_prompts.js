const fs = require('fs');

let js = fs.readFileSync('RV_Quest/tools/build_full_rules_book_a5.js', 'utf8');

// Update prompt and imageDesc mappings
const updates = [
  {
    num: 2,
    prompt: "atmospheric scene of an armored barbarian warrior and elven mage studying an ancient glowing illuminated parchment map in dim torchlight",
    desc: "Farbige Szene: Krieger und Magierin studieren im Fackelschein eine uralte leuchtende Pergamentkarte."
  },
  {
    num: 3,
    prompt: "four diverse fantasy heroes cautiously entering a dark mossy dungeon hall with drawn weapons and raised flaming torches",
    desc: "Farbige Szene: Die vier Helden betreten vorsichtig mit gezückten Waffen eine moosbewachsene Halle."
  },
  {
    num: 4,
    prompt: "muscular barbarian berserker using a heavy crowbar and raw strength to force open a jammed iron portcullis",
    desc: "Farbige Szene: Muskelbepackter Berserker stemmt mit purer Kraft ein verrostetes Fallgitter auf."
  },
  {
    num: 5,
    prompt: "graceful elven blade dancer leaping and parrying an incoming spear thrust in an ancient crypt",
    desc: "Farbige Szene: Elfische Kriegstänzerin weicht geschmeidig einem feindlichen Speerstoss aus."
  },
  {
    num: 6,
    prompt: "cunning hooded goblin rogue kneeling on stone floor carefully disabling a tripwire trap with lockpicks",
    desc: "Farbige Szene: Goblin-Schurke kniet am Boden und entschärft hochkonzentriert einen Stolperdraht."
  },
  {
    num: 7,
    prompt: "armored knight sharpening a heavy broadsword beside an open weapon chest in warm firelight",
    desc: "Farbige Szene: Krieger schärft am knisternden Feuer sein Breitschwert vor der Waffentruhe."
  },
  {
    num: 8,
    prompt: "dynamic combat shot of an armored warrior charging forward through dungeon archway with raised waraxe",
    desc: "Farbige Szene: Sturmangriff eines Helden mit erhobener Streitaxt durch einen Torbogen."
  },
  {
    num: 9,
    prompt: "fierce melee clash of a warrior swinging sword to shatter the shield of an undead skeleton warrior with flying sparks",
    desc: "Farbige Szene: Schwerthieb zersplittert das Holzschild eines Skeletts mit funkensprühender Wucht."
  },
  {
    num: 10,
    prompt: "hooded skeleton archer emerging from dark stone niche notching a bone arrow",
    desc: "Farbige Szene: Tödlicher Skelett-Scharfschütze spannt in einer dunklen Wandnische die Sehne."
  },
  {
    num: 11,
    prompt: "terrifying towering Lich King hovering above ancient stone dais surrounded by swirling green spirit flames confronting adventurers",
    desc: "Farbige Szene: Der aufragende Lich-König schleudert smaragdgrüne Geisterflammen gegen die Gruppe."
  },
  {
    num: 12,
    prompt: "heroes taking defensive combat formation behind ancient carved pillars in a grand subterranean hall",
    desc: "Farbige Szene: Die Abenteurer gehen hinter massiven Steinsäulen in Gefechtsposition."
  },
  {
    num: 13,
    prompt: "adventurer peeking cautiously around a stone pillar into a grand dark dungeon hall illuminated by brazier flames",
    desc: "Farbige Szene: Held späht vorsichtig um eine Wandecke in einen riesigen, von Feuerschalen erhellten Saal."
  },
  {
    num: 14,
    prompt: "hooded rogue carefully pushing open a heavy creaking studded oak door revealing darkness beyond",
    desc: "Farbige Szene: Schurke stemmt lautlos eine schwere, knarrende Eichentür auf."
  },
  {
    num: 15,
    prompt: "imperial mage touching glowing blue arcane warding runes on an ancient stone portal to dispel them",
    desc: "Farbige Szene: Magiegelehrte bannt mit leuchtenden Fingerspitzen ein uraltes Schutzsiegel."
  },
  {
    num: 16,
    prompt: "tense warrior listening with ear pressed against a heavy iron-banded dungeon door with drawn dagger",
    desc: "Farbige Szene: Held lauscht mit gezücktem Dolch mit dem Ohr an den Eisenbändern eines Tores."
  },
  {
    num: 17,
    prompt: "armored warrior rolling on damp dungeon flagstones to extinguish licking magical fire on his cloak",
    desc: "Farbige Szene: Krieger wälzt sich auf feuchten Steinplatten, um magisches Feuer zu ersticken."
  },
  {
    num: 18,
    prompt: "monstrous giant spider descending from cavern ceiling on sticky webs towards an adventurer",
    desc: "Farbige Szene: Riesenspinne seilt sich an klebrigen Fäden aus der Decke auf den Helden herab."
  },
  {
    num: 19,
    prompt: "weary fantasy heroes resting around a small crackling campfire in a secure dungeon alcove binding wounds and checking gear",
    desc: "Farbige Szene: Erschöpfte Helden rasten an einem kleinen Lagerfeuer und verarzten Wunden."
  },
  {
    num: 20,
    prompt: "adventurer lifting the heavy iron lid of an ancient dungeon treasure chest glowing with gold coins and gems",
    desc: "Farbige Szene: Abenteurer hebt den schweren Deckel einer Truhe voller Gold und funkelnder Relikte."
  },
  {
    num: 21,
    prompt: "heroes encountering a mysterious cloaked merchant trading potions from a wooden stall in dark underground ruins",
    desc: "Farbige Szene: Die Gruppe trifft in alten Katakomben auf einen verhüllten Schattenhändler."
  },
  {
    num: 22,
    prompt: "triumphant fantasy adventurers standing victorious over fallen skeletal foes raising glowing weapons at sunrise",
    desc: "Farbige Szene: Siegreiche Helden recken nach dem Bezwingen der Feinde ihre Waffen empor."
  },
  {
    num: 23,
    prompt: "heroic party of four adventurers raising a celebratory toast around a tavern table after escaping the dungeon",
    desc: "Farbige Szene: Die vier Helden stoßen nach erfolgreichem Dungeonausbruch feierlich an."
  }
];

updates.forEach(u => {
  // Regex to replace prompt and imageDesc for specific page number
  const regex = new RegExp(`(num:\\s*${u.num},[\\s\\S]*?prompt:\\s*')(.*?)(',[\\s\\S]*?imageDesc:\\s*')(.*?)(')`, 'm');
  js = js.replace(regex, `$1${u.prompt}$3${u.desc}$5`);
});

fs.writeFileSync('RV_Quest/tools/build_full_rules_book_a5.js', js, 'utf8');
console.log('Successfully updated build_full_rules_book_a5.js with narrative action scenes');
