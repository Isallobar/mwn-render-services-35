const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3556;
const OM_KEY=process.env.OM_KEY||require('fs').readFileSync('/opt/mwn/.om-key','utf8').trim();
let cache={},lf=null,fc=0,ec=0;
const AI_MODELS=['gfs_graphcast025','ecmwf_aifs025'];
async function poll(){try{for(const m of AI_MODELS){try{
const url=`https://customer-api.open-meteo.com/v1/forecast?apikey=${OM_KEY}&latitude=39.29&longitude=-76.61&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch&timezone=America/New_York&forecast_days=10&models=${m}`;
const r=await fetch(url,{cache:'no-store'});if(r.ok)cache[m]=await r.json();}catch(e){}}
lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,3600000);
a.get('/',(q,r)=>r.json(cache));a.get('/status',(q,r)=>r.json({service:'mwn-om-graphcast-aifs',lastFetch:lf,fetchCount:fc,errorCount:ec,models:Object.keys(cache)}));
a.listen(P,()=>console.log('mwn-om-graphcast-aifs on '+P));
