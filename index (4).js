const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3541;
cache={datasets:{air_quality:'https://mde.maryland.gov/programs/Air/AirQualityMonitoring/Pages/index.aspx',water_quality:'https://mde.maryland.gov/programs/Water/TMDL/DataCenter/Pages/index.aspx',wastewater:'https://mde.maryland.gov/programs/Water/compliance/Pages/index.aspx',brownfields:'https://mde.maryland.gov/programs/LAND/MarylandBrownfieldVCP/Pages/index.aspx'},_mwn_label:'MD Dept of Environment'};
a.get('/',(q,r)=>r.json(cache));a.get('/status',(q,r)=>r.json({service:'mwn-md-env-monitoring',status:'ok'}));
a.listen(P,()=>console.log('mwn-md-env-monitoring on '+P));
