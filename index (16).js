const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3539;
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{const r=await fetch('https://ssd-api.jpl.nasa.gov/sentry.api?all=1',{cache:'no-store'});
if(!r.ok)throw new Error(r.status);cache=await r.json();lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,86400000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-nasa-scout-sentry',lastFetch:lf,fetchCount:fc,errorCount:ec,note:'Asteroid impact probability table'}));
a.listen(P,()=>console.log('mwn-nasa-scout-sentry on '+P));
