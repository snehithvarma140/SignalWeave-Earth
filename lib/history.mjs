// Thirty-day descriptive comparison, not a long-term climate trend.
export function summarizeHistory(daily){
 if(!daily?.time)return null;
 const rows=daily.time.map((date,i)=>({date,temp:daily.temperature_2m_mean?.[i],rain:daily.precipitation_sum?.[i]}));
 if(rows.length<60)return null;
 const blocks=[rows.slice(-60,-30),rows.slice(-30)];
 const stats=blocks.map(r=>{
  const temps=r.filter(x=>Number.isFinite(x.temp)), rains=r.filter(x=>Number.isFinite(x.rain));
  if(temps.length!==30||rains.length!==30)return null;
  return {start:r[0].date,end:r.at(-1).date,meanTemp:temps.reduce((n,x)=>n+x.temp,0)/30,totalRain:rains.reduce((n,x)=>n+x.rain,0),days:r};
 });
 if(stats.some(x=>!x))return null;
 return {earlier:stats[0],recent:stats[1],tempChange:stats[1].meanTemp-stats[0].meanTemp,rainChange:stats[1].totalRain-stats[0].totalRain};
}
export function nearbyDepthSummary(rows){
 const values=rows.map(x=>x.depth).filter(x=>Number.isFinite(x)&&x>=0).sort((a,b)=>a-b);
 if(!values.length)return null;
 const mid=Math.floor(values.length/2);
 return {count:values.length,min:values[0],max:values.at(-1),median:values.length%2?values[mid]:(values[mid-1]+values[mid])/2};
}
