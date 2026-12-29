"use strict";const result=(()=>{function test(G,limit=1000000,high=0,highIrred=true,query=null){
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
  for(let[p,q]of [[a,b],[b,a]])if(O[o].pair.includes(p)){let r=O[o].pair.find(x=>x!==p);if((o!==high||highIrred)&&f(q,r))C([-f(q,r)]);}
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
 if(o!==high)for(let s=0;s<n;s++)if(s!==h&&d(s,o))C([-d(h,o),-d(s,o)]);
 // duplicate whole word; then k relation is exactly OR of direct pair conflicts
 for(let s=0;s<n;s++)if(k(s,o)){
  let P=O[o].pair.concat(h),B=P.map(a=>f(s,a)).filter(Boolean);
  if(o!==high)C([-d(h,o),-k(s,o),...B]);for(let b of B)C([-d(h,o),-b,k(s,o)]);
 }
 if(o!==high)for(let j=0;j<g;j++)if(j!==o)C([-d(h,o),...O[o].pair.concat(h).map(s=>k(s,j))]);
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
  if(k(b,o)){if(O[o].pair.includes(a)){if(o!==high||highIrred)C([-m(a,b),-k(b,o),f(a,b)]);}else if(o!==high&&d(a,o))C([-m(a,b),-k(b,o),-d(a,o),f(a,b)]);}
  if(k(a,o)){if(O[o].pair.includes(b)){if(o!==high||highIrred)C([-m(a,b),-k(a,o),f(a,b)]);}else if(o!==high&&d(b,o))C([-m(a,b),-k(a,o),-d(b,o),f(a,b)]);}
 }
}
for(let i=0;i<g;i++)if(G[i]===''){let j=(i+1)%g,shared=L[i][0],a=O[i].pair.find(x=>x!==shared),b=O[j].pair.find(x=>x!==shared);for(let [h,o] of [[b,i],[a,j]])C([k(h,o),d(h,o),...chords.filter(([a,b])=>alt(pos[h],O[o].p,pos[a],pos[b])).map(([a,b])=>m(a,b))]);}

// Exact first-interior comparator endpoint compatibility, adding witness auxiliaries.
for(let [a,b] of edges)for(let [u,v]of [[a,b],[b,a]]){
 let choices=[];for(let[h,l]of chords.flatMap(([x,y])=>[[x,y],[y,x]])){
  if(!e(u,h)||!f(l,v)||l===u||l===v)continue;let z=++vars;choices.push(z);C([-z,e(u,h)]);C([-z,m(h,l)]);C([-z,f(l,v)]);
 }
 C([-f(u,v),e(u,v),...choices]);
}
for(let u=0;u<n;u++)for(let o=0;o<g;o++)if(k(u,o)){
 let choices=[];for(let[h,l]of chords.flatMap(([x,y])=>[[x,y],[y,x]])){
  if(!e(u,h)||!k(l,o)||l===u)continue;let z=++vars;choices.push(z);C([-z,e(u,h)]);C([-z,m(h,l)]);C([-z,k(l,o)]);
 }
 C([-k(u,o),t(u,o),...choices]);
}
for(let o=0;o<g;o++)if(o===high){let miss=[...Array(n).keys()].filter(h=>d(h,o));for(let i=0;i<miss.length;i++)for(let j=i+1;j<miss.length;j++){let a=miss[i],b=miss[j],P=O[o].pair.concat(a,b),pre=[-d(a,o),-d(b,o)];for(let h=0;h<n;h++)if(k(h,o)){let B=P.map(p=>f(h,p)).filter(Boolean);C([...pre,-k(h,o),...B]);}for(let v=0;v<g;v++)if(v!==o)C([...pre,...P.map(h=>k(h,v))]);}}
if(query)C([k(query[0],query[1])]);let nodes=0,model=null,lim=false;
function rec(A){if(model||lim)return;if(++nodes>limit){lim=true;return;}while(true){let change=false;for(let L of clauses){let sat=false,u=0,last=0;for(let q of L){let v=A[Math.abs(q)];if(v===(q>0?1:-1)){sat=true;break;}if(!v){u++;last=q;}}if(sat)continue;if(!u)return;if(u===1){A[Math.abs(last)]=last>0?1:-1;change=true;}}if(!change)break;}
let score=Array(vars+1).fill(0),all=true;for(let L of clauses){if(L.some(q=>A[Math.abs(q)]===(q>0?1:-1)))continue;all=false;for(let q of L)if(!A[Math.abs(q)])score[Math.abs(q)]+=1/L.length;}
if(all){model={F:edges.filter(([a,b])=>A[f(a,b)]===1),E:edges.filter(([a,b])=>A[e(a,b)]===1),I:chords.filter(([a,b])=>A[m(a,b)]===1),K:[...K.entries()].filter(([_,z])=>A[z]===1).map(([i])=>[Math.floor(i/g),i%g]),T:[...T.entries()].filter(([_,z])=>A[z]===1).map(([i])=>[Math.floor(i/g),i%g]),D:[...D.entries()].filter(([_,z])=>A[z]===1).map(([i])=>[Math.floor(i/g),i%g]),O};return;}
let u=1;for(let i=2;i<=vars;i++)if(score[i]>score[u])u=i;if(!score[u])throw Error("missing var");for(let d of [-1,1]){let B=A.slice();B[u]=d;rec(B);}}
rec(Array(vars+1).fill(0));return {G,vars,clauses:clauses.length,nodes,surv:!!model,lim,model};
}
let out=[];for(let h=0;h<3;h++){let other=test(["M","","S"],1000000,h,true),base=test(["MS","",""],1000000,h,true),Q=[[2,0],[3,0],[0,1],[4,1],[0,2],[2,2]],queries=Q.map(q=>({q,result:test(["MS","",""],1000000,h,true,q)}));if(other.surv||other.lim||!base.surv||base.lim||queries.some(x=>x.result.surv||x.result.lim))throw Error("local mixed degree contradiction checks");out.push({h,other,base,queries});}let weak=test(["MS","",""],1000000,2,false),weakQueries=[[2,0],[3,0],[0,1],[4,1],[0,2],[2,2]].map(q=>({q,result:test(["MS","",""],1000000,2,false,q)}));if(!weak.surv||weak.lim||weakQueries.some(z=>z.result.surv||z.result.lim))throw Error("weak middle high check");return {out,weak,weakQueries};})();console.log(JSON.stringify(result,null,2));