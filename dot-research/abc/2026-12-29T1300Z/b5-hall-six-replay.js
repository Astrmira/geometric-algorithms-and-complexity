"use strict";
const ck=(x,m)=>{if(!x)throw Error(m);};
const stats={graphs:0,byQ:[],badFamilies5:0,badFamilies6:0,matchingFamilies:0,lensFamilies:0,triangleThetaFamilies:0,exceptionThetaFamilies:0,unclassified:0,lensFaceAlternations:0,triangleThetaRouteAssignments:0,triangleThetaSurvivors:0,exceptionCrosscutChecks:0};
function pop(x){let n=0;for(;x;x&=x-1)n++;return n;}
function perms(a,p=[],out=[]){if(!a.length){out.push(p);return out;}for(let x of a)perms(a.filter(y=>y!==x),p.concat(x),out);return out;}
function pairs(q){let a=[];for(let i=0;i<q;i++)for(let j=i+1;j<q;j++)a.push([i,j]);return a;}
function independent(E,L,s){return !L.some(([i,j],k)=>(E>>k&1)&&(s>>i&1)&&(s>>j&1));}
function maximal(E,L,q){let a=[];for(let s=1;s<1<<q;s++)if(independent(E,L,s)){let ok=true;for(let i=0;i<q;i++)if(!(s>>i&1)&&independent(E,L,s|1<<i)){ok=false;break;}if(ok)a.push(s);}return a;}
function allFamilies(E,L,q,k,fn){
 let a=[];for(let s=1;s<1<<q;s++)if(independent(E,L,s))a.push(s);
 function rec(j,p){if(p.length===k){fn(p.slice());return;}if(a.length-j<k-p.length)return;
  for(let i=j;i<a.length;i++)if(p.every(s=>!independent(E,L,s|a[i]))){p.push(a[i]);rec(i+1,p);p.pop();}
 }
 rec(0,[]);
}
const representative={5:[184],6:[656,5872,5873,5905,5907,5911,5919,5941,5948]};
function pairmask(i,j){return (1<<i)|(1<<j);}
function subsetList(q,k){let a=[];for(let s=1;s<1<<q;s++)if(pop(s)===k)a.push([...Array(q).keys()].filter(i=>s>>i&1));return a;}
function lensFamily(E,L,q,words){
 const edge=(a,b)=>!!(E>>L.findIndex(([i,j])=>i===Math.min(a,b)&&j===Math.max(a,b))&1);
 for(let P of subsetList(q,3))for(let Q of subsetList(q,2)){
  if(P.some(x=>Q.includes(x)))continue;
  if(!P.every((x,i)=>P.slice(i+1).every(y=>edge(x,y)))||!edge(...Q))continue;
  if(P.every(x=>Q.every(y=>!edge(x,y)&&words.includes(pairmask(x,y)))))return true;
 }
 return false;
}
function triangleTheta(E,L,q,words){
 const edge=(a,b)=>!!(E>>L.findIndex(([i,j])=>i===Math.min(a,b)&&j===Math.max(a,b))&1);
 if(!words.every(w=>pop(w)===2))return false;
 for(let P of subsetList(q,3)){
  let Q=[...Array(q).keys()].filter(x=>!P.includes(x));
  if(!P.every((x,i)=>P.slice(i+1).every(y=>edge(x,y)))||!Q.every((x,i)=>Q.slice(i+1).every(y=>edge(x,y))))continue;
  let missing=[];for(let p of P)for(let a of Q)if(!words.includes(pairmask(p,a)))missing.push([p,a]);
  if(missing.length!==2||new Set(missing.flat()).size!==4)continue;
  if(!P.some(p=>!missing.some(e=>e[0]===p))||!Q.some(a=>!missing.some(e=>e[1]===a)))continue;
  if(P.some(p=>Q.some(a=>edge(p,a)&&!missing.some(e=>e[0]===p&&e[1]===a))))continue;
  return true;
 }
 return false;
}
const canByQ={};
for(let q=1;q<=6;q++){
 let L=pairs(q),bad=new Map(),mx=0,dist={};
 for(let E=0;E<1<<L.length;E++){let n=maximal(E,L,q).length;stats.graphs++;mx=Math.max(mx,n);if(n>q){bad.set(E,n);dist[n]=(dist[n]??0)+1;}}
 let orbit=new Map(),reps=representative[q]??[],coverage=new Set();
 for(let E of reps){
  let a=new Set(),ix=new Map(L.map(([i,j],k)=>[i+","+j,k]));
  for(let P of perms([...Array(q).keys()])){let x=0;for(let i=0;i<L.length;i++)if(E>>i&1){let[u,v]=L[i].map(j=>P[j]);x|=1<<ix.get(Math.min(u,v)+","+Math.max(u,v));}a.add(x);}
  ck([...a].every(x=>bad.has(x)&&!coverage.has(x)),"orbit overlap or nonbad graph");for(let x of a)coverage.add(x);orbit.set(E,a.size);
  let types={};allFamilies(E,L,q,q+1,words=>{
   let type;if(q===5){stats.badFamilies5++;ck(lensFamily(E,L,q,words),"q5 lens missing");type="lens";}
   else{stats.badFamilies6++;if(E===656){type="matching";stats.matchingFamilies++;}
    else if(lensFamily(E,L,q,words)){type="lens";stats.lensFamilies++;}
    else if(triangleTheta(E,L,q,words)){type="triangleTheta";stats.triangleThetaFamilies++;}
    else if(E===5948&&words.length===7&&words.every(x=>pop(x)===2)&&words.every(x=>independent(E,L,x))){type="exceptionTheta";stats.exceptionThetaFamilies++;}
    else{stats.unclassified++;throw Error("unclassified "+E+" "+words.join(","));}
   }types[type]=(types[type]??0)+1;
  });
  canByQ[q+":"+E]={edges:L.filter((_,k)=>E>>k&1),maximal:maximal(E,L,q).length,orbit:orbit.get(E),families:types};
 }
 ck(coverage.size===bad.size,"bad graph orbit coverage");stats.byQ.push({q,max:mx,bad:bad.size,byMIS:dist,classes:reps.length});
}
function alt(f,e,g){if(new Set([...e,...g]).size!==4)return false;let a=f.indexOf(e[0]),b=f.indexOf(e[1]),c=f.indexOf(g[0]),d=f.indexOf(g[1]);if(Math.min(a,b,c,d)<0)return false;if(a>b)[a,b]=[b,a];return (a<c&&c<b)!==(a<d&&d<b);}
const Q=["Q1","Q2"],P=["P1","P2","P3"],lenses=P.map((p,i)=>[Q[0],p,Q[1],P[(i+1)%3]]);
for(let f of lenses){let ps=f.filter(x=>x[0]==="P");ck(alt(f,Q,ps),"lens crossing");stats.lensFaceAlternations++;}
const faces=[["P3","Q1","P2","Q3"],["P3","Q2","P1","Q3"],["P3","Q1","P2","Q3","P1","Q2"]];
const routes=[["P1","P2"],["P3","P1"],["P3","P2"],["Q1","Q2"],["Q3","Q1"],["Q3","Q2"]];
const avail=routes.map(e=>faces.map((f,i)=>e.every(x=>f.includes(x))?i:-1).filter(i=>i>=0));
function rr(i,ls){if(i<routes.length){for(let f of avail[i])rr(i+1,ls.concat(f));return;}stats.triangleThetaRouteAssignments++;let ok=true;for(let p=0;p<3;p++)for(let q=3;q<6;q++)if(ls[p]===ls[q]&&alt(faces[ls[p]],routes[p],routes[q])&&(p!==0||q!==3))ok=false;if(ok)stats.triangleThetaSurvivors++;}
rr(0,[]);ck(!stats.triangleThetaSurvivors,"theta route survives");
for(let mid of ["R","S"]){let f=["P",mid,"Q","B","A"];for(let source of ["A","B"]){ck(alt(f,["P","Q"],[source,mid]),"exception pentagon crosscut");stats.exceptionCrosscutChecks++;}}
console.log(JSON.stringify({...stats,classes:canByQ},null,2));