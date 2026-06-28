'use strict';

// ── Character Database ──────────────────────────────────────────────────────
// Seeded from Playerdatabase.json; stored in localStorage so additions persist.
const DEFAULT_CHARACTERS = [
  {
    id: 1,
    name: "Harmony",
    age: 29,
    race: "Tiefling",
    class: "Paladin",
    hitdice: "1d10",
    strength:     16,
    dexterity:     8,
    constitution: 12,
    intelligence: 10,
    wisdom:       10,
    charisma:     18,
    skills: { acrobatics: -1, athletics: 6, performance: 4, deception: 4, persuasion: 7 }
  },
  {
    id: 2,
    name: "Askeladd",
    age: 24,
    race: "Dragonborn",
    class: "Paladin",
    hitdice: "1d10",
    strength:     20,
    dexterity:    14,
    constitution: 16,
    intelligence:  8,
    wisdom:       12,
    charisma:     16,
    skills: { acrobatics: 2, athletics: 8, performance: 3, deception: 3, persuasion: 3 }
  }
];

// ── Persistence ─────────────────────────────────────────────────────────────
function loadCharacters() {
  try {
    const stored = localStorage.getItem('rr_characters');
    return stored ? JSON.parse(stored) : DEFAULT_CHARACTERS;
  } catch {
    return DEFAULT_CHARACTERS;
  }
}

function saveCharacters(chars) {
  localStorage.setItem('rr_characters', JSON.stringify(chars));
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

// ── Tab Navigation ───────────────────────────────────────────────────────────
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
  });
});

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
          <div class="char-meta">${c.race} ${c.class} &bull; Age ${c.age} &bull; HD: ${c.hitdice}</div>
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
      </div>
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

// ── Add Character Form ───────────────────────────────────────────────────────
document.getElementById('add-character-form').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target;
  const maxId = characters.reduce((m, c) => Math.max(m, c.id), 0);
  const newChar = {
    id:           maxId + 1,
    name:         f.name.value.trim(),
    age:          parseInt(f.age.value),
    race:         f.race.value.trim(),
    class:        f['class'].value.trim(),
    hitdice:      f.hitdice.value.trim(),
    strength:     parseInt(f.strength.value),
    dexterity:    parseInt(f.dexterity.value),
    constitution: parseInt(f.constitution.value),
    intelligence: parseInt(f.intelligence.value),
    wisdom:       parseInt(f.wisdom.value),
    charisma:     parseInt(f.charisma.value),
    skills: {
      acrobatics:  parseInt(f.acrobatics.value),
      athletics:   parseInt(f.athletics.value),
      performance: parseInt(f.performance.value),
      deception:   parseInt(f.deception.value),
      persuasion:  parseInt(f.persuasion.value),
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
  const dc   = seductionDC(target);
  const raw  = rollDie(20);
  const bonus = pursuer.skills.persuasion;
  const total = raw + bonus;

  const isCritSuccess = raw === 20;
  const isCritFail    = raw === 1;
  const isSuccess     = isCritSuccess || (!isCritFail && total >= dc);

  const resultBox = document.getElementById('encounter-result');
  const header    = document.getElementById('result-header');
  const details   = document.getElementById('result-details');
  const log       = document.getElementById('result-log');

  resultBox.className = 'result-box';
  resultBox.classList.remove('hidden');

  if (isCritSuccess) {
    resultBox.classList.add('critical-success');
    header.innerHTML  = `&#11088; Critical Success!`;
    header.style.color = 'var(--gold)';
    details.textContent = `${pursuer.name}'s charm is absolutely irresistible — ${target.name} is swept off their feet!`;
  } else if (isCritFail) {
    resultBox.classList.add('critical-failure');
    header.innerHTML  = `&#128128; Critical Failure!`;
    header.style.color = 'var(--fail)';
    details.textContent = `${pursuer.name} stumbles spectacularly. ${target.name} is... not impressed.`;
  } else if (isSuccess) {
    resultBox.classList.add('success');
    header.innerHTML  = `&#10084;&#65039; Success!`;
    header.style.color = 'var(--success)';
    details.textContent = `${pursuer.name} manages to win ${target.name}'s affection. The romance blossoms!`;
  } else {
    resultBox.classList.add('failure');
    header.innerHTML  = `&#128148; Failure`;
    header.style.color = 'var(--fail)';
    details.textContent = `${pursuer.name} couldn't quite win over ${target.name}. Better luck next time.`;
  }

  const rawClass   = isCritSuccess ? 'log-gold' : isCritFail ? 'log-bad' : '';
  const totalClass = isSuccess ? 'log-good' : 'log-bad';

  log.innerHTML = `
    <div><strong>${pursuer.name}</strong> rolls a seduction check against <strong>${target.name}</strong></div>
    <div>Target DC: <span class="log-value">${dc}</span>
      &nbsp;(12 + ${modStr(abilityMod(target.strength))} STR
      + ${modStr(abilityMod(target.dexterity))} DEX
      + ${modStr(abilityMod(target.wisdom))} WIS
      + ${modStr(abilityMod(target.charisma))} CHA)</div>
    <div>d20 roll: <span class="log-value ${rawClass}">${raw}</span>
      &nbsp;+ Persuasion bonus <span class="log-value">${modStr(bonus)}</span></div>
    <div>Total: <span class="log-value ${totalClass}">${total}</span>
      vs DC <span class="log-value">${dc}</span>
      &mdash; <span class="${totalClass}">${isSuccess ? 'MEETS OR BEATS' : 'FALLS SHORT'}</span></div>
  `;

  // Animate the roll button
  rollBtn.classList.add('rolling');
  rollBtn.addEventListener('animationend', () => rollBtn.classList.remove('rolling'), { once: true });

  resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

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

// ── Boot ─────────────────────────────────────────────────────────────────────
renderCharacters();
