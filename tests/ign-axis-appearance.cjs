'use strict';
const assert = require('node:assert/strict');
const { harness } = require('./harness.cjs');

const storage = new Map();
const globals = {
    GM_getValue: (key, fallback) => storage.get(key) ?? fallback,
    GM_setValue: (key, value) => storage.set(key, value),
};
const api = harness(() => { throw Error('Unexpected network request for a style change'); }, globals);
const old = { resultPathColor: '#aabbcc', prMarkerSize: 8 };
const defaults = api.Core.normalizeAppearanceSettings(old);
const custom = {
    ...old,
    ignAxisColor: '#b02010', ignAxisWidth: 9, ignAxisOpacity: 0.6,
    ignGapColor: '#205090', ignGapWidth: 2, ignGapOpacity: 0, ignGapPattern: 'dash',
};
let config, redraws = 0;
api.setSdk({
    Map: { addLayer: async args => { config = args; }, redrawLayer: async ({layerName}) => {
        assert.equal(layerName, config.layerName); redraws++;
    } },
    LayerSwitcher: { addLayerCheckbox: async () => {} },
});
function style(kind) {
    const rule = config.styleRules.find(r => r.predicate({kind}));
    const resolved = {};
    for (const [k,v] of Object.entries(rule.style)) {
        const name = typeof v === 'string' && v.match(/^\$\{(\w+)\}$/);
        resolved[k] = name ? config.styleContext[name[1]]({feature:{properties:{}}}) : v;
    }
    return resolved;
}
(async () => {
    await api.redrawIgnAxisAppearance();
    assert.equal(redraws,0);
    api.writeAppearanceSettings(old);
    await api.ensureIgnAxisLayer();
    assert.equal(style('gap').strokeDashstyle,'dot');
    assert.equal(style('axis').strokeWidth,4);
    assert.equal(style('gap').strokeWidth,3);
    assert.equal(style('axis').strokeColor.toLowerCase(),'#3d85c6');
    assert.equal(style('axis').strokeOpacity,0.9);
    api.writeAppearanceSettings(custom);
    await api.redrawIgnAxisAppearance();
    assert.equal(redraws,1);
    assert.equal(style('axis').strokeWidth,9);
    assert.equal(style('axis').strokeColor,'#b02010');
    assert.equal(style('endpoint').fillColor,'#b02010');
    assert(Math.abs(style('axis').strokeOpacity - 0.6) < 1e-10);
    assert.equal(style('gap').strokeWidth,2);
    assert.equal(style('gap').strokeOpacity,0);
    assert.equal(style('gap').strokeColor,'#205090');
    assert.equal(style('gap').strokeDashstyle,'dash');
    const restored = harness(undefined,globals).loadAppearanceSettings();
    for (const [name,val] of Object.entries(custom)) {
        if(typeof val==='number') assert(Math.abs(restored[name]-val)<1e-10);
        else assert.equal(restored[name],val);
    }
    const invalid = api.Core.normalizeAppearanceSettings({ignGapPattern:'solid',ignAxisWidth:300,ignGapColor:'bad'});
    assert.equal(invalid.ignAxisWidth,12);
    assert.equal(invalid.ignGapPattern,'dot');
    assert.equal(invalid.ignGapColor,defaults.ignGapColor);
    api.writeAppearanceSettings(defaults);
    assert.equal(style('gap').strokeDashstyle,'dot');
    assert.equal(style('gap').strokeOpacity,0.9);
    console.log('IGN axis appearance: separate styles, storage, defaults, old preferences, redraw and no network PASS');
})().catch(err => { console.error(err); process.exitCode = 1; });
