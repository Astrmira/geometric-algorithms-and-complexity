function truncatedEntropyDiagnostic(input,depth,cap=100000){
const {n,rows,seed}=input,counts=Array.from({length:n},()=>[0,0]);for(const row of rows)for(const[v,s]of row)counts[v][s]++;const gauge=counts.map(x=>x[0]<x[1]?0:1),R=[],C=[],H=[],rules=[];
for(let ri=0;ri<rows.length;ri++){let p=[],m=[];for(let[v,s]of rows[ri])(s===gauge[v]?p:m).push(v);if(p.length===3)R.push({p,ri});else if(p.length===2)C.push({p,h:m[0],ri});else if(p.length===1)H.push({v:p[0],t:m,ri})}
const sizes=R.map(()=>3).concat(C.map(()=>2)),G=sizes.length,def=Array.from({length:n},()=>[]);
R.forEach(({p,ri},g)=>p.forEach((v,o)=>def[v].push({v,g,o,t:[],ri})));C.forEach(({p,h,ri},j)=>p.forEach((v,o)=>def[v].push({v,g:R.length+j,o,t:[h],ri})));H.forEach(({v,t,ri})=>def[v].push({v,t,ri}));
let dep=Array.from({length:n},()=>new Set());for(let d=1;d<=depth;d++){let old=dep;dep=old.map((ss,v)=>{let a=new Set(ss);for(let r of def[v]){if(r.g!==undefined)a.add(r.g);for(let t of r.t)for(let g of old[t])a.add(g)}return a;})}
const prod=S=>S.reduce((a,i)=>a*sizes[i],1);
const owners=[],p=Array(G).fill(0);let tableQueries=0,skipped=0,maxScope=0,rawScopes=0,actualChecks=0;
function evalVar(v,d,memo){if(!d)return 0;if(memo[d][v]!==-1)return memo[d][v];let yes=evalVar(v,d-1,memo);if(!yes)for(let r of def[v])if((r.g===undefined||p[r.g]===r.o)&&r.t.every(i=>evalVar(i,d-1,memo))){yes=1;break}return memo[d][v]=yes}
function evalRow(row){const memo=Array.from({length:depth+1},()=>new Int8Array(n).fill(-1));return +row.every(([v,s])=>evalVar(v,depth,memo)!==Number(s===gauge[v]))}
function enumerate(S,callback){let idx=0;function go(i){if(i===S.length){callback(idx++);return;}let g=S[i];for(let a=0;a<sizes[g];a++){p[g]=a;go(i+1)}p[g]=0}go(0)}
function tabIndex(owner){let k=0;for(let g of owner.S)k=k*sizes[g]+p[g];return k}
for(let ri=0;ri<rows.length;ri++){let row=rows[ri],S=[...new Set(row.flatMap(([v])=>[...dep[v]]))].sort((a,b)=>a-b),m=prod(S);rawScopes=Math.max(rawScopes,S.length);if(m>cap){skipped++;continue;}let v=new Uint8Array(m);enumerate(S,k=>{v[k]=evalRow(row);tableQueries++}); // exact remove coordinates with no influence
for(let i=S.length-1;i>=0;i--){let g=S[i],T=S.filter(x=>x!==g),ok=true,w=new Uint8Array(prod(T));enumerate(T,j=>{p[g]=0;let y=v[tabIndex({S})];w[j]=y;for(let a=1;a<sizes[g];a++){p[g]=a;if(v[tabIndex({S})]!==y)ok=false;}p[g]=0;});if(ok){S=T;v=w;}}
maxScope=Math.max(maxScope,S.length);owners.push({ri,S,v});}
if(skipped) return {seed,depth,skipped,maxScope,rawScopes,tableQueries,status:"cap"};
let P=new Map();for(let o of owners)for(let i=0;i<o.S.length;i++)for(let j=i+1;j<o.S.length;j++){let k=o.S[i]*G+o.S[j];if(!P.has(k))P.set(k,[]);P.get(k).push(o)}
function diffTable(S,i,j,v){let T=S.filter(g=>g!==i&&g!==j),best=0;enumerate(T,()=>{let d=[];for(let a=0;a<sizes[i];a++){p[i]=a;d[a]=[];for(let b=0;b<sizes[j];b++){p[j]=b;d[a][b]=v[tabIndex({S})];}}p[i]=p[j]=0;for(let a=0;a<sizes[i];a++)for(let aa=a+1;aa<sizes[i];aa++)for(let b=0;b<sizes[j];b++)for(let bb=b+1;bb<sizes[j];bb++)best=Math.max(best,Math.abs(d[a][b]-d[a][bb]-d[aa][b]+d[aa][bb]));});return best}
let exactPairs=0,cappedPairs=0,aggregate=0,naive=0,sumMixed=0,pairRecords=[];
for(let [key,os] of P){let i=Math.floor(key/G),j=key%G,S=[...new Set(os.flatMap(o=>o.S))].sort((a,b)=>a-b),m=prod(S),upper=os.reduce((a,o)=>a+diffTable(o.S,i,j,o.v),0),v=upper;
if(m<=cap){let f=new Int16Array(m);enumerate(S,k=>{f[k]=os.reduce((a,o)=>a+o.v[tabIndex(o)],0)});v=diffTable(S,i,j,f);exactPairs++;}else cappedPairs++;if(v>upper)throw Error("aggregate");let w=Math.sqrt(Math.log(sizes[i])*Math.log(sizes[j]));aggregate+=v*w/(2*rows.length);naive+=upper*w/(2*rows.length);sumMixed+=v;pairRecords.push([i,j,os.length,S.length,m,v,upper]);}
let uniform=owners.reduce((a,o)=>a+o.v.reduce((s,z)=>s+z,0)/o.v.length,0)/rows.length;
// Exact source policy replay: compute synchronous depth and compare all local tables.
let sd=(seed^0x1fdea9b4^depth)>>>0;function rand(m){sd^=sd<<13;sd^=sd>>>17;sd^=sd<<5;return(sd>>>0)%m}
function actual(pol){let x=new Uint8Array(n);for(let d=0;d<depth;d++){let y=x.slice();for(let v=0;v<n;v++)for(let r of def[v])if((r.g===undefined||pol[r.g]===r.o)&&r.t.every(i=>x[i]))y[v]=1;x=y}return rows.map(row=>{actualChecks++;return +row.every(([v,s])=>x[v]!==Number(s===gauge[v]))})}
let hist=[],min=Infinity;for(let t=0;t<128;t++){let pol=sizes.map(rand),bad=actual(pol);for(let g=0;g<G;g++)p[g]=pol[g];for(let o of owners)if(o.v[tabIndex(o)]!==bad[o.ri])throw Error("local table");let q=bad.reduce((a,b)=>a+b,0);hist.push(q);min=Math.min(min,q);}
// Deterministic simple uniform conditional expectation over local tables.
let assigned=Array(G).fill(-1);function avg(o){let z=0,c=0;function go(i){if(i===o.S.length){z+=o.v[tabIndex(o)];c++;return}let g=o.S[i];if(assigned[g]>=0){p[g]=assigned[g];go(i+1)}else for(let a=0;a<sizes[g];a++){p[g]=a;go(i+1);}p[g]=0}go(0);return z/c}
for(let g=0;g<G;g++){let best=Infinity,arg=0;for(let a=0;a<sizes[g];a++){assigned[g]=a;let u=owners.filter(o=>o.S.includes(g)).reduce((x,o)=>x+avg(o),0);if(u<best-1e-12){best=u;arg=a}}assigned[g]=arg}
let q=actual(assigned).reduce((a,b)=>a+b,0);if(q>uniform*rows.length+1e-7)throw Error("CE");return {seed,depth,groups:G,maxScope,rawScopes,tableQueries,exactPairs,cappedPairs,aggregateEntropyBudgetUpper:aggregate,naiveEntropyBudgetUpper:naive,uniformBadFraction:uniform,conditionalExpectationQ:q,randomMinQ:min,randomMeanQ:hist.reduce((a,b)=>a+b,0)/hist.length,actualChecks,policy:assigned,pairRecords};}
function source(n,seed,mode){let sd=seed>>>0;function rand(m){sd^=sd<<13;sd^=sd>>>17;sd^=sd<<5;return(sd>>>0)%m}function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
let truth=Array.from({length:n},(_,i)=>mode===0?1:mode===1?i%2:rand(2)),m=5*n/3,stubs=[];for(let i=0;i<n;i++)for(let a=0;a<5;a++)stubs.push([i,a<2?1:0]);
for(let attempt=1;attempt<=4000;attempt++){let tr=shuffle(stubs.filter(([v,s])=>truth[v]===s).slice()),fa=shuffle(stubs.filter(([v,s])=>truth[v]!==s).slice()),rows=Array.from({length:m},()=>[tr.pop()]);let rest=shuffle(tr.concat(fa));for(let i=0;i<m;i++)rows[i].push(rest[2*i],rest[2*i+1]);let seen=new Set(),ok=true;for(let row of rows){let v=row.map(x=>x[0]);if(new Set(v).size!==3){ok=false;break;}let k=v.sort((a,b)=>a-b).join(",");if(seen.has(k)){ok=false;break;}seen.add(k)}if(!ok)continue;let d=Array.from({length:n},(_,i)=>i);function find(i){while(d[i]!==i)i=d[i];return i}for(let row of rows)for(let j=1;j<3;j++)d[find(row[j][0])]=find(row[0][0]);if(new Set(d.map((_,i)=>find(i))).size!==1)continue;return {n,seed,mode,truth,rows,attempt};}
return null;}
let out=[];for(let n of [24,48,96])for(let mode of [0,1,2])for(let rep=0;rep<3;rep++){let seed=20261229+n*100+mode*10+rep,a=source(n,seed,mode);if(!a)out.push({n,seed,mode,status:"generation cap"});else out.push({source:a,result:truncatedEntropyDiagnostic(a,1,100000)})}console.log(JSON.stringify(out,null,2));
