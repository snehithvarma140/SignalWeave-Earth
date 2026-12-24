const API={
weather:'https://api.open-meteo.com/v1/forecast',
air:'https://air-quality-api.open-meteo.com/v1/air-quality',
seasonal:'https://seasonal-api.open-meteo.com/v1/seasonal',
history:'https://archive-api.open-meteo.com/v1/archive'
};
export function dataUrls(city){
 const base={latitude:city.lat,longitude:city.lon,timezone:'Asia/Kolkata'};
 const weather=new URL(API.weather);
 weather.search=new URLSearchParams({...base,current:'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m',daily:'temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,weather_code',forecast_days:7});
 const air=new URL(API.air);
 air.search=new URLSearchParams({...base,current:'us_aqi,pm2_5,pm10',hourly:'us_aqi,pm2_5,pm10',forecast_days:5});
 const seasonal=new URL(API.seasonal);seasonal.search=new URLSearchParams({latitude:city.lat,longitude:city.lon,monthly:'temperature_2m_mean,temperature_2m_anomaly,precipitation_mean,precipitation_anomaly',models:'ecmwf_seas5'});
 // Use a one-week delay to allow ERA5 reanalysis publication.
 const now=new Date();const end=new Date(+now-7*86400000).toISOString().slice(0,10),start=new Date(+now-66*86400000).toISOString().slice(0,10);
 const history=new URL(API.history);history.search=new URLSearchParams({...base,start_date:start,end_date:end,daily:'temperature_2m_mean,precipitation_sum',models:'era5'});
 return {weather,air,seasonal,history};
}
async function fetchData(url){
 const response=await fetch(url,{signal:AbortSignal.timeout(10000),next:{revalidate:900}});
 if(!response.ok)throw new Error('Provider returned '+response.status);
 const data=await response.json();
 if(data.error)throw new Error('Data provider rejected request');
 return data;
}
export async function getEnvironment(city){
 const urls=dataUrls(city), results=await Promise.allSettled([fetchData(urls.weather),fetchData(urls.air),fetchData(urls.seasonal),fetchData(urls.history)]);
 return {city,updatedAt:new Date().toISOString(),weather:results[0].status==='fulfilled'?results[0].value:null,air:results[1].status==='fulfilled'?results[1].value:null,
 seasonal:results[2].status==='fulfilled'?results[2].value:null,
 history:results[3].status==='fulfilled'?results[3].value:null,
 sources:{history:'ERA5 historical reanalysis via Open-Meteo; 60 dated days',seasonal:'ECMWF SEAS5 via Open-Meteo; monthly ensemble outlook, not daily weather',weather:'Open-Meteo weather forecasts',air:'Open-Meteo CAMS modeled air quality (US AQI, not CPCB station AQI)'},
 issues:results.flatMap((r,i)=>r.status==='rejected'?[['Weather provider temporarily unavailable.','Air quality provider temporarily unavailable.','Seasonal outlook temporarily unavailable.','Historical weather temporarily unavailable.'][i]]:[])};
}
