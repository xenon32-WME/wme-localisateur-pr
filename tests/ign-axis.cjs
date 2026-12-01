'use strict';
const assert = require('node:assert/strict');
const { harness } = require('./harness.cjs');
const api = harness(() => { throw Error('Unexpected request'); });
const pr = text => api.Core.parsePr(text);
function section(id, coordinates, side = 'U') {
  return { type: 'Feature', properties: { identifiant_de_section: id, cote: side },
    geometry: { type: 'LineString', coordinates } };
}
function marker(branchId, number, abscissa, coordinate, side = 'U') {
  return { branchId, number, abscissa, coordinate, side, pointType: 'PR' };
}
const a = [5,46], bend = [5.01,46], b = [5.01,46.01];
const c = [5.03,46.01], d = [5.05,46.01];
function indexed(side, reversed = false) {
  const links = [section(side, reversed ? [b,bend,a] : [a,bend,b], side)];
  const markers = [marker(side, 10, 10000, a, side), marker(side, 12, 11885, b, side)];
  return api.indexIgnSections(links, markers);
}
const sectionU = indexed('U');
const clip = (sections, a, b, side = '') => api.clipIgnAxis(sections,pr(a),pr(b),side);
const normal = clip(sectionU,'10+300','12+000');
assert.equal(normal.lines.length,1);
assert.deepEqual(Array.from(normal.lines[0][1]),bend);
assert.equal(normal.markers[0].label,'PR 10+300');
assert.deepEqual(Array.from(normal.lines[0].at(-1)),b);
for (const reversedGeometry of [true,false]) {
  const backward = clip(indexed('U',reversedGeometry),'12+000','10+300');
  assert.equal(backward.lines[0].length,normal.lines[0].length);
  assert(api.Core.haversine(backward.lines[0].at(-1),normal.lines[0][0]) < 0.1);
}
assert.throws(()=>clip(sectionU,'12+001','12+100'),/bornes/);
assert.throws(()=>clip(sectionU,'10+300','10+300'),/coïncident/);
assert.throws(()=>clip(sectionU,'11+000','12+000'),/introuvable/);
assert.equal(clip(sectionU,'10+1400','12+000').lines.length,1);
const divided = [...indexed('D'), ...indexed('G')];
assert.throws(()=>clip(divided,'10+300','12+000'),/ambigu/);
assert.equal(clip(divided,'10+300','12+000','G').lines.length,1);
const gap = api.indexIgnSections([section('one',[a,bend,b]),section('two',[c,d])], [
  marker('one',10,10000,a), marker('one',12,11885,b), marker('two',20,20000,c),marker('two',21,21600,d)
]);
const split = clip(gap,'10+300','21+000');
assert.equal(split.gaps.length,1);
assert.deepEqual(Array.from(split.gaps[0],p=>Array.from(p)),[b,c]);
assert.equal(split.lines.length,2);
assert.deepEqual(Array.from(split.lines[0].at(-1)),b);
assert.deepEqual(Array.from(split.lines[1][0]),c);
const connector = api.indexIgnSections([section('connector',[b,[5.02,46.012],c])],[]);
assert.equal(clip([...gap,...connector],'10+300','21+000').lines.length,3);
assert.equal(clip([...gap,...connector,...connector.map(s=>({...s,id:'alternative'}))],'10+300','21+000').lines.length,2);
assert.equal(clip([...gap,...connector],'21+000','10+300').lines.length,3);
const noMeasures = api.indexIgnSections([section('m',[a,bend,b])],[marker('m',1,null,a),marker('m',2,null,b)]);
assert.equal(clip(noMeasures,'1+100','2+000').lines.length,1);
const links = [[a,bend,b],[c,d]];
const topology = api.indexIgnRoadComponents(links);
assert.equal(topology.count,2);
assert.equal(api.wholeIgnAxisGaps(links,topology,gap).length,1);
const connected = [...links,[b,c]];
assert.equal(api.indexIgnRoadComponents(connected).count,1);
assert.equal(api.wholeIgnAxisGaps(connected,api.indexIgnRoadComponents(connected),gap).length,0);
assert.equal(normal.gaps.length,0);
assert.equal(clip([...gap,...connector],'10+300','21+000').gaps.length,0);
const sparse = api.indexIgnSections([section('one',[a,bend,b]),section('two',[c,d])], [
  marker('one',10,null,a),marker('one',12,null,b),marker('two',20,null,c),marker('two',21,null,d)
]);
assert.equal(clip(sparse,'10+300','21+000').gaps.length,1);
assert.equal(api.wholeIgnAxisGaps(links,topology,sparse).length,1);
const justGap = clip(gap,'12+000','20+000');
assert.equal(justGap.lines.length,0);
assert.equal(justGap.gaps.length,1);
console.log('IGN axis geometry: curvature, offsets, reversed input/geometry, sides, gaps, ambiguous connections and missing measures PASS');
