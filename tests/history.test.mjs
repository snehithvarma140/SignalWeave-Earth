import test from 'node:test';
import assert from 'node:assert/strict';
import {summarizeHistory,nearbyDepthSummary} from '../lib/history.mjs';
test('history compares two complete 30-day periods without inventing missing data',()=>{
 const x={time:Array.from({length:60},(_,i)=>'day-'+i),temperature_2m_mean:[...Array(30).fill(20),...Array(30).fill(25)],precipitation_sum:[...Array(30).fill(2),...Array(30).fill(1)]};
 const s=summarizeHistory(x);assert.equal(s.tempChange,5);assert.equal(s.rainChange,-30);x.temperature_2m_mean[1]=null;assert.equal(summarizeHistory(x),null);
});
test('station sample summary does not claim a city-wide representative average',()=>{
 assert.deepEqual(nearbyDepthSummary([{depth:3},{depth:1},{depth:6},{depth:2}]),{count:4,min:1,max:6,median:2.5});
 assert.equal(nearbyDepthSummary([]),null);
});
test('bundled observation file only contains dated local measurements',async()=>{
 const {default:fs}=await import('node:fs');
 const obs=JSON.parse(fs.readFileSync(new URL('../lib/observations.json',import.meta.url),'utf8'));
 assert.equal(Object.keys(obs).length,9);
 for(const rows of Object.values(obs)) {
  assert.ok(rows.length<=8);
  for(const r of rows){assert.ok(r.date.startsWith('2026-01'));assert.ok(r.distanceKm<=25);assert.ok(r.depth>=0);}
 }
});
