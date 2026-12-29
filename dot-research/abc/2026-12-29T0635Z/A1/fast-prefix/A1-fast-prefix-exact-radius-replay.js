"use strict";
let strictScalar=false;
// Node, deterministic exhaustive order-type oracle vs widest-label algorithm.
const must=(p,m)=>{if(!p)throw Error(m)};let seed=924613;function rng(k){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return (seed>>>8)%k}
function grid(L,U,prio){const n=L.length,m=n+1,ends=[...new Set([...L,...U])].sort((a,b)=>a-b),rank=x=>m*ends.indexOf(x);
 return {B:m,l:L.map((x,i)=>m*rank(x)+prio[i]),u:U.map((x,i)=>m*rank(x)+prio[i])}}
function run(G,r,s,B=1){const out=[s];let v=s;for(;;){let a=v;for(const u of G[v])if(r[u]<r[a])a=u;if(a===v||(strictScalar&&Math.floor(r[a]/B)===Math.floor(r[v]/B)))break;out.push(a);v=a}return out}
function widest(G,L,U,prio,s,X,custom){
 const n=G.length,{B,l,u}=custom||grid(L,U,prio),D=Array(n).fill(-1),par=Array(n).fill(-1),done=Array(n).fill(false),reachable=Array(n).fill(false);
 const neighbors=G.map((adj,i)=>[...adj,i]);
 if(!X.has(s))D[s]=u[s];
 for(;;){let a=-1;for(let i=0;i<n;i++)if(!done[i]&&D[i]>=0&&(a<0||D[i]>D[a]))a=i;if(a<0)break;done[a]=true;
  const order=neighbors[a].slice().sort((i,j)=>u[i]-u[j]);for(const b of G[a])if(!X.has(b)&&!done[b]){
   const com=order[0]===b?u[order[1]]:u[order[0]],cap=Math.min(com,strictScalar?B*Math.floor(D[a]/B):D[a])-1;
   let lab=Math.min(u[b],prio[b]+B*Math.floor((cap-prio[b])/B));
   if(lab>=l[b]&&lab>D[b]){D[b]=lab;par[b]=a}
  }
 }
 for(let t=0;t<n;t++)if(D[t]>=0&&G[t].every(j=>strictScalar?Math.floor(l[t]/B)<=Math.floor(u[j]/B):l[t]<u[j])){
   reachable[t]=true;const assignment=u.slice(),path=[];for(let v=t;v>=0;v=par[v]){path.push(v);assignment[v]=D[v]}assignment[t]=l[t];
   const tr=run(G,assignment,s,B);must(tr.at(-1)===t&&!tr.some(i=>X.has(i)),"constructed assignment");must(tr.every(i=>path.includes(i)),"off-walk terminal proof");
 }
 return reachable
}
function permutations(n,callback){let a=Array.from({length:n},(_,i)=>i);function f(j){if(j===n)return callback(a);for(let k=j;k<n;k++){[a[k],a[j]]=[a[j],a[k]];f(j+1);[a[k],a[j]]=[a[j],a[k]]}}f(0)}
function compatible(p,L,U,z){let whole=-Infinity,eps=0,prev=-1;for(let i of p){if(prev>=0&&z[prev]>z[i])eps++;if(L[i]>whole){whole=L[i];eps=0}if(whole>U[i]||whole===U[i]&&eps)return false;prev=i}return true}
const data={banks:0,permutationChecks:0,realizableRankings:0,actualGreedyTrajectories:0,avoidanceComparisons:0,certifiedReachableTriples:0,certifiedImpossibleTriples:0,diamondCases:0,diamondPolicies:0};
for(let item=0;item<100;item++){
 const n=3+item%5,G=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>j).filter(j=>i!==j&&rng(4)<2)),L=G.map(()=>rng(6)-3),U=L.map(l=>l+rng(5)),prio=Array.from({length:n},(_,i)=>i);for(let j=n-1;j>0;j--){const k=rng(j+1);[prio[j],prio[k]]=[prio[k],prio[j]]}
 const sets=[new Set(),...G.map((_,i)=>new Set([i])),new Set([0,n-1])],truth=sets.map(()=>G.map(()=>Array(n).fill(false)));data.banks++;
 permutations(n,P=>{data.permutationChecks++;if(!compatible(P,L,U,prio))return;data.realizableRankings++;
  let r=Array(n);P.forEach((v,j)=>r[v]=j);for(let s=0;s<n;s++){let path=run(G,r,s);data.actualGreedyTrajectories++;for(let ix=0;ix<sets.length;ix++)if(!path.some(i=>sets[ix].has(i)))truth[ix][s][path.at(-1)]=true}
 });
 for(let ix=0;ix<sets.length;ix++)for(let s=0;s<n;s++){const ret=widest(G,L,U,prio,s,sets[ix]);for(let t=0;t<n;t++){must(ret[t]===truth[ix][s][t],"independent enumeration");data.avoidanceComparisons++;ret[t]?data.certifiedReachableTriples++:data.certifiedImpossibleTriples++}}
}
// Integer-scaled two-lane diamond graph: 10 times coordinates; scores in squared coordinates.
// Centers at (20i,0); lobes (20i+10,1),(20i+10,-2); noise intervals +/-6.
for(let h=1;h<=12;h++){const n=3*h+1,G=Array.from({length:n},()=>[]),pos=[],edge=(a,b)=>{G[a].push(b);G[b].push(a)};for(let i=0;i<=h;i++)pos[3*i]=[20*i,0];
 for(let i=0;i<h;i++){const a=3*i,b=a+1,c=a+2,d=a+3;pos[b]=[20*i+10,1];pos[c]=[20*i+10,-2];edge(a,b);edge(a,c);edge(b,d);edge(c,d);edge(b,c)}
 const d2=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2;for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t)must(G[s].some(v=>d2(pos[v],pos[t])<d2(pos[s],pos[t])),"strict navigation");
 const d=pos.map(p=>d2(p,pos[n-1])),L=d.map(x=>Math.max(0,x-6)),U=d.map(x=>x+6),prio=d.map((_,i)=>i),ans=widest(G,L,U,prio,0,new Set());must(ans.every((x,j)=>x===(j===n-1)),"robust unique terminal");
 for(let mask=0;mask<1<<h;mask++){const a=d.slice();for(let i=0;i<h;i++){a[3*i+1]+=(mask>>i&1)?4:-4;a[3*i+2]+=(mask>>i&1)?-4:4}const tr=run(G,a,0);must(tr.at(-1)===n-1&&tr.length===2*h+1,"diamond");for(let i=0;i<h;i++)must(tr[2*i+1]===3*i+1+(mask>>i&1),"all patterns");data.diamondPolicies++}data.diamondCases++;
}

function conditional(G,L,U,z,P,X){
 const n=G.length,base=grid(L,U,z),{B}=base,out=Array(n).fill(false),inside=new Set(P);
 if(inside.size<P.length||P.some((v,i)=>i<P.length-1&&!G[v].includes(P[i+1])))return out;
 for(let i=0;i<P.length;i++)for(let j=i+2;j<P.length;j++)if(G[P[i]].includes(P[j]))return out;
 const last=P.at(-1),ceilAfter=(v,a)=>z[v]+B*(Math.floor((a-z[v])/B)+1);
 for(let alpha=base.l[last];alpha<=base.u[last];alpha+=B){
  let l=base.l.slice(),u=base.u.slice(),q=P.map(()=>0),k=q.length-1;q[k]=alpha;
  for(let i=k-1;i>=0;i--)q[i]=Math.max(l[P[i]],ceilAfter(P[i],q[i+1]));if(P.some((v,i)=>q[i]>u[v]))continue;
  for(let i=0;i<k;i++)for(const v of G[P[i]])if(!inside.has(v))l[v]=Math.max(l[v],ceilAfter(v,q[i+1]));
  if(l.some((x,v)=>x>u[v]))continue;for(let i=0;i<=k;i++)l[P[i]]=u[P[i]]=q[i];
  const got=widest(G,L,U,z,last,X,{B,l,u});got.forEach((v,t)=>{if(v)out[t]=true})
 }return out
}
function canonical(G,L,U,z,P,X){
 const n=G.length,base=grid(L,U,z),{B}=base,ans=Array(n).fill(false),idx=Array(n).fill(-1),l=base.l.slice(),u=base.u.slice();
 for(let i=0;i<P.length;i++){if(idx[P[i]]>=0)return ans;idx[P[i]]=i}
 let mx=u[P[0]];
 for(let i=0;i+1<P.length;i++){
  const a=P[i],b=P[i+1];if(!G[a].includes(b))return ans;
  let cap=(strictScalar?B*Math.floor(mx/B):mx)-1;
  for(const w of G[a]){
   if(idx[w]>i+1)return ans;
   if(idx[w]<0){l[w]=u[w];cap=Math.min(cap,u[w]-1)}
  }
  l[a]=u[a]=mx;mx=Math.min(u[b],z[b]+B*Math.floor((cap-z[b])/B));
  if(mx<l[b])return ans;
 }
 u[P.at(-1)]=mx;
 return widest(G,L,U,z,P.at(-1),X,{B,l,u})
}
data.fastPrefixAgreements=0;data.prefixBanks=0;data.prefixAvoidanceComparisons=0;data.prefixPositive=0;
for(let k=0;k<40;k++){
 const n=4+k%3,G=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>j).filter(j=>i!==j&&rng(3)>0)),L=G.map(()=>rng(4)),U=L.map(x=>x+rng(4)),z=G.map((_,i)=>i);
 for(let j=n-1;j>0;j--){let k=rng(j+1);[z[k],z[j]]=[z[j],z[k]]}
 const ss=[new Set(),new Set([n-1])],cases=new Map();
 function add(P){const key=P.join(",");if(!cases.has(key))cases.set(key,{P,yes:ss.map(()=>Array(n).fill(false))});return cases.get(key)}
 for(const u of G[0]){add([0,u]);for(const v of G[u])if(v!==0)add([0,u,v])}
 for(let j=0;j<12;j++){let p=[0];for(let h=0;h<4;h++){let i=p.at(-1),a=G[i].filter(i=>!p.includes(i));if(!a.length)break;p.push(a[rng(a.length)]);add([...p])}}
 permutations(n,P=>{if(!compatible(P,L,U,z))return;let r=Array(n);P.forEach((v,i)=>r[v]=i);let p=run(G,r,0);for(let h=2;h<=p.length;h++){
  const obj=add(p.slice(0,h));ss.forEach((X,j)=>{if(!p.slice(h-1).some(v=>X.has(v)))obj.yes[j][p.at(-1)]=true})
 }});
 for(const {P,yes} of cases.values())ss.forEach((X,j)=>{const actual=conditional(G,L,U,z,P,X),fast=canonical(G,L,U,z,P,X);must(actual.every((v,t)=>v===fast[t]),"one-pass canonical");data.fastPrefixAgreements+=n;
  actual.forEach((v,t)=>{must(v===yes[j][t],"conditional prefix");data.prefixAvoidanceComparisons++;if(v)data.prefixPositive++})
 });data.prefixBanks++
}


// Independent ground truth with ties in true scalar scores and strict descent at self.
// Endpoints on a small grid; enumerate all weak orders (site -> rank) and test exact real box feasibility.
data.weakBanks=0;data.weakOrderMaps=0;data.weakRealizable=0;data.weakUncondChecks=0;data.weakPrefixChecks=0;
function realizableWeak(r,L,U){const levels=[...new Set(r)].sort((a,b)=>a-b);let ld=-Infinity,ep=0;for(const lv of levels){const S=r.map((x,j)=>x===lv?j:-1).filter(j=>j>=0);const l=Math.max(...S.map(j=>L[j])),u=Math.min(...S.map(j=>U[j]));ep++;if(l>ld){ld=l;ep=0}if(ld>u||ld===u&&ep)return false}return true}
strictScalar=true;
for(let item=0;item<48;item++){
 const n=3+item%3,B=n+1,G=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>j).filter(j=>i!==j&&rng(5)>1)),L=G.map(()=>rng(3)),U=L.map(x=>x+rng(3)),z=G.map((_,i)=>i);
 for(let i=n-1;i>0;i--){let j=rng(i+1);[z[i],z[j]]=[z[j],z[i]]}
 const ss=[new Set(),new Set([n-1])],truth=ss.map(()=>G.map(()=>Array(n).fill(false))),cases=new Map();
 function add(P){const k=P.join(",");if(!cases.has(k))cases.set(k,{P,yes:ss.map(()=>Array(n).fill(false))});return cases.get(k)}
 function specs(P){if(P.length>=2)add(P);if(P.length>=4)return;for(let u of G[P.at(-1)])if(!P.includes(u))specs(P.concat(u))}specs([0]);
 for(let code=0;code<n**n;code++){let b=code,vals=Array.from({length:n},()=>{const v=b%n;b=(b-v)/n;return v});data.weakOrderMaps++;
  let distinct=new Set(vals);if(Math.max(...vals)+1!==distinct.size||!realizableWeak(vals,L,U))continue;data.weakRealizable++;
  const r=vals.map((x,j)=>B*x+z[j]);for(let s=0;s<n;s++){const p=run(G,r,s,B);ss.forEach((X,j)=>{if(!p.some(i=>X.has(i)))truth[j][s][p.at(-1)]=true});
   if(s===0)for(let h=2;h<=Math.min(4,p.length);h++){const obj=add(p.slice(0,h));ss.forEach((X,j)=>{if(!p.slice(h-1).some(i=>X.has(i)))obj.yes[j][p.at(-1)]=true})}
  }
 }
 for(let j=0;j<ss.length;j++)for(let s=0;s<n;s++){const ret=widest(G,L,U,z,s,ss[j]);ret.forEach((v,t)=>{must(v===truth[j][s][t],"all weak orders, strict-scalar");data.weakUncondChecks++})}
 for(const {P,yes} of cases.values())ss.forEach((X,j)=>{const ret=canonical(G,L,U,z,P,X);ret.forEach((v,t)=>{must(v===yes[j][t],"all weak conditioned");data.weakPrefixChecks++})});data.weakBanks++
}


function critical(G,d,z,P,X,t){
 const n=d.length,a=d.slice().sort((a,b)=>a-b),rows=Array.from({length:n},(_,i)=>[i,i+1,n]);rows.push([-1,0,1]);let best=Infinity;
 function val(i,j){return i===-1?0:a[j]-a[i]}
 function test(q,right){const L=d.map(v=>4*(2*v-q)-(right?1:0)),U=d.map(v=>4*(2*v+q)+(right?1:0));return canonical(G,L,U,z,P,X)[t]}
 for(;;){
  const w=rows.filter(([i,l,h])=>l<h).map(([i,l,h])=>[val(i,Math.floor((l+h-1)/2)),h-l]).sort((p,q)=>p[0]-q[0]);
  if(!w.length)break;const total=w.reduce((s,p)=>s+p[1],0);let sum=0,q;for(const p of w){sum+=p[1];if(2*sum>=total){q=p[0];break}}
  const yes=test(q,true);if(yes)best=Math.min(best,q);for(const row of rows){let[i,l,h]=row;while(l<h){let j=(l+h)>>1,v=val(i,j);if(yes?v<q:v<=q)l=j+1;else h=j}if(yes)row[2]=l;else row[1]=l}
 }
 return [best,best<Infinity&&test(best,false)]
}
data.radiusBanks=0;data.radiusChecks=0;data.radiusPositiveUnattained=0;data.radiusPositiveAttained=0;data.radiusZero=0;data.radiusImpossible=0;data.radiusWeakMaps=0;
for(let item=0;item<40;item++){
 const n=3+item%4,B=n+1,G=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>j).filter(j=>i!==j&&rng(4)<2)),d=G.map(()=>rng(11)),z=G.map((_,i)=>i);
 for(let i=n-1;i>0;i--){let j=rng(i+1);[z[i],z[j]]=[z[j],z[i]]}
 const ps=[[0],...G[0].map(i=>[0,i])];for(const i of G[0])for(const j of G[i])if(j!==0)ps.push([0,i,j]);const xsets=[new Set(),new Set([n-1])];
 const cases=[];for(let pi=0;pi<ps.length;pi++)for(const X of xsets)for(let t=0;t<n;t++)cases.push({P:ps[pi],X,t,best:Infinity,attain:false});
 strictScalar=item%2===1;
 for(let code=0;code<n**n;code++){
  let c=code,ord=Array.from({length:n},()=>{const x=c%n;c=(c-x)/n;return x});data.radiusWeakMaps++;
  if(Math.max(...ord)+1!==new Set(ord).size)continue;
  const path=run(G,ord.map((v,i)=>v*B+z[i]),0,B);let lower=0;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(ord[i]<=ord[j])lower=Math.max(lower,d[i]-d[j]);
  let attained=true;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(ord[i]<ord[j]&&d[i]-d[j]===lower)attained=false;
  for(const e of cases)if(path.at(-1)===e.t&&e.P.every((v,j)=>path[j]===v)&&!path.slice(e.P.length-1).some(v=>e.X.has(v))){
   if(lower<e.best){e.best=lower;e.attain=attained}else if(lower===e.best)e.attain||=attained
  }
 }
 for(const e of cases){const [g,eq]=critical(G,d,z,e.P,e.X,e.t);must(g===e.best&&eq===e.attain,"exact critical radius and endpoint");
  data.radiusChecks++;if(g===Infinity)data.radiusImpossible++;else if(g===0)data.radiusZero++;else if(eq)data.radiusPositiveAttained++;else data.radiusPositiveUnattained++
 }data.radiusBanks++;
}

console.log(JSON.stringify(data,null,2));