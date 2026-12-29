'use strict';
function gcd(a,b){a=a<0n?-a:a;while(b){let t=a%b;a=b;b=t;}return a||1n;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);let g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
function assert(x,msg){if(!x)throw Error(msg);}
function quantile(w,t){if(!t)return [];let n=w.length,T=w.reduce((s,x)=>s+x,0),picked=new Set(),lo=0;
 for(let i=0;i<n;i++){let hi=lo+w[i];for(let j=0;j<t;j++)if(lo*t<=j*T&&j*T<hi*t)picked.add(i);lo=hi;}
 assert(picked.size<=t&&picked.size>0,'quota');return [...picked];
}
function miss(w,t){let T=w.reduce((s,x)=>s+x,0);return Q(T,t>0?t:1);}
function allocation(w,s){let dp=Array(s+1).fill(null);dp[0]={v:Q(0),t:[]};
 for(let a of w){let next=Array(s+1).fill(null);for(let b=0;b<=s;b++)if(dp[b])for(let t=0;b+t<=s;t++){let v=add(dp[b].v,Q(a,Math.max(1,t)));if(!next[b+t]||cmp(v,next[b+t].v)<0)next[b+t]={v,t:dp[b].t.concat(t)};}dp=next;}
 return dp[s];}
function balancedUniform(m,s){if(s<2)return Q(m);let a=Math.min(m,Math.floor(s/2)),t=Math.floor(s/a),b=s%a;
 return add(Q(m-a),add(Q(a-b,t),Q(b,t+1)));
}
let seed=8127654;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
function cycleControls(){let total=0,banks=0,quota=0,maxMiss=0;
 for(let n=2;n<=28;n++)for(let z=0;z<30;z++){let w=Array.from({length:n},()=>rnd(35)+1),T=w.reduce((s,x)=>s+x,0);banks++;
  for(let t=1;t<=Math.min(12,n+3);t++){let P=new Set(quantile(w,t));quota++;
   for(let i=0;i<n;i++){let m=0, hit=0;for(let j=0;j<=n;j++){if(j){let k=(i+j-1)%n;m+=w[k];if(P.has(k))hit++;}if(!hit){assert(m*t<=T,'every missed circular arc bounded');maxMiss=Math.max(maxMiss,m);}total++;}}}}
 return{banks,quota,total,maxMiss};}
function allocations(){let uniform=0,weighted=0,brute=0;
 for(let m=1;m<=10;m++)for(let s=0;s<=40;s++){let a=allocation(Array(m).fill(1),s);assert(cmp(a.v,balancedUniform(m,s))===0,'uniform exact portfolio');uniform++;}
 for(let m=1;m<=6;m++)for(let s=2;s<=16;s++)for(let z=0;z<10;z++){let w=Array.from({length:m},()=>rnd(30)+1),a=allocation(w,s),T=w.reduce((s,x)=>s+x,0),u=balancedUniform(m,s);assert(cmp(a.v,Q(u[0]*BigInt(T),u[1]*BigInt(m)))<=0,'uniform upper worst');weighted++;
  if(m<=4&&s<=10){let best=null;function rec(i,left,v){if(i===m){if(best===null||cmp(v,best)<0)best=v;brute++;return;}for(let x=0;x<=left;x++)rec(i+1,left-x,add(v,Q(w[i],Math.max(1,x))));}rec(0,s,Q(0));assert(cmp(a.v,best)===0,'DP independently brute');}}
 let two=[];for(let K=3;K<=30;K++){let v=allocation([1,1],K-1).v,ratio=Q(v[0]*BigInt(K),v[1]*2n),f=K===3?Q(9,4):K===4?Q(8,3):Q(2*Math.floor((K-1)/2)+1,Math.floor((K-1)/2));assert(cmp(ratio,f)===0,'two exact uniform formula');two.push({K,upper:ratio.join('/')});}
 return{uniform,weighted,brute,two};}
function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n);}
function layers(){let cases=[],rangeChecks=0,missChecks=0,intervalChecks=0,robustChecks=0,robustMissChecks=0,containmentChecks=0;
 for(let bank=0;bank<40;bank++){let m=2+bank%4,groups=[],w=[];
  for(let i=0;i<m;i++){let n=5+rnd(9),pts=[],weights=[];
   for(let j=0;j<n;j++){let x=BigInt(j),y=x*x; // parabola is in strict convex boundary, increasing x order
    pts.push([BigInt(17*i)+(1n+BigInt(i%2))*x+BigInt(i%3)*y,BigInt(7*i)+BigInt(i%2)*x+(2n+BigInt(i%3))*y,BigInt(3*i)+BigInt(i%3+1)*x+BigInt(i%2)*y]);weights.push(rnd(40)+1);}
   groups.push({pts,weights});w.push(weights.reduce((s,a)=>s+a,0));}
  let K=3+rnd(13),a=allocation(w,K-1),selected=groups.map((g,i)=>new Set(quantile(g.weights,a.t[i]))),F=groups.flatMap((g,i)=>g.pts.map((p,j)=>({p,i,j,w:g.weights[j],sel:selected[i].has(j)})));
  let local=0,miss=0; const actual=F.map(f=>f.p.map(x=>x+BigInt(rnd(3)-1)));
  for(let d=0;d<100;d++){let normal=Array.from({length:3},()=>BigInt(rnd(41)-20));if(normal.every(a=>a===0n))normal[0]=1n;
   let S=F.map(f=>dot(normal,f.p)),Sactual=actual.map(p=>dot(normal,p)),buf=normal.reduce((s,x)=>s+(x<0n?-x:x),0n),thresholds=[...new Set(S.map(String))].map(BigInt).sort((a,b)=>a<b?-1:a>b?1:0);thresholds.push(thresholds[0]-1n);
   for(let h of thresholds){let hits=0,mass=0,active=groups.map(g=>Array(g.pts.length).fill(false));
    for(let i=0;i<F.length;i++)if(S[i]>h){let f=F[i];mass+=f.w;if(f.sel)hits++;active[f.i][f.j]=true;}
    for(let flags of active){let transitions=0;for(let i=0;i<flags.length;i++)if(flags[i]!==flags[(i+1)%flags.length])transitions++;assert(transitions<=2,'physical halfspace cyclic interval');intervalChecks++;}
    if(!hits){assert(cmp(Q(mass),a.v)<=0,'physical missed mass');miss++;missChecks++;}
    
    let actMass=0,actHits=0,safeMass=0,strip=0,safeHits=0;
    for(let i=0;i<F.length;i++){let f=F[i],a=Sactual[i],b=S[i];
     if(a>h){actMass+=f.w;if(f.sel)actHits++;if(a<=h+2n*buf)strip+=f.w;}
     if(b>h+buf){assert(a>h,'shrunken projected side contained in actual');containmentChecks++;safeMass+=f.w;if(f.sel)safeHits++;}
     if(a>h+2n*buf){assert(b>h+buf,'deep actual point in shrunken projected side');containmentChecks++;}}
    assert(actMass<=safeMass+strip,'strip inclusion mass');robustChecks++;
    if(!actHits){assert(!safeHits&&cmp(Q(safeMass),a.v)<=0&&cmp(Q(actMass),add(a.v,Q(strip)))<=0,'robust missed mass bound');robustMissChecks++;}
    local++;rangeChecks++;}}
  cases.push({bank,m,K,weights:w,quotas:a.t,upper:a.v.join('/'),actualRanges:local,misses:miss});
 }
 // Explicit two-loop support with literal strict interior sites in R3.
 // Outer square and two vertical poles form octahedron |x|/6+|y|/6+|z|/3 <=1.
 // Inner xz diamond contains (+/-1,0,0), strictly interior of this octahedron.
 const exterior=[[6,0,0],[-6,0,0],[0,6,0],[0,-6,0],[0,0,3],[0,0,-3]],inner=[[1,0,0],[-1,0,0]];
 for(let p of inner)assert(Math.abs(p[0])+Math.abs(p[1])+2*Math.abs(p[2])<6,'strict global interior');
 return{cases,rangeChecks,missChecks,intervalChecks,robustChecks,robustMissChecks,containmentChecks,interiorControl:{outerLayer:exterior.slice(0,4),innerLayer:exterior.slice(4).concat(inner),globalInner:inner}};
}
function run(){return {cycle:cycleControls(),allocation:allocations(),geometry:layers()};}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
