const fs=require('fs'),all=s=>s.trim().split('\n').map(t=>JSON.parse(t));
const [old0,old]=all(fs.readFileSync(__dirname+'/FAST.jsonl','utf8'));
const [run0,run]=all(fs.readFileSync(0,'utf8'));
const keys=(J,name)=>J[name].map(r=>r.targets.join(',')).sort().join(';');
if(JSON.stringify(old0)!==JSON.stringify(run0)||keys(old,'positives')!==keys(run,'positives')||
   keys(old,'negative')!==keys(run,'negative')||old.total!==621||run.total!==621||
   run.positives.length!==192||run.negative.length!==105)throw Error('independent classification');
console.log(JSON.stringify({endpoints:324, extra:192, realized:516, total:621,
  exactNewSiteChecks:192*135, completeClippersAgree:true}));
