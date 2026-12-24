import test from 'node:test';
import assert from 'node:assert/strict';
import {cities} from '../lib/cities.mjs';
import {dataUrls} from '../lib/environment.mjs';
import {groundwater} from '../lib/groundwater.mjs';
test('provider URLs specify city and model forecast period',()=>{
 const {weather,air,seasonal}=dataUrls(cities[0]);
 assert.equal(weather.searchParams.get('forecast_days'),'7');
 assert.equal(air.searchParams.get('forecast_days'),'5');
 assert.equal(seasonal.searchParams.get('models'),'ecmwf_seas5');
 assert.equal(weather.searchParams.get('latitude'),'17.385');
});
test('bundled CGWB stages agree with official resource and extraction figures',()=>{
 for(const v of Object.values(groundwater))assert.ok(Math.abs(v.extraction/v.resource*100-v.stage)<0.02,v.area);
});
