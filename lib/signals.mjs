/** Evidence-derived attention signals from live model data and dated official baselines.
 * Thresholds are transparent demonstration rules, not calibrated risk probabilities.
 */
export function deriveIndicators(snapshot, baseline) {
 const items=[];
 const add=(title,summary,source,level='watch')=>items.push({title,summary,source,level});
 const air=snapshot?.air?.hourly;
 const available=air?.us_aqi?.map((v,i)=>({value:v,time:air.time[i]})).filter(x=>Number.isFinite(x.value))||[];
 if(available.length){
  const peak=available.reduce((a,b)=>a.value>b.value?a:b);
  if(peak.value>150)add('Elevated modeled air pollution',`Forecast US AQI reaches ${peak.value} at ${peak.time.replace('T',' ')} local time; review official local advisories.`,'Open-Meteo CAMS model','attention');
  else if(peak.value>100)add('Air pollution watch',`Forecast US AQI peaks at ${peak.value} in the available model period.`,'Open-Meteo CAMS model');
 }
 const days=snapshot?.weather?.daily;
 if(days){
  const temp=days.temperature_2m_max?.filter(Number.isFinite)||[];
  const rain=days.precipitation_sum?.filter(Number.isFinite)||[];
  if(temp.length&&Math.max(...temp)>=40)add('High forecast maximum temperature',`The seven-day model includes a maximum of ${Math.max(...temp)}°C. This is not an official heatwave declaration.`,'Open-Meteo daily forecast','attention');
  if(rain.length&&Math.max(...rain)>=50)add('Heavy precipitation indicator',`The seven-day model includes ${Math.max(...rain).toFixed(1)} mm precipitation on one day. This is not a flood prediction.`,'Open-Meteo daily forecast','attention');
 }
 const seasonal=snapshot?.seasonal?.monthly;
 if(seasonal){
  const i=seasonal.time?.findIndex(t=>t.slice(0,7)>new Date().toISOString().slice(0,7))??-1;
  if(i>=0&&seasonal.temperature_2m_anomaly?.[i]>=1)add('Warmer-than-model-normal outlook',`${seasonal.time[i].slice(0,7)} is projected ${seasonal.temperature_2m_anomaly[i]}°C warmer than the seasonal model baseline.`,'ECMWF SEAS5');
  if(i>=0&&seasonal.precipitation_anomaly?.[i]<=-10)add('Drier-than-model-normal outlook',`${seasonal.time[i].slice(0,7)} precipitation is ${Math.abs(seasonal.precipitation_anomaly[i])} mm below model climatology.`,'ECMWF SEAS5');
 }
 if(baseline?.stage>=90)add('Groundwater extraction pressure',`${baseline.area} reported ${baseline.stage}% extraction stage in ${baseline.year}. Historical resource assessment, not a present-day water-level measurement.`,'Central Ground Water Board',baseline.stage>=100?'attention':'watch');
 return items;
}
const stop=new Set('the a an of to in and on is are for from as with at by this that has have be new says reported report reports'.split(' '));
function tokens(r){return (r.title+' '+r.description).toLowerCase().match(/[\p{L}\p{N}]{2,}/gu)?.filter(t=>!stop.has(t))||[]}
function cosine(a,b){let dot=0,na=0,nb=0;for(const [k,v] of a){na+=v*v;dot+=v*(b.get(k)||0)}for(const v of b.values())nb+=v*v;return na&&nb?dot/Math.sqrt(na*nb):0}
/** Small unsupervised text-clustering model: TF-IDF + cosine similarity.
 * Runs locally in the browser, requires no external model or API key.
 */
export function clusterReports(reports,threshold=.25){
 const doc=reports.slice(0,500).map(r=>({r,words:tokens(r)}));
 const freq=new Map();
 for(const {words} of doc)for(const w of new Set(words))freq.set(w,(freq.get(w)||0)+1);
 const vectors=doc.map(({r,words})=>{const count=new Map();for(const w of words)count.set(w,(count.get(w)||0)+1);return {r,v:new Map([...count].map(([w,n])=>[w,(1+Math.log(n))*Math.log(1+doc.length/(freq.get(w)||1))]))}});
 const clusters=[];
 for(const {r,v} of vectors){let match=null,best=threshold;for(const c of clusters){const s=cosine(v,c.rep);if(s>=best){best=s;match=c}}if(!match){clusters.push({rep:v,reports:[r]});continue;}match.reports.push(r);}
 return clusters.map(c=>({reports:c.reports,keywords:[...c.rep.entries()].sort((a,b)=>b[1]-a[1]).slice(0,4).map(([w])=>w),sources:new Set(c.reports.map(x=>x.source?.toLowerCase())).size})).sort((a,b)=>b.reports.length-a.reports.length);
}
