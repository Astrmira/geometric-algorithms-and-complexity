const fs=require('fs'),crypto=require('crypto'),read=n=>JSON.parse(fs.readFileSync(n,'utf8'));const hash=s=>crypto.createHash('sha256').update(s,'utf8').digest('hex');const meta=read('chart5-meta.json'),A=Array.from({length:15},(_,i)=>read('shard-'+(300*i)+'.json')).flat();if(A.length!==4368)throw Error(A.length);if(hash(JSON.stringify(A))!==meta.hash)throw Error('full wall digest');
let best={min:13,total:221,p:16,baseline:true},stats={chart:5,walls:A.length,nonempty:0,states:0,events:0,ties:0,changed:0};
for(let [i,r] of A.entries())if(!r.empty){stats.nonempty++;for(let k of ['states','events','ties','changed'])stats[k]+=r[k];if(r.best.min<best.min||r.best.min===best.min&&r.best.total<best.total)best={...r.best,wall:r.wall,ids:r.ids,mode:r.mode,index:i};}
if(JSON.stringify(stats)!==JSON.stringify(meta.stats)||JSON.stringify(best)!==JSON.stringify(meta.best))throw Error('full stats');
let J=fs.readFileSync('joint.js','utf8');J=J.slice(0,J.lastIndexOf("\nconst fs=require('fs')"));const code=J+['pole.js','metric.js','metric-audit.js','plane.js','plane-audit.js','census.js'].map(n=>fs.readFileSync(n,'utf8')).join('\n'),P=read('seed.json').P;
const census=new Function('P',code+`{let B=capSweepBank(17),c=chartDeterminants(P,5,B),rows=planeMetricRows(B,c),W=metricWalls(rows);return arrangementCensus(B,rows,W);}`)(P);
if(JSON.stringify(census)!==JSON.stringify(read('chart5-census.json'))||census.side!==stats.states)throw Error('census');
console.log(JSON.stringify({stats,best,census,digest:hash(JSON.stringify(A)),root:'ALL CHART5 RECORDS AND CENSUS MATCH'}));
