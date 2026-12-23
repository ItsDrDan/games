/* Builds tools/apps-script/hub-rules.gs: the chapter/SLO rules and topic names the Monday email uses, copied from
   data/chapters.js and data/topicnames.js. After changing either file: node tools/build_hub_rules.js, then replace the
   block between the HubRules BEGIN/END lines at the end of Code.gs in the receiver and save (no new deployment needed:
   the email runs from the saved code). */
const fs = require('fs'), path = require('path'), d = p => fs.readFileSync(path.join(__dirname, '..', p), 'utf8');
const vm = require('vm'), ctx = {window: {}}; vm.createContext(ctx); vm.runInContext(d('data/hub.js') + ';this.__H=typeof HUB_DATA!=="undefined"?HUB_DATA:window.HUB_DATA', ctx);
const games = ((ctx.__H || {}).games || []).concat((ctx.__H || {}).merged || []).map(g => ({id: g.id, title: g.title}));
const out = '/* ===== HubRules BEGIN (generated ' + new Date().toISOString().slice(0, 10) + ' from games/data/chapters.js + topicnames.js by tools/build_hub_rules.js; do not edit here) ===== */\n' +
  'var HUB_DATA = ' + JSON.stringify({games}) + ';\n' + d('data/topicnames.js') + '\n' + d('data/chapters.js') + '\n/* ===== HubRules END ===== */\n';
fs.writeFileSync(path.join(__dirname, 'apps-script', 'hub-rules.gs'), out);
console.log('wrote tools/apps-script/hub-rules.gs', out.length, 'characters');
