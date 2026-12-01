'use strict';
const assert = require('node:assert/strict');
const vm = require('node:vm');
const {source, harness} = require('./harness.cjs');

const { Core, municipalReference } = harness(() => { throw Error('Validation must stay offline'); });
const ui = {};
for (const name of [
    'axis', 'department', 'manager', 'commune', 'side', 'pr', 'pr2', 'searchHelp', 'textSearchInput',
    'locate', 'drawWhole', 'drawRange', 'axisFilterApply', 'textSearchAction', 'searchPanel', 'departmentField',
    'managerField', 'communeField', 'communeWarning', 'textSearchBlock', 'autoSelectLabel', 'ignAxisDepartmentField',
    'axisField', 'sideField', 'prField', 'pr2Field'
]) ui[name] = {value: ''};
ui.axisField.classList = {toggle() {}};
const app = vm.createContext({ Core, municipalReference, ui, tr: key => key, setLabelText() {},
    locateInProgress: false, ignAxisRequest: null });
function load(startName, endName) {
    const start = source.indexOf('    function ' + startName + '(');
    const end = source.indexOf('    function ' + endName + '(', start);
    assert(start >= 0 && end > start);
    vm.runInContext(source.slice(start, end), app);
}
load('routeTypeUsesDepartment', 'motorwaySearchDestination');
load('searchScopeIssue', 'setSearchRouteType');

function expectButtons(locate, filter, whole, range) {
    app.updateSearchActions();
    const actual = [ui.locate, ui.axisFilterApply, ui.drawWhole, ui.drawRange].map(button => !button.disabled);
    assert.deepEqual(actual, [locate, filter, whole, range], [app.searchRouteType, ui.axis.value, ui.pr.value, ui.pr2.value].join(' '));
}
for (const [network, axis] of Object.entries({ C: 'VC 01', D: 'RD62', N: 'RN79', A: 'A40', I: 'RM6007' })) {
    app.searchRouteType = network;
    ui.department.value = '01'; ui.manager.value = 'Métropole'; ui.commune.value = '01007'; ui.side.value = 'D';
    ui.axis.value = ''; ui.pr.value = ''; ui.pr2.value = '';
    app.updateSearchForm();
    assert.equal(ui.communeWarning.hidden, network !== 'C');
    assert.equal(ui.communeField.hidden, network !== 'C');
    assert.equal(ui.managerField.hidden, network !== 'I');
    assert.equal(ui.departmentField.hidden, !['D','C'].includes(network));
    assert.equal(ui.ignAxisDepartmentField.hidden, !['A','N'].includes(network));
    expectButtons(false, false, false, false);
    ui.axis.value = axis;
    expectButtons(network === 'C', true, true, false);
    if (['C','D'].includes(network)) {
        ui.department.value = ''; expectButtons(false,false,false,false); ui.department.value = '01';
    }
    if (network === 'C') {
        ui.commune.value = ' '; expectButtons(false,false,false,false); ui.commune.value = 'Buellas';
    }
    if (network === 'I') {
        ui.manager.value = ''; expectButtons(false,false,false,false); ui.manager.value = 'Métropole';
    }
    ui.pr2.value = '45+100'; expectButtons(false,true,true,false);
    ui.pr.value = 'PR 46+020'; expectButtons(true,true,true,true);
    ui.pr.value = '45+0100'; expectButtons(false,true,true,false);
    ui.pr.value = '46+2'; expectButtons(false,true,true,false);
    ui.pr2.value = ''; ui.pr.value = '45+1350'; expectButtons(true,true,true,false);
    ui.pr2.value = '12+'; expectButtons(false,true,true,false);
    if (network === 'A') {
        ui.pr2.value = '46+111'; ui.side.value = ''; expectButtons(false,true,true,false);
    }
    app.locateInProgress = true; expectButtons(false,true,false,false); app.locateInProgress = false;
}
