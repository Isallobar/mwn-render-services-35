const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3552;
const EBIRD='f6h98cvm1tsc';
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{const r=await fetch('https://api.ebird.org/v2/product/lists/US-MD?maxResults=10',{headers:{'X-eBirdApiToken':EBIRD},cache:'no-store'});
cache=r.ok?await r.json():[];lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,1800000);
a.get('/',(q,r)=>r.json(cache||[]));a.get('/status',(q,r)=>r.json({service:'mwn-ebird-checklist-feed',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-ebird-checklist-feed on '+P));
