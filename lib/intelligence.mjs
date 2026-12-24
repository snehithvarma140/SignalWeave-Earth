/** Transparent, deterministic signal analysis; not a trained forecast model. */
const DAY = 86400000;
const themes = {
  water: /\b(water|groundwater|borewell|reservoir|drought|recharge|shortage)\b/i,
  air: /\b(aqi|pollution|smog|pm2\.5|particulate|dust|smoke)\b/i,
  heat: /\b(heat|temperature|heatwave|hot|humidity)\b/i,
  flood: /\b(flood|rainfall|rain|inundation|waterlogging)\b/i
};
export function normalizeReport(report) {
  const title = String(report.title || '').trim().slice(0, 160);
  const description = String(report.description || '').trim().slice(0, 1200);
  const city = String(report.city || '').trim().toLowerCase();
  const source = String(report.source || '').trim().slice(0, 180);
  const timestamp = new Date(report.timestamp);
  if (!title || !description || !city || !source || !Number.isFinite(+timestamp)) {
    throw new Error('Title, description, city, source and valid date are required.');
  }
  const text = title + ' ' + description;
  const theme = Object.keys(themes).filter(k => themes[k].test(text));
  return {title, description, city, source, timestamp: timestamp.toISOString(), theme: theme.length ? theme : ['other']};
}
export function analyzeReports(reports, now = new Date()) {
  const unique = new Map();
  for (const input of reports) {
    try {
      const r = normalizeReport(input);
      if (+new Date(r.timestamp) <= +now) {
        const key = [r.city,r.source.toLowerCase(),r.title.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(),r.timestamp.slice(0,10)].join('|');
        unique.set(key,r);
      }
    } catch { /* Ignore invalid documents; caller should validate submissions. */ }
  }
  const groups=new Map();
  for(const r of unique.values()) for(const theme of r.theme){
    const key=r.city+'|'+theme;
    if(!groups.has(key)) groups.set(key,{city:r.city,theme,recent:[],previous:[]});
    const item=groups.get(key),age=(+now-+new Date(r.timestamp))/DAY;
    if(age<7) item.recent.push(r); else if(age<14) item.previous.push(r);
  }
  return [...groups.values()].map(g=>{
    const independentSources=new Set(g.recent.map(x=>x.source.toLowerCase())).size;
    const delta=g.recent.length-g.previous.length;
    const score=Math.min(100,Math.max(0,delta*12+independentSources*10));
    const status=g.recent.length>=3&&independentSources>=2&&delta>=2?'rising':g.recent.length?'monitor':'historical';
    return {...g,independentSources,score,status,delta,
      explanation:`${g.recent.length} reports in the latest seven days versus ${g.previous.length} in the preceding seven days; ${independentSources} distinct named sources. This is an attention indicator, not a probability of crisis.`};
  }).sort((a,b)=>b.score-a.score);
}
/** Illustrative annual accounting scenario, not a physical groundwater model. */
export function waterScenario({recharge,extraction,change=0,years=5}) {
  if(![recharge,extraction,change,years].every(Number.isFinite)||recharge<=0||extraction<0||change<=-100||change>100||years<1||years>30||!Number.isInteger(years))throw new Error('Invalid scenario inputs.');
  let deficit=0;
  const trajectory=[];
  for (let i=0;i<years;i++) {
    const demand=extraction*Math.pow(1+change/100,i);
    const balance=recharge-demand;
    deficit+=Math.max(0,-balance);
    trajectory.push({year:i+1,recharge,extraction:demand,stressRatio:demand/recharge*100,annualBalance:balance,cumulativeDeficit:deficit});
  }
  return {trajectory,disclaimer:'Scenario uses supplied annual values in consistent volume units. Cumulative deficit is not aquifer storage or a measured groundwater decline.'};
}
