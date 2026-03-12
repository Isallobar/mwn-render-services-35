const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3542;
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{const r=await fetch('https://outagemap.bge.com/resources/datastatic/bge_county_data.js',{cache:'no-store'});
cache=r.ok?{data:await r.text(),source:'BGE Outage Map',_mwn_label:'BGE Power Outages'}:{urls:{bge:'https://outagemap.bge.com/',pepco:'https://www.pepco.com/Outages/CheckOutageStatus',delmarva:'https://www.delmarva.com/Outages/CheckOutageStatus'}};
lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,300000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-bge-outages',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-bge-outages on '+P));
