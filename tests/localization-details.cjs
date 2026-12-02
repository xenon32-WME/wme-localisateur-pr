'use strict';
const assert = require('node:assert/strict');
const { harness, ignCollection, ignFeature } = require('./harness.cjs');

async function checkResult(type, axis, manager, side, date) {
    const feature = ignFeature('pr38', {
        route: axis, gestionnaire: manager, cote: side, date_modification: date,
        identifiant_de_section: '01-' + axis + '-' + side + '-1',
        lien_vers_route_nommee: 'ROUTE-' + axis,
    });
    const t = harness(request => request.onload({
        status: 200, responseText: JSON.stringify(ignCollection([feature])),
    }));
    const ui = {
        axis: { value: axis }, manager: { value: manager }, department: { value: '01' },
        pr: { value: '38+000' }, pr2: { value: '' }, side: { value: side, replaceChildren() {} },
        result: {}, resultTitle: {}, resultDetails: {}, permalink: {}, resultActions: {}, status: {},
    };
    const link = 'https://www.waze.com/editor?lon=5.3&lat=46.05';
    let drawn = 0;
    t.setUi(ui);
    t.setRouteType(type);
    t.setSdk({
        Map: {
            getMapCenter: async () => ({ lon: 5.3, lat: 46.05 }),
            getZoomLevel: async () => 18, getPermalink: async () => link,
            addLayer: async () => {}, removeAllFeaturesFromLayer: async () => {},
            addFeaturesToLayer: async ({ features }) => { drawn += features.length; },
            setLayerOpacity: async () => {}, setLayerVisibility: async () => {},
        },
        Events: { on() {} },
        Editing: { getSelection: async () => null },
        DataModel: { Segments: { getAll: async () => [] }, Streets: { getAll: async () => [] } },
        LayerSwitcher: { addLayerCheckbox: async () => {}, setLayerCheckboxChecked: async () => {} },
    });
    await t.locate();
    assert(drawn > 0, ui.status.textContent);
    assert.equal(ui.result.hidden, false, ui.status.textContent);
    assert.match(ui.resultDetails.textContent, /IGN BD TOPO/);
    assert(ui.resultDetails.textContent.includes(date || 'non renseignée'));
    assert.equal(ui.permalink.href, link);
    assert.equal(ui.resultActions.hidden, false);
}

(async () => {
    await checkResult('D', 'D1', 'Ain', 'U', '2026-03-12');
    await checkResult('N', 'N79', 'État', 'U', null);
    await checkResult('A', 'A40', 'APRR', 'D', '2026-03-12');
    await checkResult('I', 'M7', 'Métropole de Lyon', 'U', null);
})().catch(error => { console.error(error); process.exitCode = 1; });
