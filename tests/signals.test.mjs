import test from 'node:test';
import assert from 'node:assert/strict';
import {clusterReports,deriveIndicators} from '../lib/signals.mjs';
test('TF-IDF clustering groups overlapping environmental reports without external API',()=>{
 const rows=[{title:'Water shortage tanker demand Hyderabad',description:'Tanker demand rises during water shortage',source:'A'},{title:'Hyderabad water shortage drives tanker demand',description:'Water shortage tanker demand rises',source:'B'},{title:'Traffic congestion worsens',description:'Vehicle traffic near junction',source:'C'}];
 const c=clusterReports(rows);assert.equal(c[0].reports.length,2);assert.equal(c[0].sources,2);
});
test('indicator uses supplied model values and reports dated official baseline',()=>{
 const alerts=deriveIndicators({air:{hourly:{time:['2026-12-24T12:00'],us_aqi:[180]}}},{area:'Hyderabad district',year:2025,stage:98.32});assert.equal(alerts.length,2);assert.match(alerts[0].summary,/180/);assert.match(alerts[1].summary,/2025/);
});
test('missing data is not converted into a false alert',()=>assert.deepEqual(deriveIndicators(null,null),[]));
