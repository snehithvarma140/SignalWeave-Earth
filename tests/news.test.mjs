import test from 'node:test';
import assert from 'node:assert/strict';
import {newsUrl,normalizeNews} from '../lib/news.mjs';
test('news ingestion is city-scoped and time bounded',()=>{
 const u=newsUrl({name:'Rajahmundry'});
 assert.match(u.searchParams.get('query'),/Rajamahendravaram/);
 assert.equal(u.searchParams.get('timespan'),'14d');
});
test('normalizes article metadata, rejects malformed and unsafe URLs, deduplicates',()=>{
 const a={title:'Water shortage warning',url:'https://example.com/article#section',seendate:'20261223T082600Z'};
 const rows=normalizeNews([a,{...a,url:'https://example.com/article'},{...a,url:'javascript:alert(1)'},{...a,seendate:'invalid'}]);
 assert.equal(rows.length,1);assert.equal(rows[0].source,'example.com');assert.equal(rows[0].seenAt,'2026-12-23T08:26:00.000Z');
});
