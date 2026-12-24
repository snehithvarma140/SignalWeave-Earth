import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeReport,analyzeReports,waterScenario} from '../lib/intelligence.mjs';
const now=new Date('2026-12-24T12:00:00Z');
const report=(title,source,day)=>({title,description:'Groundwater shortage',city:'Hyderabad',source,timestamp:'2026-12-'+day+'T09:00:00Z'});
test('deduplicates, groups and identifies rising multi-source trends',()=>{
 const rows=[report('Water shortage A','Source A','22'),report('Water shortage B','Source B','23'),report('Water shortage C','Source B','24')];
 const [group]=analyzeReports([...rows,rows[0]],now);
 assert.equal(group.recent.length,3);assert.equal(group.independentSources,2);assert.equal(group.status,'rising');
});
test('one source does not trigger a rising alert',()=>{
 const [group]=analyzeReports([report('A','Same','22'),report('B','Same','23'),report('C','Same','24')],now);
 assert.equal(group.status,'monitor');
});
test('rejects invalid reports and impossible scenario inputs',()=>{
 assert.throws(()=>normalizeReport({title:'Oops'}));assert.throws(()=>waterScenario({recharge:0,extraction:1}));
});
test('scenario computes annual water balance without calling it water level',()=>{
 const {trajectory}=waterScenario({recharge:100,extraction:120,change:0,years:2});
 assert.equal(trajectory[0].stressRatio,120);assert.equal(trajectory[1].cumulativeDeficit,40);
});
