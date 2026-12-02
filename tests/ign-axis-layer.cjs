'use strict';
const assert = require('node:assert/strict');
const { harness, ignCollection } = require('./harness.cjs');

const pending = [];
const api = harness(options => {
    const call = { options, cancelled: false };
    pending.push(call);
    return { abort() { call.cancelled = true; } };
});
const ui = Object.fromEntries(['axis','department','pr','pr2','side'].map(k => [k,{value:''}]));
ui.department.value = '01';
ui.status = { textContent: '', hidden: false };
api.setUi(ui);
let visible = false, checked = false, features = [], added = 0, onToggle;
api.setSdk({
    Events: { on: ({eventHandler}) => { onToggle = eventHandler; } },
    Map: {
        addLayer: async () => { added++; },
        addFeaturesToLayer: async args => { features.push(...args.features); },
        removeAllFeaturesFromLayer: async () => { features = []; },
        setLayerVisibility: async args => { visible = args.visibility; },
    },
    LayerSwitcher: {
        addLayerCheckbox: async args => { checked = args.isChecked; },
        setLayerCheckboxChecked: async args => { checked = args.isChecked; },
        isLayerCheckboxChecked: async () => checked,
    },
});
api.bindLayerCheckboxEvents();
const tick = () => new Promise(resolve => setImmediate(resolve));
function reply(call, rows) {
    call.options.onload({status:200,responseText:JSON.stringify(ignCollection(rows))});
}
const road = number => ({type:'Feature',properties:{cleabs:'id-'+number,cpx_numero:number,date_modification:number==='D26C / D39'?'2026-03-16T08:00:00Z':'2026-05-01T10:00:00Z'},
    geometry:{type:'LineString',coordinates:[[5,46],[5.01,46.01]]}});
(async () => {
    ui.axis.value = 'D1';
    const old = api.showIgnAxis('whole');
    await tick();
    assert.equal(pending.length,1);
    ui.axis.value = 'D26c';
    const fresh = api.showIgnAxis('whole');
    await tick();
    assert(pending[0].cancelled);
    const filter = new URL(pending[1].options.url).searchParams.get('CQL_FILTER');
    assert(filter.includes('D26C') && filter.includes("insee_commune_droite LIKE '01%'"));
    reply(pending[1],[road('D26C / D39'),road('D26C1 / D39')]);
    await fresh;
    reply(pending[0],[road('D1')]); // late response from an aborted route
    await old;
    assert.equal(added,1);
    assert.equal(features.length,1);
    assert.match(ui.status.textContent,/D26C/);
    assert.match(ui.status.textContent,/2026-03-16/);
    assert.doesNotMatch(ui.status.textContent,/2026-05-01/,'other road dates excluded');
    assert(visible);
    checked = false;
    onToggle({name:'Localisateur PR — axe IGN',checked:false}); await api.axisIdle();
    assert.equal(visible,false);
    await api.showIgnAxis('whole');
    assert(visible); assert.equal(pending.length,2);
    ui.resultActions = {};
    const filterBefore = api.getFilter();
    await api.clearDisplayedResults();
    assert.equal(features.length, 0);
    assert.equal(ui.resultActions.hidden, true);
    assert.equal(api.getFilter(), filterBefore);
    await api.showIgnAxis('whole');
    assert.equal(ui.resultActions.hidden, false);
    await api.showIgnAxis('range');
    assert.equal(features.length,0);
    assert.match(ui.status.textContent,/deuxième PR/);
    ui.axis.value='D999';
    const missing = api.showIgnAxis('whole'); await tick();
    reply(pending[2],[]); await missing;
    assert.match(ui.status.textContent,/Aucun tronçon/);
    console.log('IGN layer: latest request wins, exact shared road numbers, cache, visibility and stale-line clearing PASS');
})().catch(error => { console.error(error); process.exitCode = 1; });
