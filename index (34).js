const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3544;
const EBIRD='f6h98cvm1tsc';
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{const r=await fetch('https://api.ebird.org/v2/data/obs/L109516/recent?back=14',{headers:{'X-eBirdApiToken':EBIRD},cache:'no-store'});
cache=r.ok?{observations:await r.json(),center:'https://www.usgs.gov/centers/eesc',_mwn_label:'Patuxent Wildlife Research Center eBird'}:{};
lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,3600000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-patuxent-bird-data',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-patuxent-bird-data on '+P));
