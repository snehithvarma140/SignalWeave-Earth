const terms='("water shortage" OR groundwater OR "air pollution" OR heatwave OR flooding OR "water crisis")';
export function newsUrl(city){
 const endpoint=new URL('https://api.gdeltproject.org/api/v2/doc/doc');
 const place=city.name==='Rajahmundry'?'(Rajahmundry OR Rajamahendravaram)':city.name;
 endpoint.search=new URLSearchParams({query:place+' '+terms,mode:'artlist',maxrecords:'40',timespan:'14d',format:'json',sort:'datedesc'});
 return endpoint;
}
function parseSeen(s){
 const m=String(s||'').match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z$/);
 if(!m)return null;
 const t=new Date(`${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}Z`);
 return Number.isFinite(+t)?t.toISOString():null;
}
export function normalizeNews(articles){
 const found=new Map();
 for(const a of Array.isArray(articles)?articles:[]){
  let u;try{u=new URL(a.url)}catch{continue;}
  if(!['https:','http:'].includes(u.protocol))continue;
  const title=String(a.title||'').trim().slice(0,160);
  const seenAt=parseSeen(a.seendate);
  if(!title||!seenAt)continue;
  u.hash='';
  if(found.has(u.href))continue;
  found.set(u.href,{title,url:u.href,source:u.hostname.replace(/^www\./,''),seenAt});
 }
 return [...found.values()].slice(0,40);
}
export async function getNews(city){
 try{
  const response=await fetch(newsUrl(city),{signal:AbortSignal.timeout(12000),next:{revalidate:3600}});
  if(!response.ok)throw Error('News index unavailable');
  const data=await response.json();
  return {status:'available',articles:normalizeNews(data.articles),source:'GDELT DOC 2.0 index',checkedAt:new Date().toISOString()};
 }catch{
  return {status:'unavailable',articles:[],message:'The public news index is temporarily unavailable. Weather and official groundwater data remain independent; submit sourced reports manually.',source:'GDELT DOC 2.0 index',checkedAt:new Date().toISOString()};
 }
}
