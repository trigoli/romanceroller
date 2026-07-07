'use strict';



// ── Trait Definitions ────────────────────────────────────────────────────────
const TRAIT_INFO = {
  "Attractive":   "Advantage on seduction checks against humanoid creatures who do not have this trait.",
  "Endurance":    "Automatically maximize spicy Endurance Checks.",
  "Fertile":      "Females have Advantage on Pregnancy Checks.",
  "Imaginative":  "Advantage on spicy Performance checks against creatures who do not have this trait.",
  "Infertile":    "Females have Disadvantage on Pregnancy Checks.",
  "Instinctive":  "When rolling an Intimacy skill check, add your proficiency bonus — or double it if already proficient.",
  "Reserved":     "All other creatures have Disadvantage on seduction checks against this creature.",
  "Seductive":    "Advantage on seduction checks against all creatures that do not have this trait.",
  "Unrelenting":  "Endurance Checks are rolled twice and results added together. The maximum time limit before satisfaction is doubled.",
  "Vigorous":     "Do not take a point of exhaustion the 1st, 3rd, or 5th time you extend your duration during a spicy encounter.",
};

// ── Race Database ────────────────────────────────────────────────────────────
// male/female: array of trait strings, or null if that gender doesn't exist for this race.
const RACE_DATABASE = [
  { name: "Aarakocra",    male: ["Imaginative", "Reserved"],                               female: ["Fertile", "Imaginative"] },
  { name: "Aasimar",      male: ["Reserved", "Unrelenting"],                               female: ["Endurance", "Reserved"] },
  { name: "Bugbear",      male: ["Fertile", "Unrelenting"],                                female: ["Endurance", "Seductive"] },
  { name: "Centaur",      male: ["Endurance", "Infertile"],                                female: ["Infertile", "Unrelenting"] },
  { name: "Changeling",   male: ["Attractive", "Imaginative", "Seductive"],                female: ["Attractive", "Imaginative", "Seductive"] },
  { name: "Dhampir",      male: ["Infertile", "Seductive"],                                female: ["Infertile", "Seductive"] },
  { name: "Dragonborn",   male: ["Endurance", "Reserved"],                                 female: ["Infertile", "Vigorous"] },
  { name: "Dryad",        male: null,                                                       female: ["Seductive", "Vigorous"] },
  { name: "Dwarf",        male: ["Endurance", "Vigorous"],                                 female: ["Imaginative", "Reserved"] },
  { name: "Elf",          male: ["Imaginative", "Seductive"],                              female: ["Attractive", "Seductive"] },
  { name: "Firbolg",      male: ["Endurance", "Reserved"],                                 female: ["Infertile", "Reserved"] },
  { name: "Genasi",       male: ["Seductive", "Infertile"],                                female: ["Attractive", "Infertile"] },
  { name: "Githyanki",    male: ["Imaginative", "Instinctive"],                            female: ["Instinctive", "Vigorous"] },
  { name: "Gnome",        male: ["Fertile", "Imaginative", "Reserved"],                    female: ["Fertile", "Imaginative", "Instinctive"] },
  { name: "Goblin",       male: ["Unrelenting", "Fertile"],                                female: ["Endurance", "Fertile"] },
  { name: "Goliath",      male: ["Endurance", "Imaginative"],                              female: ["Endurance", "Reserved"] },
  { name: "Half-Elf",     male: ["Infertile", "Seductive"],                                female: ["Infertile", "Seductive"] },
  { name: "Half-Orc",     male: ["Endurance", "Vigorous"],                                 female: ["Fertile", "Vigorous"] },
  { name: "Halfling",     male: ["Endurance", "Unrelenting", "Vigorous"],                  female: ["Imaginative", "Unrelenting", "Vigorous"] },
  { name: "Harengon",     male: ["Fertile", "Imaginative", "Vigorous"],                    female: ["Endurance", "Fertile", "Vigorous"] },
  { name: "Hobgoblin",    male: ["Infertile", "Vigorous"],                                 female: ["Infertile", "Instinctive"] },
  { name: "Human",        male: ["Attractive", "Imaginative"],                             female: ["Attractive", "Imaginative"] },
  { name: "Kalashtar",    male: ["Attractive", "Reserved"],                                female: ["Attractive", "Reserved"] },
  { name: "Kenku",        male: ["Fertile", "Imaginative"],                                female: ["Imaginative", "Infertile"] },
  { name: "Kobold",       male: ["Vigorous", "Imaginative"],                               female: ["Fertile", "Instinctive"] },
  { name: "Leonin",       male: ["Attractive or Reserved (not in heat)", "Instinctive"],   female: ["Seductive or Reserved (not in heat)", "Vigorous"] },
  { name: "Lizardfolk",   male: ["Endurance", "Reserved"],                                 female: ["Reserved", "Unrelenting"] },
  { name: "Loxodon",      male: ["Endurance", "Reserved", "Imaginative"],                  female: ["Endurance", "Instinctive"] },
  { name: "Minotaur",     male: ["Attractive", "Imaginative", "Vigorous"],                 female: ["Attractive", "Seductive", "Imaginative"] },
  { name: "Ogre",         male: ["Infertile", "Reserved", "Unrelenting"],                  female: ["Endurance", "Infertile", "Vigorous"] },
  { name: "Orc",          male: ["Fertile", "Unrelenting", "Vigorous"],                    female: ["Fertile", "Reserved", "Vigorous"] },
  { name: "Owlin",        male: ["Imaginative", "Instinctive", "Unrelenting"],             female: ["Imaginative", "Instinctive", "Vigorous"] },
  { name: "Satyr",        male: ["Endurance", "Instinctive", "Seductive"],                 female: ["Endurance", "Imaginative", "Instinctive"] },
  { name: "Shifter",      male: ["Seductive", "Unrelenting"],                              female: ["Infertile", "Unrelenting"] },
  { name: "Stone Giant",  male: ["Attractive", "Fertile", "Imaginative"],                  female: ["Imaginative", "Seductive", "Vigorous"] },
  { name: "Tabaxi",       male: ["Vigorous or Attractive (not in heat)", "Instinctive"],   female: ["Vigorous or Seductive (not in heat)", "Instinctive"] },
  { name: "Tiefling",     male: ["Attractive", "Endurance"],                               female: ["Seductive", "Infertile"] },
  { name: "Tortle",       male: ["Reserved", "Unrelenting"],                               female: ["Reserved", "Seductive"] },
  { name: "Triton",       male: ["Endurance", "Unrelenting"],                              female: ["Attractive", "Instinctive"] },
  { name: "Yuan-ti",      male: ["Attractive", "Instinctive"],                             female: ["Imaginative", "Seductive"] },
];

// ── Character Database ──────────────────────────────────────────────────────
// Seeded from Playerdatabase.json; stored in localStorage so additions persist.
const DEFAULT_CHARACTERS = [
  {
    id: 1,
    name: "Harmony",
    age: 29,
    gender: "Female",
    race: "Tiefling",
    traits: ["Seductive", "Infertile"],
    class: "Paladin",
    hitdice: "1d10",
    strength:     16,
    dexterity:     8,
    constitution: 12,
    intelligence: 10,
    wisdom:       10,
    charisma:     18,
    proficiency: 3,
    skills: { acrobatics: -1, athletics: 6, performance: 4, deception: 4, persuasion: 7 }
  },
  {
    id: 2,
    name: "Askeladd",
    age: 24,
    gender: "Male",
    race: "Dragonborn",
    traits: ["Endurance", "Reserved"],
    class: "Paladin",
    hitdice: "1d10",
    strength:     20,
    dexterity:    14,
    constitution: 16,
    intelligence:  8,
    wisdom:       12,
    charisma:     16,
    proficiency: 3,
    skills: { acrobatics: 2, athletics: 8, performance: 3, deception: 3, persuasion: 3 }
  }
];

// ── Persistence ─────────────────────────────────────────────────────────────
function loadCharacters() {
  try {
    const stored = localStorage.getItem('rr_characters_v2');
    return stored ? JSON.parse(stored) : DEFAULT_CHARACTERS;
  } catch {
    return DEFAULT_CHARACTERS;
  }
}

function saveCharacters(chars) {
  localStorage.setItem('rr_characters_v2', JSON.stringify(chars));
}

let characters = loadCharacters();

// ── D&D Math ────────────────────────────────────────────────────────────────
function abilityMod(score) {
  return Math.floor((score - 10) / 2);
}

function modStr(mod) {
  return mod >= 0 ? `+${mod}` : `${mod}`;
}

function seductionDC(char) {
  return 12
    + abilityMod(char.strength)
    + abilityMod(char.dexterity)
    + abilityMod(char.wisdom)
    + abilityMod(char.charisma);
}

function rollDie(sides) {
  return Math.floor(Math.random() * sides) + 1;
}

function rollMultiple(sides, n) {
  return Array.from({ length: n }, () => rollDie(sides));
}

// ── Advantage / Disadvantage ─────────────────────────────────────────────────
// Returns { result, die1, die2, mode } where mode is 'advantage','disadvantage','straight'
function rollD20WithAdvantage(hasAdvantage, hasDisadvantage) {
  // Advantage and disadvantage cancel out per D&D rules
  if (hasAdvantage && hasDisadvantage) {
    const d = rollDie(20);
    return { result: d, die1: d, die2: null, mode: 'straight' };
  }
  if (hasAdvantage) {
    const d1 = rollDie(20), d2 = rollDie(20);
    return { result: Math.max(d1, d2), die1: d1, die2: d2, mode: 'advantage' };
  }
  if (hasDisadvantage) {
    const d1 = rollDie(20), d2 = rollDie(20);
    return { result: Math.min(d1, d2), die1: d1, die2: d2, mode: 'disadvantage' };
  }
  const d = rollDie(20);
  return { result: d, die1: d, die2: null, mode: 'straight' };
}

function diceDisplay(roll) {
  if (roll.die2 === null) return `<span class="log-value">${roll.die1}</span>`;
  const kept   = roll.result;
  const other  = roll.die1 === kept ? roll.die2 : roll.die1;
  const modeLabel = roll.mode === 'advantage' ? '&#9650;adv' : '&#9660;dis';
  return `<span class="log-value">${kept}</span> <span class="adv-label ${roll.mode}">${modeLabel}</span> <span class="adv-dropped">(${other} dropped)</span>`;
}

// Check if character has a specific trait (handles partial matches like "Seductive or Reserved")
function hasTrait(char, traitName) {
  return (char.traits || []).some(t => t.startsWith(traitName));
}

// ── Seduction Check Advantage Logic ─────────────────────────────────────────
// Returns { advantage: bool, disadvantage: bool, reasons: string[] }
function seductionAdvantage(pursuer, target) {
  const reasons = [];
  let adv = false, dis = false;

  // Pursuer has Attractive and target does NOT → advantage
  if (hasTrait(pursuer, 'Attractive') && !hasTrait(target, 'Attractive')) {
    adv = true;
    reasons.push(`${pursuer.name} has <strong>Attractive</strong> (target lacks it) → Advantage`);
  }
  // Pursuer has Seductive and target does NOT → advantage
  if (hasTrait(pursuer, 'Seductive') && !hasTrait(target, 'Seductive')) {
    adv = true;
    reasons.push(`${pursuer.name} has <strong>Seductive</strong> (target lacks it) → Advantage`);
  }
  // Target has Reserved → pursuer has disadvantage
  if (hasTrait(target, 'Reserved')) {
    dis = true;
    reasons.push(`${target.name} has <strong>Reserved</strong> → Disadvantage for pursuer`);
  }

  if (adv && dis) reasons.push('Advantage and Disadvantage cancel → Straight roll');
  return { advantage: adv, disadvantage: dis, reasons };
}

// ── Tab Navigation ───────────────────────────────────────────────────────────
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
  });
});

//──Classes tab ────────────────────────────────────────────────────────────

const CLASS_LIST = [
  {id: '1', classname: 'Artificer', class_hitdice: 'd8'},
  {id: '2', classname: 'Barbarian', class_hitdice: 'd12'},
  {id: '3', classname: 'Bard', class_hitdice: 'd8'},
  {id: '4', classname: 'Blood Hunter', class_hitdice: 'd10'},
  {id: '5', classname: 'Cleric', class_hitdice: 'd8'},
  {id: '6', classname: 'Druid', class_hitdice: 'd8'},
  {id: '7', classname: 'Fighter', class_hitdice: 'd10'},
  {id: '8', classname: 'Monk', class_hitdice: 'd8'},
  {id: '9', classname: 'Paladin', class_hitdice: 'd10'},
  {id: '10', classname: 'Ranger', class_hitdice: 'd10'},
  {id: '11', classname: 'Rogue', class_hitdice: 'd8'},
  {id: '12', classname: 'Sorcerer', class_hitdice: 'd6'},
  {id: '13', classname: 'Warlock', class_hitdice: 'd8'},
  {id: '14', classname: 'Wizard', class_hitdice: 'd6'},
]


// ── Character Tab ────────────────────────────────────────────────────────────
const ABILITY_LABELS = [
  { key: 'strength',     label: 'STR' },
  { key: 'dexterity',   label: 'DEX' },
  { key: 'constitution',label: 'CON' },
  { key: 'intelligence',label: 'INT' },
  { key: 'wisdom',      label: 'WIS' },
  { key: 'charisma',    label: 'CHA' },
];

const SKILL_LABELS = [
  { key: 'acrobatics',  label: 'Acrobatics' },
  { key: 'athletics',   label: 'Athletics' },
  { key: 'performance', label: 'Performance' },
  { key: 'deception',   label: 'Deception' },
  { key: 'persuasion',  label: 'Persuasion' },
];

function traitTag(name) {
  // Strip conditional suffixes like " (not in heat)" for lookup, keep full name for display
  const key = Object.keys(TRAIT_INFO).find(k => name.startsWith(k)) || name;
  const tip = TRAIT_INFO[key] || '';
  return `<span class="trait-tag" data-tooltip="${tip}">${name}</span>`;
}

function renderCharacters() {
  const grid = document.getElementById('character-list');
  grid.innerHTML = '';
  characters.forEach(c => {
    const dc = seductionDC(c);
    const card = document.createElement('div');
    card.className = 'char-card';
    card.innerHTML = `
      <div class="card-header">
        <div>
          <div class="char-name">${c.name}</div>
          <div class="char-meta">${c.gender ? c.gender + ' ' : ''}${c.race} ${c.class} &bull; Age ${c.age} &bull; HD: ${c.hitdice}</div>
        </div>
        <button class="delete-btn" data-id="${c.id}" title="Remove character">&#10005;</button>
      </div>
      <div class="ability-grid">
        ${ABILITY_LABELS.map(a => `
          <div class="ability-cell">
            <div class="ability-label">${a.label}</div>
            <div class="ability-score">${c[a.key]}</div>
            <div class="ability-mod">${modStr(abilityMod(c[a.key]))}</div>
          </div>`).join('')}
      </div>
      <div class="skills-row">
        ${SKILL_LABELS.map(s => `
          <div class="skill-tag">${s.label} <span>${modStr(c.skills[s.key])}</span></div>`).join('')}
        <div class="skill-tag prof-tag">Prof <span>${modStr(c.proficiency || 2)}</span></div>
      </div>
      ${c.traits && c.traits.length ? `
      <div class="traits-row">
        ${c.traits.map(t => traitTag(t)).join('')}
      </div>` : ''}
      <div class="dc-badge">Seduction DC: ${dc}</div>
    `;
    card.querySelector('.delete-btn').addEventListener('click', () => deleteCharacter(c.id));
    grid.appendChild(card);
  });
  refreshEncounterSelects();
}

function deleteCharacter(id) {
  if (!confirm('Remove this character?')) return;
  characters = characters.filter(c => c.id !== id);
  saveCharacters(characters);
  renderCharacters();
}

// ── Race Dropdown Wiring ─────────────────────────────────────────────────────
function populateClassDropdown() {
  const sel = document.getElementById('form-class');
  const current = sel.value;
  sel.innerHTML = '<option value="">— Select —</option>';
  CLASS_LIST.forEach(c => {
    const opt = document.createElement('option');
    opt.value = c.classname;
    opt.dataset.hitdice = c.class_hitdice;
    opt.textContent = `${c.classname} (${c.class_hitdice})`;
    sel.appendChild(opt);
  });
  sel.value = current;
}

function updateHitDiceFromClass() {
  const sel = document.getElementById('form-class');
  const selected = sel.options[sel.selectedIndex];
  const hitdiceInput = document.getElementById('form-hitdice');
  if (selected && selected.dataset.hitdice) {
    hitdiceInput.value = `1${selected.dataset.hitdice}`;
  } else {
    hitdiceInput.value = '';
  }
}

document.getElementById('form-class').addEventListener('change', updateHitDiceFromClass);

function populateRaceDropdown() {
  const sel = document.getElementById('form-race');
  const current = sel.value;
  sel.innerHTML = '<option value="">— Select —</option>';
  RACE_DATABASE.forEach(r => {
    const opt = document.createElement('option');
    opt.value = r.name;
    opt.textContent = r.name;
    sel.appendChild(opt);
  });
  sel.value = current;
}

function updateTraitsPreview() {
  const gender = document.getElementById('form-gender').value;
  const raceName = document.getElementById('form-race').value;
  const preview = document.getElementById('form-traits-preview');
  const list = document.getElementById('form-traits-list');

  if (!gender || !raceName) { preview.classList.add('hidden'); return; }

  const raceData = RACE_DATABASE.find(r => r.name === raceName);
  if (!raceData) { preview.classList.add('hidden'); return; }

  const traits = gender === 'Male' ? raceData.male : raceData.female;
  if (!traits) {
    list.textContent = 'This gender does not exist for this race.';
    preview.classList.remove('hidden');
    return;
  }
  list.innerHTML = traits.map(t => traitTag(t)).join('');
  preview.classList.remove('hidden');
}

function getTraitsForChar(gender, raceName) {
  const raceData = RACE_DATABASE.find(r => r.name === raceName);
  if (!raceData) return [];
  return (gender === 'Male' ? raceData.male : raceData.female) || [];
}

document.getElementById('form-gender').addEventListener('change', updateTraitsPreview);
document.getElementById('form-race').addEventListener('change', updateTraitsPreview);

// Populate on load
populateClassDropdown();
populateRaceDropdown();

// ── Add Character Form ───────────────────────────────────────────────────────
document.getElementById('add-character-form').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target;
  const maxId = characters.reduce((m, c) => Math.max(m, c.id), 0);
  const newChar = {
    id:           maxId + 1,
    name:         f.name.value.trim(),
    age:          parseInt(f.age.value),
    gender:       f.gender.value,
    race:         f.race.value,
    traits:       getTraitsForChar(f.gender.value, f.race.value),
    class:        f['class'].value.trim(),
    hitdice:      f.hitdice.value.trim(),
    strength:     parseInt(f.strength.value),
    dexterity:    parseInt(f.dexterity.value),
    constitution: parseInt(f.constitution.value),
    intelligence: parseInt(f.intelligence.value),
    wisdom:       parseInt(f.wisdom.value),
    charisma:     parseInt(f.charisma.value),
    proficiency: parseInt(f.proficiency.value) || 2,
    skills: {
      acrobatics:  parseInt(f.acrobatics.value) || 0,
      athletics:   parseInt(f.athletics.value)  || 0,
      performance: parseInt(f.performance.value)|| 0,
      deception:   parseInt(f.deception.value)  || 0,
      persuasion:  parseInt(f.persuasion.value) || 0,
    }
  };
  characters.push(newChar);
  saveCharacters(characters);
  renderCharacters();
  f.reset();
  document.querySelector('.collapsible').removeAttribute('open');
});

// ── Encounter Tab ────────────────────────────────────────────────────────────
const pursuerSelect = document.getElementById('pursuer-select');
const targetSelect  = document.getElementById('target-select');
const rollBtn       = document.getElementById('roll-encounter-btn');

function refreshEncounterSelects() {
  [pursuerSelect, targetSelect].forEach(sel => {
    const prev = sel.value;
    sel.innerHTML = '<option value="">— Select —</option>';
    characters.forEach(c => {
      const opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = c.name;
      sel.appendChild(opt);
    });
    sel.value = prev;
  });
  updateEncounterBtn();
}

function updateEncounterBtn() {
  const p = pursuerSelect.value;
  const t = targetSelect.value;
  rollBtn.disabled = !p || !t || p === t;
  showMiniCard('pursuer-preview', p);
  showMiniCard('target-preview', t);
}

function showMiniCard(elementId, charId) {
  const el = document.getElementById(elementId);
  const c = characters.find(x => x.id == charId);
  if (!c) { el.classList.add('hidden'); return; }
  el.classList.remove('hidden');
  const dc = seductionDC(c);
  el.innerHTML = `
    <strong>${c.name}</strong> &bull; ${c.race} ${c.class}<br>
    CHA ${c.charisma} (${modStr(abilityMod(c.charisma))})
    &bull; WIS ${c.wisdom} (${modStr(abilityMod(c.wisdom))})<br>
    Persuasion ${modStr(c.skills.persuasion)}<br>
    <div class="mini-dc">Seduction DC: ${dc}</div>
  `;
}

pursuerSelect.addEventListener('change', updateEncounterBtn);
targetSelect.addEventListener('change',  updateEncounterBtn);

rollBtn.addEventListener('click', () => {
  const pursuer = characters.find(c => c.id == pursuerSelect.value);
  const target  = characters.find(c => c.id == targetSelect.value);
  if (!pursuer || !target) return;
  runEncounter(pursuer, target);
});

function runEncounter(pursuer, target) {
  const dc    = seductionDC(target);
  const bonus = pursuer.skills.persuasion;

  const { advantage, disadvantage, reasons } = seductionAdvantage(pursuer, target);
  const roll  = rollD20WithAdvantage(advantage, disadvantage);
  const total = roll.result + bonus;

  const isCritSuccess = roll.result === 20;
  const isCritFail    = roll.result === 1;
  const isSuccess     = isCritSuccess || (!isCritFail && total >= dc);

  const resultBox = document.getElementById('encounter-result');
  const header    = document.getElementById('result-header');
  const details   = document.getElementById('result-details');
  const log       = document.getElementById('result-log');

  resultBox.className = 'result-box';
  resultBox.classList.remove('hidden');

  if (isCritSuccess) {
    resultBox.classList.add('critical-success');
    header.innerHTML   = `&#11088; Critical Success!`;
    header.style.color = 'var(--gold)';
    details.textContent = `${pursuer.name}'s charm is absolutely irresistible — ${target.name} is swept off their feet!`;
  } else if (isCritFail) {
    resultBox.classList.add('critical-failure');
    header.innerHTML   = `&#128128; Critical Failure!`;
    header.style.color = 'var(--fail)';
    details.textContent = `${pursuer.name} stumbles spectacularly. ${target.name} is... not impressed.`;
  } else if (isSuccess) {
    resultBox.classList.add('success');
    header.innerHTML   = `&#10084;&#65039; Success!`;
    header.style.color = 'var(--success)';
    details.textContent = `${pursuer.name} manages to win ${target.name}'s affection. The romance blossoms!`;
  } else {
    resultBox.classList.add('failure');
    header.innerHTML   = `&#128148; Failure`;
    header.style.color = 'var(--fail)';
    details.textContent = `${pursuer.name} couldn't quite win over ${target.name}. Better luck next time.`;
  }

  const rawClass   = isCritSuccess ? 'log-gold' : isCritFail ? 'log-bad' : '';
  const totalClass = isSuccess ? 'log-good' : 'log-bad';

  const traitLines = reasons.length
    ? reasons.map(r => `<div class="log-trait">&#9670; ${r}</div>`).join('')
    : '<div class="log-trait">No traits affecting this roll.</div>';

  log.innerHTML = `
    <div><strong>${pursuer.name}</strong> rolls a seduction check against <strong>${target.name}</strong></div>
    ${traitLines}
    <div>Target DC: <span class="log-value">${dc}</span>
      &nbsp;(12 + ${modStr(abilityMod(target.strength))} STR
      + ${modStr(abilityMod(target.dexterity))} DEX
      + ${modStr(abilityMod(target.wisdom))} WIS
      + ${modStr(abilityMod(target.charisma))} CHA)</div>
    <div>d20 roll: ${diceDisplay(roll)}
      &nbsp;+ Persuasion bonus <span class="log-value">${modStr(bonus)}</span></div>
    <div>Total: <span class="log-value ${totalClass}">${total}</span>
      vs DC <span class="log-value">${dc}</span>
      &mdash; <span class="${totalClass}">${isSuccess ? 'MEETS OR BEATS' : 'FALLS SHORT'}</span></div>
  `;

  // Animate the roll button
  rollBtn.classList.add('rolling');
  rollBtn.addEventListener('animationend', () => rollBtn.classList.remove('rolling'), { once: true });

  // Reveal endurance section then intimacy section
  setupEnduranceSection(pursuer, target);
  setupIntimacySection(pursuer, target);

  resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ── Endurance Checks ─────────────────────────────────────────────────────────
function parseHitDieSides(hitdice) {
  const m = (hitdice || '1d6').match(/d(\d+)/i);
  return m ? parseInt(m[1]) : 6;
}

// Per-character endurance state: keyed by character id
const enduranceState = {};

function setupEnduranceSection(charA, charB) {
  document.getElementById('endurance-section').classList.remove('hidden');
  document.getElementById('endurance-summary').classList.add('hidden');

  [charA, charB].forEach(c => {
    enduranceState[c.id] = { char: c, rolls: [], exhaustion: 0 };
  });

  renderEnduranceCards([charA, charB]);
}

function renderEnduranceCards(chars) {
  const container = document.getElementById('endurance-cards');
  container.innerHTML = '';

  chars.forEach(c => {
    const state   = enduranceState[c.id];
    const sides   = parseHitDieSides(c.hitdice);
    const conMod  = abilityMod(c.constitution);
    const conScore = c.constitution;
    const totalMins = state.rolls.reduce((s, r) => s + r, 0);
    const hasRolled = state.rolls.length > 0;

    const card = document.createElement('div');
    card.className = 'endurance-card';
    card.innerHTML = `
      <div class="endurance-char-name">${c.name}</div>
      <div class="endurance-meta">
        ${c.hitdice} + CON ${modStr(conMod)} &nbsp;|&nbsp;
        Max delay: <strong>${conScore} min</strong> &nbsp;|&nbsp;
        Exhaustion: <strong id="exhaustion-${c.id}">${state.exhaustion}</strong>
      </div>
      ${state.rolls.length > 0 ? `
        <div class="endurance-rolls">
          ${state.rolls.map((r, i) => `
            <div class="endurance-roll-entry">
              Roll ${i + 1}: <span class="log-value">${r}</span> min
              ${i > 0 ? '<span class="exh-note">(+1 exhaustion)</span>' : ''}
            </div>`).join('')}
          <div class="endurance-total">
            Total endurance: <span class="log-value log-good">${totalMins} min</span>
            &nbsp;+&nbsp; up to <span class="log-value">${conScore} min</span> delay
            = max <span class="log-value log-gold">${totalMins + conScore} min</span>
          </div>
        </div>` : ''}
      <div class="endurance-actions">
        <button class="btn-primary endurance-roll-btn" data-id="${c.id}" data-sides="${sides}" data-con="${conMod}">
          ${hasRolled ? '&#9760; Take Exhaustion &amp; Roll Again' : '&#9876; Roll Endurance'}
        </button>
      </div>
    `;
    container.appendChild(card);
  });

  // Wire roll buttons
  container.querySelectorAll('.endurance-roll-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id    = parseInt(btn.dataset.id);
      const sides = parseInt(btn.dataset.sides);
      const con   = parseInt(btn.dataset.con);
      const state = enduranceState[id];

      const roll   = rollDie(sides);
      const result = Math.max(1, roll + con);

      if (state.rolls.length > 0) state.exhaustion++;
      state.rolls.push(result);

      btn.classList.add('rolling');
      btn.addEventListener('animationend', () => btn.classList.remove('rolling'), { once: true });

      const allChars = Object.values(enduranceState).map(s => s.char);
      renderEnduranceCards(allChars);
      updateEnduranceSummary();
    });
  });
}

function updateEnduranceSummary() {
  const states = Object.values(enduranceState);
  if (states.some(s => s.rolls.length === 0)) return;

  const summary = document.getElementById('endurance-summary');
  summary.classList.remove('hidden');

  const entries = states.map(s => {
    const total    = s.rolls.reduce((sum, r) => sum + r, 0);
    const maxTotal = total + s.char.constitution;
    return { name: s.char.name, total, maxTotal, exhaustion: s.exhaustion };
  });

  // Sort by total (lowest = taps out first)
  const sorted = [...entries].sort((a, b) => a.total - b.total);
  const first  = sorted[0];
  const last   = sorted[sorted.length - 1];
  const grand  = Math.max(...entries.map(e => e.maxTotal));
  const overLimit = grand > 120;

  summary.innerHTML = `
    <div class="summary-header">&#128203; Encounter Summary</div>
    ${entries.map(e => `
      <div class="summary-row">
        <strong>${e.name}</strong>:
        ${e.total} min natural &nbsp;+&nbsp; up to ${e.char.constitution} min delay
        = max <span class="log-value log-gold">${e.maxTotal} min</span>
        &nbsp;|&nbsp; Exhaustion: <span class="${e.exhaustion > 0 ? 'log-bad' : ''}">${e.exhaustion}</span>
      </div>`).join('')}
    <div class="summary-note">
      &#127919; <strong>${first.name}</strong> is likely to climax first (lowest endurance).
      To satisfy <strong>${first.name}</strong>, ${last.name} must still be going when ${first.name} peaks.
    </div>
    ${overLimit ? `<div class="summary-warn">&#9888; Combined max duration exceeds <strong>120 minutes</strong> — Long Rest will not be beneficial if the encounter runs to its limit.</div>` : ''}
  `;
}

// ── Intimacy Check ───────────────────────────────────────────────────────────
let intimacyParticipants = { a: null, b: null };

function setupIntimacySection(charA, charB) {
  intimacyParticipants.a = charA;
  intimacyParticipants.b = charB;
  document.getElementById('intimacy-name-a').textContent = charA.name;
  document.getElementById('intimacy-name-b').textContent = charB.name;
  document.getElementById('intimacy-result').classList.add('hidden');
  document.getElementById('intimacy-section').classList.remove('hidden');
}

document.getElementById('roll-intimacy-btn').addEventListener('click', () => {
  const a = intimacyParticipants.a;
  const b = intimacyParticipants.b;
  if (!a || !b) return;

  const skillA = document.getElementById('intimacy-skill-a').value;
  const skillB = document.getElementById('intimacy-skill-b').value;

  const profA = a.proficiency || 2;
  const profB = b.proficiency || 2;

  // Check if character has the Instinctive trait (adds/doubles proficiency)
  const isInstinctive = (c) => (c.traits || []).some(t => t.startsWith('Instinctive'));
  const instinctiveBonus = (c, base) => isInstinctive(c) ? base * 2 : base;

  // Imaginative → advantage on Performance checks if opponent lacks it
  const imaginativeAdv = (char, skill, opponent) =>
    skill === 'performance' && hasTrait(char, 'Imaginative') && !hasTrait(opponent, 'Imaginative');

  const rollA = rollD20WithAdvantage(imaginativeAdv(a, skillA, b), false);
  const rollB = rollD20WithAdvantage(imaginativeAdv(b, skillB, a), false);
  const skillBonusA = (a.skills[skillA] || 0) + instinctiveBonus(a, profA);
  const skillBonusB = (b.skills[skillB] || 0) + instinctiveBonus(b, profB);
  const totalA = rollA.result + skillBonusA;
  const totalB = rollB.result + skillBonusB;

  const tie     = totalA === totalB;
  const winnerA = totalA > totalB;
  const winner  = tie ? null : (winnerA ? a : b);
  const loser   = tie ? null : (winnerA ? b : a);
  const winProf = winner ? (winner.proficiency || 2) * 2 : 0;

  const resultBox = document.getElementById('intimacy-result');
  const header    = document.getElementById('intimacy-result-header');
  const log       = document.getElementById('intimacy-result-log');

  resultBox.className = 'result-box';
  resultBox.classList.remove('hidden');

  if (tie) {
    resultBox.classList.add('success');
    header.innerHTML = `&#9878; It's a Tie!`;
    header.style.color = 'var(--gold)';
  } else {
    resultBox.classList.add('success');
    header.innerHTML = `&#127942; ${winner.name} wins the Intimacy Check!`;
    header.style.color = 'var(--accent2)';
  }

  const skillLabel = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const instNote = (c) => isInstinctive(c) ? ' <span class="log-gold">(Instinctive: prof doubled)</span>' : '';

  const imaginativeNoteA = imaginativeAdv(a, skillA, b) ? ' <span class="adv-label advantage">&#9650;adv (Imaginative)</span>' : '';
  const imaginativeNoteB = imaginativeAdv(b, skillB, a) ? ' <span class="adv-label advantage">&#9650;adv (Imaginative)</span>' : '';

  log.innerHTML = `
    <div><strong>${a.name}</strong> rolls ${skillLabel(skillA)}:${imaginativeNoteA}
      d20 ${diceDisplay(rollA)}
      + skill <span class="log-value">${modStr(a.skills[skillA] || 0)}</span>
      + prof <span class="log-value">+${instinctiveBonus(a, profA)}</span>${instNote(a)}
      = <span class="log-value ${winnerA || tie ? 'log-good' : 'log-bad'}">${totalA}</span>
    </div>
    <div><strong>${b.name}</strong> rolls ${skillLabel(skillB)}:${imaginativeNoteB}
      d20 ${diceDisplay(rollB)}
      + skill <span class="log-value">${modStr(b.skills[skillB] || 0)}</span>
      + prof <span class="log-value">+${instinctiveBonus(b, profB)}</span>${instNote(b)}
      = <span class="log-value ${!winnerA || tie ? 'log-good' : 'log-bad'}">${totalB}</span>
    </div>
    ${tie
      ? `<div class="log-gold">Tie! No endurance adjustment — re-roll if desired.</div>`
      : `<div><span class="log-gold">${winner.name}</span> may add or subtract
           <span class="log-value">&#177;${winProf}</span>
           (2 &times; prof bonus) to any participant's endurance total.</div>
         <div>${winner.name} may also allow ${loser.name} to roll additional Endurance Checks to continue.</div>
         <div class="log-bad">&#9888; Remember: encounters longer than 2 hours deny the benefits of a Long Rest.</div>`
    }
  `;

  document.getElementById('roll-intimacy-btn').classList.add('rolling');
  document.getElementById('roll-intimacy-btn').addEventListener('animationend',
    () => document.getElementById('roll-intimacy-btn').classList.remove('rolling'), { once: true });

  resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

// ── Dice Roller Tab ──────────────────────────────────────────────────────────
const diceHistory = [];

document.querySelectorAll('.dice-btn').forEach(btn => {
  if (btn.dataset.sides == 20) btn.classList.add('d20');
  btn.addEventListener('click', () => {
    const sides = parseInt(btn.dataset.sides);
    const qty   = Math.max(1, Math.min(20, parseInt(document.getElementById('dice-qty').value) || 1));
    const rolls = rollMultiple(sides, qty);
    const total = rolls.reduce((s, r) => s + r, 0);

    const resultArea = document.getElementById('dice-result');
    resultArea.classList.remove('hidden');

    document.getElementById('dice-formula').textContent = `${qty}d${sides}`;

    const rollsEl = document.getElementById('dice-rolls');
    rollsEl.innerHTML = rolls.map(r => {
      const cls = r === sides ? 'max' : r === 1 ? 'min' : '';
      return `<div class="die-pip ${cls}">${r}</div>`;
    }).join('');

    document.getElementById('dice-total').textContent = `Total: ${total}`;

    // History
    diceHistory.unshift({ formula: `${qty}d${sides}`, rolls, total });
    if (diceHistory.length > 20) diceHistory.pop();
    renderDiceHistory();

    btn.classList.add('rolling');
    btn.addEventListener('animationend', () => btn.classList.remove('rolling'), { once: true });
  });
});

function renderDiceHistory() {
  const el = document.getElementById('dice-history');
  if (diceHistory.length === 0) { el.innerHTML = ''; return; }
  el.innerHTML = diceHistory.map(h =>
    `<div class="history-entry">
      <span>${h.formula} → [${h.rolls.join(', ')}]</span>
      <span class="h-total">${h.total}</span>
    </div>`
  ).join('');
}

// ── Import / Export ──────────────────────────────────────────────────────────
document.getElementById('download-chars-btn').addEventListener('click', () => {
  const json = JSON.stringify({ player_characters: characters }, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = 'RomanceRoller_Characters.json';
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById('upload-chars-input').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = evt => {
    try {
      const parsed = JSON.parse(evt.target.result);
      const loaded = parsed.player_characters || parsed;
      if (!Array.isArray(loaded) || loaded.length === 0) {
        alert('No characters found in that file.');
        return;
      }
      if (!confirm(`Load ${loaded.length} character(s) from file? This will replace your current roster.`)) return;
      characters = loaded;
      saveCharacters(characters);
      renderCharacters();
    } catch {
      alert('Could not read the file — make sure it is a valid Romance Roller JSON export.');
    }
  };
  reader.readAsText(file);
  e.target.value = ''; // reset so the same file can be re-loaded if needed
});

// ── Boot ─────────────────────────────────────────────────────────────────────
renderCharacters();
