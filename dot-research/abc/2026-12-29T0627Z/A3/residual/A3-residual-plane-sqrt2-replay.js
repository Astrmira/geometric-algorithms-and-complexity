"use strict";
// Node 18+. No dependency or floating-point comparisons in any certificate.
function must(x,s){if(!x)throw Error(s)}
function choose(n,k,test){const p=[];function f(a){if(p.length===k){test(p.slice());return}for(let j=a;j<n;j++){p.push(j);f(j+1);p.pop()}}f(0)}
function cross(a,b,c,d){if(a>b)return cross(b,a,c,d);if(c>d)return cross(a,b,d,c);return a<c&&c<b&&b<d||c<a&&a<d&&d<b}
function hull(p){p=p.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);function turn(a,b,c){return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])}function side(ls){let q=[];for(const v of ls){while(q.length>1&&turn(q[q.length-2],q[q.length-1],v)<=0)q.pop();q.push(v)}return q.slice(0,-1)}return side(p).concat(side(p.slice().reverse()))}
let rnd=100017;function random(k){rnd=(Math.imul(rnd,1664525)+1013904223)>>>0;return (rnd>>>9)%k}
const six=[[-1,12],[-23,0],[-20,-6],[8,-11],[23,-2],[23,0]];
const bank=[six, [[-2,0],[-1,-2],[1,-2],[2,0],[1,2],[-1,2]]];
while(bank.length<60){const p=hull(Array.from({length:12},()=>[random(101)-50,random(101)-50]));if(p.length===6||p.length===7)bank.push(p)}
const out={inputs:bank.length,planeDiagonalSets:0,badChordWitnesses:0,rowChecks:0,strictSquaredSplits:0,moves:0,originalDirectedGroups:0,fullInstances:0,minimumPositiveGapNumerator:"",sixFeasible:0,sixPlane:0};
for(let z=0;z<bank.length;z++){
 const p=bank[z],n=p.length,d=p.map(([x,y])=>p.map(([a,b])=>(x-a)**2+(y-b)**2));
 const e=[],id=Array.from({length:n},()=>[]);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){id[a][b]=id[b][a]=e.length;e.push([a,b])}
 const X=e.map(([a,b])=>e.map(([c,d])=>cross(a,b,c,d))),bad=e.map(()=>[]);
 for(let i=0;i<e.length;i++){const [a,b]=e[i];for(let v=0;v<n;v++)for(let t=0;t<n;t++)if(cross(a,b,v,t)&&d[v][t]<=Math.min(d[a][t],d[b][t])){
   out.badChordWitnesses++;must(d[a][v]+d[b][v]<d[a][b],"diameter disk");out.strictSquaredSplits++;
   for(let q=0;q<n;q++){if(d[b][q]<d[a][q]){must(d[v][q]<d[a][q],"transfer a");out.rowChecks++}if(d[a][q]<d[b][q]){must(d[v][q]<d[b][q],"transfer b");out.rowChecks++}}
   if(!bad[i].includes(v))bad[i].push(v);
 }}
 const di=e.map(([a,b],i)=>b>a+1&&b-a<n-1?i:-1).filter(i=>i>=0);
 function replay(P){out.planeDiagonalSets++;
   const active=new Set(P);const banks=P.map(i=>{let[a,b]=e[i];return [{s:a,h:b},{s:b,h:a}]});
   let steps=0;
   while([...active].some(i=>bad[i].length)){
    let ok=false;
    outer:for(const i of active){let[a,b]=e[i];for(const v of bad[i]){let av=id[a][v],bv=id[b][v];if([...active].some(j=>X[j][av]||X[j][bv]))continue;
       for(const g of banks)for(const h of g)if(id[h.s][h.h]===i)h.h=v;
       active.delete(i);active.add(av);active.add(bv);steps++;ok=true;break outer;
    }}must(ok,"no visible witness");must(steps<=n*n*n,"cycle");
   }out.moves+=steps;
   for(let k=0;k<P.length;k++){let[a,b]=e[P[k]],[g,h]=banks[k];out.originalDirectedGroups+=2;
    for(let t=0;t<n;t++){if(d[b][t]<d[a][t])must(d[g.h][t]<d[a][t],"whole a group");if(d[a][t]<d[b][t])must(d[h.h][t]<d[b][t],"whole b group")}
    if(g.h!==b||h.h!==a)must(d[a][g.h]+d[b][h.h]<d[a][b],"endpoint energies");
   }
 }
 function gen(j,arr){if(j===di.length){replay(arr);return}gen(j+1,arr);if(!arr.some(i=>X[i][di[j]]))gen(j+1,arr.concat(di[j]))}gen(0,[]);
 if(z===0){
  const nearest=e.map(([s,t])=>d[s][t]===Math.min(...d[t].filter(x=>x>0))||d[s][t]===Math.min(...d[s].filter(x=>x>0)));
  const F=nearest.reduce((m,b,i)=>b?m|(1<<i):m,0);const rows=[];for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t)rows.push(e.reduce((m,[a,b],i)=>m|((a===s&&d[b][t]<d[s][t]||b===s&&d[a][t]<d[s][t])?1<<i:0),0));
  function sqrtFloor(v){let l=0n,r=v+1n;while(r-l>1n){const m=(l+r)>>1n;if(m*m>v)r=m;else l=m}return l}
  const Q=10n**14n,len=e.map(([a,b])=>sqrtFloor(BigInt(d[a][b])*Q*Q)),U=[[0,1],[2,5]],C=[[0,1],[0,2],[3,5]];
  const mask=ls=>ls.reduce((m,[a,b])=>m|1<<id[a][b],F),um=mask(U),cm=mask(C);
  const cost=m=>e.reduce((s,_,i)=>s+((m&(1<<i))&&!(F&(1<<i))?len[i]:0n),0n);
  function plane(m){return !e.some((_,i)=>(m&(1<<i))&&e.some((_,j)=>(m&(1<<j))&&X[i][j]))}
  must(!plane(um)&&plane(um&~F)&&plane(cm),"six input geometry");must(rows.every(r=>(r&um)&&(r&cm)),"six candidates");for(let m=0;m<(1<<e.length);m++)if(rows.every(r=>r&m)){
   out.sixFeasible++;if(m!==um)must(cost(m)>cost(um)+BigInt(U.length),"unrestricted optimum");if(plane(m)){out.sixPlane++;if(m!==cm)must(cost(m)>cost(cm)+BigInt(C.length),"plane optimum")}
  }
  must(cost(cm)>cost(um)+2n,"cost strictly larger");out.minimumPositiveGapNumerator=(cost(cm)-cost(um)-2n).toString()+"/"+Q.toString();out.fullInstances++;
 }
}
console.log(JSON.stringify(out,null,2));