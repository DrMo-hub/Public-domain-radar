import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('all main product features are present', () => {
  const markers = ['id="discover"','id="globalQ"','id="calculator"','id="finder"','id="books"','id="timeline"','id="countdown"','id="newsletter"','id="tickerTrack"','id="globalSearchBtn"','id="searchLang"','id="classicalQuick"','id="speechQuick"','id="sources"','id="method"','id="exportbtn"','id="backupbtn"','id="restorebtn"'];
  for (const marker of markers) assert.ok(html.includes(marker), 'Missing feature marker: ' + marker);
});

test('curated catalogue and expanded collection are present', () => {
  const ids = ['gatsby','oz','beethoven','moon','waves','earth','night','pride','frankenstein','alice','sherlock','time-machine','jungle-book','four-seasons','swan-lake','gymnopedies','starry-night','great-wave','thinker','war-and-peace','crime-punishment','eugene-onegin','muqaddimah','kitab-al-hayawan','kalila-dimna','dracula-1931','frankenstein-1931','city-lights','m-1931','sittaford-mystery','all-of-me','as-time-goes-by','minnie-the-moocher','persistence-memory','heebie-jeebies','black-bottom-stomp','dr-jekyll-1931','public-enemy-1931','monkey-business-1931','good-earth-1931','glass-key-1931','joy-of-cooking-1931','mood-indigo-1931'];
  for (const id of ids) {
    assert.ok(html.includes("id:'" + id + "'") || html.includes("makeLifeRecord('" + id + "'") || html.includes("make2027Candidate('" + id + "'") || html.includes("make2027Recording('" + id + "'"), 'Missing catalogue item: ' + id);
  }
});

test('inline application JavaScript parses', () => {
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.ok(scripts.length > 0, 'No application script found');
  const dir = mkdtempSync(join(tmpdir(), 'pdr-test-'));
  const file = join(dir, 'app.js');
  try {
    writeFileSync(file, scripts.at(-1)[1]);
    const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr || result.stdout);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});


test('international discovery and language support are present', () => {
  for (const marker of ['ARAB_COUNTRIES','ASIAN_COUNTRIES','Russia','العربية','Russian','gutendex.com','Google Books','The Metropolitan Museum of Art','Wikidata','Internet Archive','Library of Congress','Watch this work on this device']) assert.ok(html.includes(marker), 'Missing international feature: ' + marker);
});

test('every featured work has researched creator, work context, trivia and a source', () => {
  const ids = ['gatsby','oz','beethoven','moon','waves','earth','night','pride','frankenstein','alice','sherlock','time-machine','jungle-book','four-seasons','swan-lake','gymnopedies','starry-night','great-wave','thinker','war-and-peace','crime-punishment','eugene-onegin','muqaddimah','kitab-al-hayawan','kalila-dimna','dracula-1931','frankenstein-1931','city-lights','m-1931','sittaford-mystery','all-of-me','as-time-goes-by','minnie-the-moocher','persistence-memory','heebie-jeebies','black-bottom-stomp','dr-jekyll-1931','public-enemy-1931','monkey-business-1931','good-earth-1931','glass-key-1931','joy-of-cooking-1931','mood-indigo-1931'];
  for (const id of ids) assert.match(html, new RegExp("'" + id + "':\\{creatorBio:"));
  assert.equal((html.match(/sourceLabel:/g) || []).length, 43, 'Each note should have a source label');
  for (const field of ['creatorBio','workStory','trivia','sourceLabel']) assert.equal((html.match(new RegExp(field + ':', 'g')) || []).length, 43, 'Each work needs exactly one ' + field + ' field');
  for (const field of ['creatorBio','workStory','trivia','sourceLabel']) {
    const values = [...html.matchAll(new RegExp(field + ":'((?:\\\\.|[^'])*)'", 'g'))].map(match => match[1]);
    assert.ok(values.every(value => value.trim().length >= 20), 'Editorial field must contain meaningful text: ' + field);
  }
  const sourceUrls = [...html.matchAll(/source:'(https:\/\/[^']+)'/g)].map(match => match[1]);
  assert.equal(sourceUrls.length, 43, 'Every featured work needs an HTTPS research source');

  for (const marker of ['THE CREATOR','THE MASTERWORK','DID YOU KNOW?','Research source:','trivia-preview']) assert.ok(html.includes(marker), 'Missing editorial UI: ' + marker);
  assert.ok(html.includes('WORK_NOTES[w.id]?.trivia'), 'Trivia should be included in catalogue search');
});

test('saved catalogue CSV export includes the new editorial fields', () => {
  for (const marker of ['creator_biography','work_context','editorial_source','chronoculture-atlas-saved-catalogue.csv']) assert.ok(html.includes(marker), 'Missing export field: ' + marker);
});

test('every literal DOM lookup points to an existing interface element', () => {
  const ids = new Set([...html.matchAll(/\bid=[\"']([^\"']+)[\"']/g)].map(match => match[1]));
  const refs = new Set([...html.matchAll(/\$\('([^']+)'\)/g)].map(match => match[1]));
  for (const id of refs) assert.ok(ids.has(id) || id === 'modalsave', 'Missing DOM element referenced by application: ' + id);
});

test('backup metadata uses the current brand and keeps legacy restore compatibility', () => {
  assert.ok(html.includes('chronoculture-atlas-backup.json'));
  assert.ok(html.includes("app:'ChronoCulture Atlas'"));
  assert.ok(html.includes('earlier Public Domain Radar JSON backup'));
  assert.ok(html.includes('data.savedIds'));
});

test('2027 transition records cover multiple media and have a dynamic expiry state', () => {
  for (const id of ['dracula-1931','frankenstein-1931','city-lights','m-1931','sittaford-mystery','all-of-me','as-time-goes-by','minnie-the-moocher','persistence-memory']) assert.ok(html.includes("make2027Candidate('" + id + "'"));
  assert.ok(html.includes('transitionYear:2027'));
  assert.ok(html.includes("'Needs verification'"));
  assert.ok(html.includes('Composition only:'));
  for (const id of ['heebie-jeebies','black-bottom-stomp']) assert.ok(html.includes("make2027Recording('" + id + "'"));
  assert.ok(html.includes('data-cat="Audio"'));
});

test('all 18 2027 transition candidates are uniquely registered', () => {
  const ids = ['dracula-1931','frankenstein-1931','city-lights','m-1931','sittaford-mystery','all-of-me','as-time-goes-by','minnie-the-moocher','persistence-memory','dr-jekyll-1931','public-enemy-1931','monkey-business-1931','good-earth-1931','glass-key-1931','joy-of-cooking-1931','mood-indigo-1931','heebie-jeebies','black-bottom-stomp'];
  const registrations = [...html.matchAll(/make2027(?:Candidate|Recording)\('([^']+)'/g)].map(match => match[1]);
  assert.equal(registrations.length, 18, 'Expected exactly 18 transition records');
  assert.equal(new Set(registrations).size, 18, 'Transition record IDs must be unique');
  assert.deepEqual([...registrations].sort(), [...ids].sort(), 'The full watchlist should match its documented 18 records');
});

test('unsupported territories never inherit U.S. copyright assessments', () => {
  assert.ok(html.includes("if(known)return baseAssessment(w)"));
  assert.ok(html.includes("return ['Needs verification'"));
  assert.ok(html.includes("No automatic public-domain conclusion is made"));
});

test('2027 watchlist includes further Duke-listed films, books and compositions', () => {
  for (const id of ['dr-jekyll-1931','public-enemy-1931','monkey-business-1931','good-earth-1931','glass-key-1931','joy-of-cooking-1931','mood-indigo-1931']) assert.ok(html.includes("make2027Candidate('" + id + "'"));
  assert.ok(html.includes("W.find(w=>w.id==='persistence-memory').a['United States'][2]='Moderate'"));
});

test('2027 Public Domain Day countdown is calculated from the current local date', () => {
  assert.ok(html.includes('daysTo2027'));
  assert.ok(html.includes('U.S. Public Domain Day is today.'));
  assert.ok(html.includes('The 2027 transition date has passed'));
});

test('sliding navigation menu covers every major site section', () => {
  for (const marker of ['id="menuOpen"','id="siteDrawer"','id="drawerScrim"','id="menuClose"','#discover','#world-search','#calculator','#finder','#books','#newsletter','#timeline','#sources','#method','aria-expanded="false"','aria-hidden="true"']) {
    assert.ok(html.includes(marker), 'Missing navigation feature: ' + marker);
  }
  assert.ok(html.includes('drawer.classList.add(\'open\')'));
  assert.ok(html.includes('drawer.classList.remove(\'open\')'));
  assert.ok(html.includes('e.key===\'Escape\''));
});

test('language preference is persistent, RTL-aware and synchronized with catalogue search', () => {
  for (const marker of ['id="uiLanguage"','id="drawerLanguage"','value="en">English','value="fr">Français','value="ar">العربية','value="ru">Русский','cca-language','document.documentElement.dir=lang===\'ar\'?\'rtl\':\'ltr\'','localStorage.setItem(\'cca-language\',lang)','search.value=lang','data-i18n="language"']) {
    assert.ok(html.includes(marker), 'Missing language preference feature: ' + marker);
  }
});
