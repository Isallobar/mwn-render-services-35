const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3543;
cache={feeds:{respiratory:'https://health.maryland.gov/phpa/Pages/Respiratory-Disease-Surveillance.aspx',heat_illness:'https://health.maryland.gov/phpa/OEHFP/EH/Pages/Heat.aspx',co_poisoning:'https://health.maryland.gov/phpa/OEHFP/EH/Pages/Carbon-Monoxide.aspx',syndromic:'https://health.maryland.gov/phpa/Pages/tracking.aspx'},_mwn_label:'MD Health Surveillance'};
a.get('/',(q,r)=>r.json(cache));a.get('/status',(q,r)=>r.json({service:'mwn-md-health-surveillance',status:'ok'}));
a.listen(P,()=>console.log('mwn-md-health-surveillance on '+P));
