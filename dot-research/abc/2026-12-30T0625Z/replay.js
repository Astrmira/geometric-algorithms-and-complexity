"use strict";const result=(()=>{
function testBasic(G,useAllS=false,limit=200000){
 let g=G.length,n=g+G.reduce((q,x)=>q+x.length,0),N=n+g,pos=[],O=[],L=[],SE=[],ME=[],forced=[],V=0,H=0;
 for(let i=0;i<g;i++){O[i]={p:V++,pair:[]};let P=[];for(let j=0;j<=G[i].length;j++){pos[H]=V++;P.push(H++);}L.push(P);for(let j=0;j<G[i].length;j++){let e=[P[j],P[j+1]];(G[i][j]==='S'?SE:ME).push(e);if(G[i].slice(j,j+2)==='SS')forced.push([P[j],P[j+2]]);}}
 for(let i=0;i<g;i++)O[i].pair=[L[(i+g-1)%g].at(-1),L[i][0]];
 const key=(a,b)=>a===b?-1:Math.min(a,b)*n+Math.max(a,b),adj=(a,b)=>Math.min(Math.abs(a-b),n-Math.abs(a-b))===1;
 const alt=(a,b,c,d)=>{if(new Set([a,b,c,d]).size<4)return false;let x=(b-a+N)%N,y=(c-a+N)%N,z=(d-a+N)%N;return(y<x)!==(z<x);}
 let mates=new Set(ME.map(([a,b])=>key(a,b))),F=new Map(),E=new Map(),K=new Map(),T=new Map(),vars=0,edges=[];
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(!adj(a,b)||mates.has(key(a,b))){F.set(key(a,b),++vars);E.set(key(a,b),++vars);edges.push([a,b]);}
 for(let s=0;s<n;s++)for(let o=0;o<g;o++)if(!O[o].pair.includes(s)){K.set(s*g+o,++vars);T.set(s*g+o,++vars);}
 let f=(a,b)=>F.get(key(a,b))??0,e=(a,b)=>E.get(key(a,b))??0,k=(s,o)=>K.get(s*g+o)??0,t=(s,o)=>T.get(s*g+o)??0,clauses=[];
 const C=L=>{L=[...new Set(L.filter(x=>x!==0))];if(L.some(x=>L.includes(-x)))return;clauses.push(L);};
 for(let[a,b]of edges){C([-e(a,b),f(a,b)]);for(let i of [a,b])C([-f(a,b),...Array.from({length:n},(_,j)=>e(i,j))]);}
 for(let[a,b]of ME){C([e(a,b)]);for(let o=0;o<g;o++){for(let[p,q]of [[a,b],[b,a]])if(O[o].pair.includes(p)){let r=O[o].pair.find(x=>x!==p);if(f(q,r))C([-f(q,r)]);}}for(let o=0;o<g;o++){if(k(a,o)&&k(b,o))C([-k(a,o),-k(b,o)]);for(let i=0;i<n;i++){if(k(a,o)&&f(i,b))C([-k(a,o),-f(i,b),k(i,o)]);if(k(b,o)&&f(i,a))C([-k(b,o),-f(i,a),k(i,o)]);if(t(a,o)&&e(i,b))C([-t(a,o),-e(i,b),t(i,o)]);if(t(b,o)&&e(i,a))C([-t(b,o),-e(i,a),t(i,o)]);}}for(let i=0;i<n;i++)if(i!==a&&i!==b&&f(i,a)&&f(i,b))C([-f(i,a),-f(i,b)]);for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   if(f(i,a)&&f(b,j))C([-f(i,a),-f(b,j),f(i,j)]);if(f(i,b)&&f(a,j))C([-f(i,b),-f(a,j),f(i,j)]);
   if(e(i,a)&&e(b,j))C([-e(i,a),-e(b,j),e(i,j)]);if(e(i,b)&&e(a,j))C([-e(i,b),-e(a,j),e(i,j)]);
 }}
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)for(let u of [e(a,b),e(c,d)])for(let v of [e(a,d),e(b,c)])C([-e(a,c),-e(b,d),u,v]);
 for(let[a,b]of forced){C([f(a,b)]);C([-e(a,b)]);}
 for(let[a,b]of SE)for(let o=0;o<g;o++)C([k(a,o),k(b,o)]);
 if(useAllS)for(let i=0;i<SE.length;i++)for(let j=i+1;j<SE.length;j++){let[a,b]=SE[i],[c,d]=SE[j];C([f(a,c),f(a,d),f(b,c),f(b,d)]);}
 for(let s=0;s<n;s++)for(let o=0;o<g;o++)if(k(s,o)){
  C([-t(s,o),k(s,o)]);
  C([-k(s,o),t(s,o),...Array.from({length:n},(_,h)=>!O[o].pair.includes(h)?e(s,h):0)]);
  for(let h of O[o].pair){if(f(s,h))C([-f(s,h),k(s,o)]);if(e(s,h))C([-e(s,h),t(s,o)]);}
  for(let[a,b]of edges)if(alt(pos[s],O[o].p,pos[a],pos[b]))C([-t(s,o),-e(a,b),O[o].pair.includes(b)?0:e(s,a),O[o].pair.includes(a)?0:e(s,b)]);
 }
 for(let s=0;s<n;s++)for(let z=s+1;z<n;z++)for(let o=0;o<g;o++)for(let p=0;p<g;p++)if(o!==p&&t(s,o)&&t(z,p)&&alt(pos[s],O[o].p,pos[z],O[p].p)){
  C([-t(s,o),-t(z,p),e(s,z),t(s,p)]);C([-t(s,o),-t(z,p),e(s,z),t(z,o)]);
 }
 // First-interior exterior forced routes for two-S run endpoints
 for(let i=0;i<g;i++){
  let x=G[i],P=L[i];
  if(x==='S'){let s=P[1],z=P[0],o=i,p=(i+1)%g;C([-t(s,o),-t(z,p)]);}
 }
 let nodes=0,model=null,lim=false;
 function rec(A){
  if(model||lim)return;if(++nodes>limit){lim=true;return;}
  while(true){let change=false;for(let L of clauses){let satisfied=false,un=0,last=0;for(let q of L){let v=A[Math.abs(q)];if(v===(q>0?1:-1)){satisfied=true;break;}if(!v){un++;last=q;}}if(satisfied)continue;if(!un)return;if(un===1){A[Math.abs(last)]=last>0?1:-1;change=true;}}if(!change)break;}
  let scores=Array(vars+1).fill(0),all=true;for(let L of clauses){if(L.some(q=>A[Math.abs(q)]===(q>0?1:-1)))continue;all=false;for(let q of L)if(!A[Math.abs(q)])scores[Math.abs(q)]+=1/L.length;}
  if(all){model={E:edges.filter(([a,b])=>A[e(a,b)]===1),F:edges.filter(([a,b])=>A[f(a,b)]===1),R:[...T.entries()].filter(([q,z])=>A[z]===1).map(([q,z])=>[Math.floor(q/g),q%g])};return;}
  let u=1;for(let i=2;i<=vars;i++)if(scores[i]>scores[u])u=i;if(!scores[u])throw Error("missing var");for(let d of [-1,1]){let B=A.slice();B[u]=d;rec(B);}
 }
 rec(Array(vars+1).fill(0));return {G,vars,clauses:clauses.length,nodes,surv:!!model,lim,model};
}
function test(G,limit=1000000,query=null){
const g=G.length,n=g+G.reduce((a,b)=>a+b.length,0),N=n+g;let pos=[],O=[],L=[],SE=[],ME=[],forced=[],V=0,H=0;
for(let i=0;i<g;i++){O[i]={p:V++,pair:[]};let P=[];for(let j=0;j<=G[i].length;j++){pos[H]=V++;P.push(H++);}L.push(P);for(let j=0;j<G[i].length;j++){(G[i][j]==='S'?SE:ME).push([P[j],P[j+1]]);if(G[i].slice(j,j+2)==='SS')forced.push([P[j],P[j+2]]);}}
for(let i=0;i<g;i++)O[i].pair=[L[(i+g-1)%g].at(-1),L[i][0]];
const key=(a,b)=>a===b?-1:Math.min(a,b)*n+Math.max(a,b),adj=(a,b)=>Math.min(Math.abs(a-b),n-Math.abs(a-b))===1;
const alt=(a,b,c,d)=>{if(new Set([a,b,c,d]).size<4)return false;let x=(b-a+N)%N,y=(c-a+N)%N,z=(d-a+N)%N;return(y<x)!==(z<x);}
let F=new Map(),E=new Map(),K=new Map(),T=new Map(),D=new Map(),I=new Map(),vars=0,edges=[],chords=[];
for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){I.set(key(a,b),++vars);chords.push([a,b]);if(!adj(a,b)||ME.some(([u,v])=>key(u,v)===key(a,b))){F.set(key(a,b),++vars);E.set(key(a,b),++vars);edges.push([a,b]);}}
for(let h=0;h<n;h++)for(let o=0;o<g;o++)if(!O[o].pair.includes(h)){K.set(h*g+o,++vars);T.set(h*g+o,++vars);D.set(h*g+o,++vars);}
let f=(a,b)=>F.get(key(a,b))??0,e=(a,b)=>E.get(key(a,b))??0,k=(s,o)=>K.get(s*g+o)??0,t=(s,o)=>T.get(s*g+o)??0,d=(s,o)=>D.get(s*g+o)??0,m=(a,b)=>I.get(key(a,b))??0;
let clauses=[];const C=L=>{L=[...new Set(L.filter(x=>x!==0))];if(L.some(x=>L.includes(-x)))return;clauses.push(L);};
for(let[a,b]of edges){C([-e(a,b),f(a,b)]);for(let i of [a,b])C([-f(a,b),...Array.from({length:n},(_,j)=>e(i,j))]);}
for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let z=c+1;z<n;z++){
 C([-m(a,c),-m(b,z)]);
 if(e(a,c)&&e(b,z))for(let u of [e(a,b),e(c,z)])for(let v of [e(a,z),e(b,c)])C([-e(a,c),-e(b,z),u,v]);
}
for(let[a,b]of ME){
 C([e(a,b)]);C([-m(a,b)]); // comparison across actual matched pair tautology
 for(let i=0;i<n;i++)if(i!==a&&i!==b&&f(i,a)&&f(i,b))C([-f(i,a),-f(i,b)]);
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  if(f(i,a)&&f(b,j))C([-f(i,a),-f(b,j),f(i,j)]);if(f(i,b)&&f(a,j))C([-f(i,b),-f(a,j),f(i,j)]);
  if(e(i,a)&&e(b,j))C([-e(i,a),-e(b,j),e(i,j)]);if(e(i,b)&&e(a,j))C([-e(i,b),-e(a,j),e(i,j)]);
 }
 for(let o=0;o<g;o++){
  if(k(a,o)&&k(b,o))C([-k(a,o),-k(b,o)]);
  for(let i=0;i<n;i++){if(k(a,o)&&f(i,b))C([-k(a,o),-f(i,b),k(i,o)]);if(k(b,o)&&f(i,a))C([-k(b,o),-f(i,a),k(i,o)]);if(t(a,o)&&e(i,b))C([-t(a,o),-e(i,b),t(i,o)]);if(t(b,o)&&e(i,a))C([-t(b,o),-e(i,a),t(i,o)]);}
  for(let[p,q]of [[a,b],[b,a]])if(O[o].pair.includes(p)){let r=O[o].pair.find(x=>x!==p);if(f(q,r))C([-f(q,r)]);}
 }
}
for(let[a,b]of forced){C([f(a,b)]);C([-e(a,b)]);}
for(let[a,b]of SE)for(let o=0;o<g;o++)C([k(a,o),k(b,o)]);
for(let i=0;i<SE.length;i++)for(let j=i+1;j<SE.length;j++){let[a,b]=SE[i],[c,z]=SE[j];C([f(a,c),f(a,z),f(b,c),f(b,z)]);}
for(let i=0;i<g;i++)if(G[i]==='S'){let[a,b]=L[i],j=(i+1)%g;C([-t(b,i),-t(a,j)]);}
for(let h=0;h<n;h++)for(let o=0;o<g;o++)if(k(h,o)){
 C([-t(h,o),k(h,o)]);C([-k(h,o),t(h,o),...Array.from({length:n},(_,s)=>!O[o].pair.includes(s)?e(h,s):0)]);
 for(let s of O[o].pair){if(f(h,s))C([-f(h,s),k(h,o)]);if(e(h,s))C([-e(h,s),t(h,o)]);}
 for(let[a,b]of edges)if(alt(pos[h],O[o].p,pos[a],pos[b]))C([-t(h,o),-e(a,b),O[o].pair.includes(b)?0:e(h,a),O[o].pair.includes(a)?0:e(h,b)]);
 C([-d(h,o),-k(h,o)]);
 for(let s=0;s<n;s++)if(s!==h&&d(s,o))C([-d(h,o),-d(s,o)]);
 // duplicate whole word; then k relation is exactly OR of direct pair conflicts
 for(let s=0;s<n;s++)if(k(s,o)){
  let P=O[o].pair.concat(h),B=P.map(a=>f(s,a)).filter(Boolean);
  C([-d(h,o),-k(s,o),...B]);for(let b of B)C([-d(h,o),-b,k(s,o)]);
 }
 for(let j=0;j<g;j++)if(j!==o)C([-d(h,o),...O[o].pair.concat(h).map(s=>k(s,j))]);
 for(let s=0;s<n;s++)for(let j=0;j<g;j++)if(d(s,j)&&alt(pos[h],O[o].p,pos[s],O[j].p))C([-d(h,o),-d(s,j)]);
 for(let[a,b]of edges)if(alt(pos[h],O[o].p,pos[a],pos[b]))C([-d(h,o),-e(a,b),f(a,h),f(b,h)]);
 for(let s=0;s<n;s++)for(let j=0;j<g;j++)if(t(s,j)&&alt(pos[h],O[o].p,pos[s],O[j].p))C([-d(h,o),-t(s,j),f(s,h),k(h,j)]);
}
for(let s=0;s<n;s++)for(let z=s+1;z<n;z++)for(let o=0;o<g;o++)for(let p=0;p<g;p++)if(o!==p&&t(s,o)&&t(z,p)&&alt(pos[s],O[o].p,pos[z],O[p].p)){C([-t(s,o),-t(z,p),e(s,z),t(s,p)]);C([-t(s,o),-t(z,p),e(s,z),t(z,o)]);}
for(let[a,b]of chords){
 let inside=O.filter(v=>(v.p-pos[a]+N)%N<(pos[b]-pos[a]+N)%N).length;
 if(inside>0&&inside<g&&e(a,b))C([-m(a,b),-e(a,b)]);
 for(let o=0;o<g;o++){
  if(k(a,o)&&k(b,o))C([-m(a,b),-k(a,o),-k(b,o)]);
  if(k(b,o)){if(O[o].pair.includes(a))C([-m(a,b),-k(b,o),f(a,b)]);else if(d(a,o))C([-m(a,b),-k(b,o),-d(a,o),f(a,b)]);}
  if(k(a,o)){if(O[o].pair.includes(b))C([-m(a,b),-k(a,o),f(a,b)]);else if(d(b,o))C([-m(a,b),-k(a,o),-d(b,o),f(a,b)]);}
 }
}
for(let i=0;i<g;i++)if(G[i]===''){let j=(i+1)%g,shared=L[i][0],a=O[i].pair.find(x=>x!==shared),b=O[j].pair.find(x=>x!==shared);for(let [h,o] of [[b,i],[a,j]])C([k(h,o),d(h,o),...chords.filter(([a,b])=>alt(pos[h],O[o].p,pos[a],pos[b])).map(([a,b])=>m(a,b))]);}
if(query){let [kind,a0,b0,sign]=query;let u=kind==='I'?m(a0,b0):kind==='K'?k(a0,b0):d(a0,b0);if(!u)throw Error('bad query');C([sign*u]);}
let nodes=0,model=null,lim=false;
function rec(A){if(model||lim)return;if(++nodes>limit){lim=true;return;}while(true){let change=false;for(let L of clauses){let sat=false,u=0,last=0;for(let q of L){let v=A[Math.abs(q)];if(v===(q>0?1:-1)){sat=true;break;}if(!v){u++;last=q;}}if(sat)continue;if(!u)return;if(u===1){A[Math.abs(last)]=last>0?1:-1;change=true;}}if(!change)break;}
let score=Array(vars+1).fill(0),all=true;for(let L of clauses){if(L.some(q=>A[Math.abs(q)]===(q>0?1:-1)))continue;all=false;for(let q of L)if(!A[Math.abs(q)])score[Math.abs(q)]+=1/L.length;}
if(all){model={F:edges.filter(([a,b])=>A[f(a,b)]===1),E:edges.filter(([a,b])=>A[e(a,b)]===1),I:chords.filter(([a,b])=>A[m(a,b)]===1),K:[...K.entries()].filter(([_,z])=>A[z]===1).map(([i])=>[Math.floor(i/g),i%g]),T:[...T.entries()].filter(([_,z])=>A[z]===1).map(([i])=>[Math.floor(i/g),i%g]),D:[...D.entries()].filter(([_,z])=>A[z]===1).map(([i])=>[Math.floor(i/g),i%g]),O};return;}
let u=1;for(let i=2;i<=vars;i++)if(score[i]>score[u])u=i;if(!score[u])throw Error("missing var");for(let d of [-1,1]){let B=A.slice();B[u]=d;rec(B);}}
rec(Array(vars+1).fill(0));return {G,vars,clauses:clauses.length,nodes,surv:!!model,lim,model};
}
let basic=[];for(let a=0;a<=2;a++)for(let b=a;b<=2;b++)for(let c=0;c<=2;c++)if(a+b+c<=2)basic.push(testBasic(["S".repeat(a)+"M"+"S".repeat(b),"S".repeat(c)],true));if(basic.some(x=>x.lim)||basic.filter(x=>x.surv).map(x=>x.G.join("|")).join(",")!=="M|,MS|,SMS|")throw Error("basic necessary shape mismatch");let queries=[["I",0,3,-1],["I",2,3,-1],["K",2,0,1],["K",0,1,1],["D",2,0,1],["D",0,1,1]],sat=test(["MS",""]),tests=queries.map(q=>({query:q,result:test(["MS",""],1000000,q)}));if(!sat.surv||tests.some(x=>x.result.surv||x.result.lim))throw Error("forced saturation mismatch");return {basic,sat,tests};})();console.log(JSON.stringify(result,null,2));
