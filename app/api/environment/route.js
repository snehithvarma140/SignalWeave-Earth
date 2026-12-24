import {cities} from '../../../lib/cities.mjs';
import {getEnvironment} from '../../../lib/environment.mjs';
export async function GET(request){
 const id=new URL(request.url).searchParams.get('city')||'hyderabad';
 const city=cities.find(c=>c.id===id);
 if(!city)return Response.json({error:'Unsupported city'},{status:400});
 return Response.json(await getEnvironment(city),{headers:{'Cache-Control':'public, s-maxage=300, stale-while-revalidate=600'}});
}
