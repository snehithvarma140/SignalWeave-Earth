import {cities} from '../../../lib/cities.mjs';
import {getNews} from '../../../lib/news.mjs';
export async function GET(request){
 const city=cities.find(c=>c.id===new URL(request.url).searchParams.get('city'));
 if(!city)return Response.json({error:'Unsupported city'},{status:400});
 return Response.json(await getNews(city),{headers:{'Cache-Control':'public, s-maxage=300, stale-while-revalidate=600'}});
}
