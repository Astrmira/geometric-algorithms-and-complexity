"use strict";
// Node, deterministic exhaustive order-type oracle vs widest-label algorithm.
const must=(p,m)=>{if(!p)throw Error(m)};let seed=924613;function rng(k){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return (seed>>>8)%k}
function grid(L,U,prio){const n=L.length,m=n+1,ends=[...new Set([...L,...U])].sort((a,b)=>a-b),rank=x=>m*ends.indexOf(x);
 return {B:m,l:L.map((x,i)=>m*rank(x)+prio[i]),u:U.map((x,i)=>m*rank(x)+prio[i])}}
function run(G,r,s){const out=[s];let v=s;for(;;){let a=v;for(const u of G[v])if(r[u]<r[a])a=u;if(a===v)break;out.push(a);v=a}return out}
function widest(G,L,U,prio,s,X,custom){
 const n=G.length,{B,l,u}=custom||grid(L,U,prio),D=Array(n).fill(-1),par=Array(n).fill(-1),done=Array(n).fill(false),reachable=Array(n).fill(false);
 const neighbors=G.map((adj,i)=>[...adj,i]);
 if(!X.has(s))D[s]=u[s];
 for(;;){let a=-1;for(let i=0;i<n;i++)if(!done[i]&&D[i]>=0&&(a<0||D[i]>D[a]))a=i;if(a<0)break;done[a]=true;
  const order=neighbors[a].slice().sort((i,j)=>u[i]-u[j]);for(const b of G[a])if(!X.has(b)&&!done[b]){
   const com=order[0]===b?u[order[1]]:u[order[0]],cap=Math.min(com,D[a])-1;
   let lab=Math.min(u[b],prio[b]+B*Math.floor((cap-prio[b])/B));
   if(lab>=l[b]&&lab>D[b]){D[b]=lab;par[b]=a}
  }
 }
 for(let t=0;t<n;t++)if(D[t]>=0&&G[t].every(j=>l[t]<u[j])){
   reachable[t]=true;const assignment=u.slice(),path=[];for(let v=t;v>=0;v=par[v]){path.push(v);assignment[v]=D[v]}assignment[t]=l[t];
   const tr=run(G,assignment,s);must(tr.at(-1)===t&&!tr.some(i=>X.has(i)),"constructed assignment");must(tr.every(i=>path.includes(i)),"off-walk terminal proof");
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
data.prefixBanks=0;data.prefixAvoidanceComparisons=0;data.prefixPositive=0;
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
 for(const {P,yes} of cases.values())ss.forEach((X,j)=>{const actual=conditional(G,L,U,z,P,X);
  actual.forEach((v,t)=>{must(v===yes[j][t],"conditional prefix");data.prefixAvoidanceComparisons++;if(v)data.prefixPositive++})
 });data.prefixBanks++
}

console.log(JSON.stringify(data,null,2));