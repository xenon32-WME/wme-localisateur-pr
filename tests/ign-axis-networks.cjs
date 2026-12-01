'use strict';
const assert = require('node:assert/strict');
const { harness, ignCollection } = require('./harness.cjs');

const calls = [];
let responses = [];
const api = harness(options => {
    calls.push(new URL(options.url).searchParams);
    assert(responses.length, 'Unexpected WFS request');
    options.onload({status: 200, responseText: JSON.stringify(ignCollection(responses.shift()))});
});
const signal = new AbortController().signal;
const lille = 'Métropole Européenne de Lille', lyon = 'Métropole de Lyon';
const full = (network, axis, manager = '') => api.readIgnAxisData('whole', {network,axis,manager,department:''}, signal);
const road = (id, numero, type, manager, x) => ({
    type:'Feature', properties:{cleabs:id,numero,type_de_route:type,gestionnaire:manager},
    geometry:{type:'MultiLineString',coordinates:[[[x,46,16],[x+0.01,46,16]],[[x+0.02,46],[x+0.03,46]]]}
});

(async () => {
    responses = [[road('a','A40','Autoroute','APRR',5), road('b','A40','Autoroute','ATMB',6)]];
    let lines = await full('A','A40');
    assert.equal(lines.length,4);
    assert.equal(lines[0][0].length,2);
    assert(!calls[0].get('CQL_FILTER').includes('departement'));
    assert.equal(calls[0].get('TYPENAMES'),'BDTOPO_V3:route_numerotee_ou_nommee');
    responses = [[road('n','RN79','Nationale','DIR',4)]];
    assert.equal((await full('N','N79')).length,2);
    assert.match(calls.at(-1).get('CQL_FILTER'),/RN79/);
    const roads = [road('lille','M7','Route intercommunale',lille,3), road('lyon','M7','Route intercommunale',lyon,5),
        road('foret','M7','Piste DFCI',lille,6),road('autre','M71','Route intercommunale',lille,2)];
    responses = [roads,roads];
    assert.equal((await full('I','M7',lille))[0][0][0],3);
    assert.equal((await full('I','M7',lyon))[0][0][0],5);
    assert.match(calls.at(-1).get('CQL_FILTER'), /gestionnaire='Métropole de Lyon'/);
    const count = calls.length;
    await full('I','M7',lyon);
    assert.equal(calls.length,count);
    responses = [[],[{type:'Feature',properties:{cleabs:'s',lien_vers_route_nommee:'lille'}}],roads];
    assert.equal((await full('I','5B',lille))[0][0][0],3);
    assert.match(calls.at(-1).get('CQL_FILTER'),/cleabs IN \('lille'\)/);
    const manager = "Métropole Nice Côte d'Azur";
    responses = [[],[]];
    await assert.rejects(api.readIgnAxisData('range',{network:'I',axis:'M7',manager,department:''},signal),/Aucune section/);
    assert(calls.slice(-2).every(p=>p.get('CQL_FILTER').includes("gestionnaire='Métropole Nice Côte d''Azur'")));
    responses = [[],[]];
    await assert.rejects(api.readIgnAxisData('range',{network:'N',axis:'N1',manager:'',department:'972'},signal),/Aucune section/);
    assert(calls.slice(-2).every(p=>p.get('CQL_FILTER').includes("code_insee_du_departement='972'")));

    // Two territories reuse the same section ID and reference numbers. One endpoint
    // can disambiguate a range, but a range shared by both needs a department.
    const sections = [], points = [];
    function add(department,x,numbers) {
        const coords = numbers.map((_,i)=>[x+i*0.01,15]);
        sections.push({properties:{identifiant_de_section:'NAT-N1-U-1',code_insee_du_departement:department,cote:'U'},
            geometry:{type:'LineString',coordinates:coords}});
        numbers.forEach((number,i)=> points.push({number,coordinate:coords[i],departmentCode:department,pointType:'PR',side:'U',
            branchId:'NAT-N1-U-1',abscissa:i*1000}));
    }
    add('95',2,[1,2,3]); add('972',-61,[1,2,4]);
    const indexed = api.indexIgnSections(sections,points,'N');
    const clip = (a,b) => api.clipIgnAxis(indexed,api.Core.parsePr(a),api.Core.parsePr(b),'');
    assert.throws(()=>clip('1+000','2+000'),/département/);
    assert.throws(()=>clip('3+000','4+000'),/département/);
    assert.equal(clip('2+000','4+000').markers[0].coordinate[0],-60.99);
    console.log('IGN networks: whole roads, PR scope, manager isolation, aliases, named-road links and overseas numbering PASS');
})().catch(error=>{console.error(error);process.exitCode=1;});
