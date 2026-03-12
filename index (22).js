const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3550;
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{const r=await fetch('https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?begin_date=20240101&end_date=20241231&station=8574680&product=monthly_mean&datum=MSL&time_zone=lst_ldt&units=english&format=json',{cache:'no-store'});
cache=r.ok?{baltimore_msl:await r.json(),trend:'https://tidesandcurrents.noaa.gov/sltrends/sltrends_station.shtml?id=8574680',_mwn_label:'NOAA Sea Level Trend Baltimore'}:{};
lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,86400000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-noaa-sea-level',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-noaa-sea-level on '+P));
