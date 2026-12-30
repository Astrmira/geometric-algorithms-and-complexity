// Standalone universal source chart and exact decoder replay.
const r=(()=>{

"use strict";const assert=(b,m="assert")=>{if(!b)throw Error(m)};
let seed=0xb40f2529;function rng(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}
function model(n,C){
 let d=Array(n).fill(0),cnt=Array(n).fill(0),keys=new Set();
 for(let c of C){assert(c.length===3&&new Set(c.map(a=>a[0])).size===3,"proper");let key=c.map(a=>a.join(":")).sort().join(",");assert(!keys.has(key),"duplicate");keys.add(key);for(let[v,b]of c){cnt[v]++;d[v]+=b}}
 assert(cnt.every(a=>a===5)&&3*C.length===5*n,"exact5");d=d.map(a=>a>=3?1:0);
 let P=[],M=[],groups=[],own=Array(C.length).fill(-1),occ=Array.from({length:n},()=>[]),negInc=Array.from({length:n},()=>[]);
 for(let j=0;j<C.length;j++){let a=[],b=[];for(let[v,s]of C[j])(s===d[v]?b:a).push(v);P.push(a);M.push(b);
   if(a.length){let modes=a.slice();while(modes.length<3)modes.push(-1);let g=groups.length;own[j]=g;groups.push({j,modes});for(let i=0;i<3;i++)if(modes[i]>=0){occ[modes[i]].push(3*g+i);negInc[modes[i]].push(j)}}
 }
 assert(occ.every(a=>a.length<=2),"head cap");
 let tuples=[],localChecks=0,counts=[0,0,0,0,0],maxTuples=0;
 function energy(F){return P.reduce((s,a,j)=>s+(a.every(v=>!F[v])&&M[j].every(v=>!!F[v])?1:0),0)}
 function actual(F){return C.reduce((s,c)=>s+(c.every(([v,b])=>(d[v]^F[v])!==b)?1:0),0)}
 function decode(g){let F=Array(n).fill(0);for(let i=0;i<groups.length;i++){let v=groups[i].modes[g[i]];if(v>=0)F[v]=1}return F}
 let positive=[],aux=[],next=groups.length*3,load=Array(next).fill(0),ownerPositive=Array.from({length:C.length},()=>[]);
 function newAux(){let a=[next++,next++,next++];aux.push(a);load.push(0,0,0);return a}
 function clause(L,j){assert(L.length===3&&new Set(L).size===3,"positive proper");positive.push(L);ownerPositive[j].push(L);for(let v of L)load[v]++}
 for(let j=0;j<C.length;j++){
   let factors=[];
   if(P[j].length===3){tuples.push([]);continue}
   if(P[j].length){let g=own[j];factors.push(groups[g].modes.map((v,i)=>v<0?3*g+i:-1).filter(i=>i>=0));
     for(let v of P[j])for(let a of occ[v])if((a/3|0)!==g){let h=a/3|0;factors.push([3*h,3*h+1,3*h+2].filter(b=>b!==a))}
   }
   for(let v of M[j])factors.push(occ[v].slice());
   let T=new Map();
   function rec(i,A){
     if(i===factors.length){let L=[...A.values()].sort((a,b)=>a-b);let k=L.join(",");T.set(k,L);return}
     for(let a of factors[i]){let g=a/3|0;if(A.has(g)){if(A.get(g)===a)rec(i+1,A)}else{A.set(g,a);rec(i+1,A);A.delete(g)}}
   }
   rec(0,new Map());let L=[...T.values()];assert(L.length<=(P[j].length===1?16:8),"tuple cap");
   for(let a of L){assert(a.length>=2&&a.length<=4,"arity");if(!P[j].length)assert(a.length===3,"pure major arity");if(P[j].length===1)assert(a.length>=3,"one minority arity");counts[a.length]++}
   tuples.push(L);maxTuples=Math.max(maxTuples,L.length);
   for(let a of L){
     let e=null;if(a.length===2){e=newAux();for(let x of e)clause(a.concat(x),j)}
     else if(a.length===3)clause(a,j);
     else {e=newAux();clause([a[0],a[1],e[0]],j);clause([a[0],a[1],e[2]],j);clause([a[2],a[3],e[1]],j)}
     a.aux=e
   }
   let involved=[...new Set(C[j].flatMap(([v])=>occ[v].map(a=>a/3|0)))];
   let chosen=new Set();
   function test(i){
     if(i===involved.length){let F=v=>occ[v].some(a=>chosen.has(a)),bad=P[j].every(v=>!F(v))&&M[j].every(F), hit=L.some(a=>a.every(v=>chosen.has(v)));assert(bad===hit,"local failure exact");
       // Independently verify actual aux extension: exactly one row per active tuple, none otherwise.
       let total=0;
       for(let a of L){let active=a.every(v=>chosen.has(v));if(a.aux===null){if(active)total++;continue}
         let worst=0,best=9;for(let e of a.aux){let nn;if(a.length===2)nn=a.every(v=>chosen.has(v))?1:0;else nn=(e===a.aux[1]?a.slice(2).every(v=>chosen.has(v)):a.slice(0,2).every(v=>chosen.has(v)))?1:0;
          worst=Math.max(worst,nn);best=Math.min(best,nn)}
         assert(best===(active?1:0),"dummy minimum");total+=best
       }
       assert((total>0)===bad,"owner gadget");localChecks++;return
     }let g=involved[i];for(let t=0;t<3;t++){chosen.add(3*g+t);test(i+1);chosen.delete(3*g+t)}
   }
   test(0);
 }
 assert(load.slice(0,groups.length*3).every(a=>a<=96)&&load.slice(groups.length*3).every(a=>a===1),"occ cap");
 let neg=Array.from({length:groups.length},(_,g)=>[3*g,3*g+1,3*g+2]).concat(aux);
 assert(neg.flat().length===next&&new Set(neg.flat()).size===next,"group partition");
 function ext(profile){
   let selected=new Set(profile.map((m,g)=>3*g+m)),active=0;
   for(let L of tuples)for(let a of L){let hit=a.every(v=>selected.has(v));if(hit)active++;
     if(a.aux){let k=a.length===2||!a.slice(0,2).every(v=>selected.has(v))?0:1;selected.add(a.aux[k])}
   }
   let b=positive.filter(L=>L.every(v=>selected.has(v))).length;
   assert(b===active&&neg.every(a=>a.filter(v=>selected.has(v)).length===1),"exact aux min");
   return {errors:b,selected}
 }
 function normalize(S){
   let z=new Set(S),Bpos=positive.filter(L=>L.every(v=>z.has(v))).length,Bneg=neg.filter(L=>L.every(v=>!z.has(v))).length;
   for(let L of neg){let v=L.find(v=>z.has(v));if(v===undefined)v=L[0];for(let w of L)z.delete(w);z.add(v)}
   let E=positive.filter(L=>L.every(v=>z.has(v))).length;
   assert(E<=Bpos+96*Bneg,"normalization");
   let profile=groups.map((_,g)=>[0,1,2].find(i=>z.has(3*g+i))),U=actual(decode(profile));assert(U<=E,"owner decoder");
   return {U,E,B:Bpos+Bneg}
 }
 function witness(F,v){return negInc[v].some(j=>P[j].every(w=>w===v||!F[w])&&M[j].every(w=>F[w]))}
 function mapArb(F0){
   let F=F0.slice(),u=energy(F),u0=u,add=0,prune=0;assert(u===actual(F),"raw");
   for(let j=0;j<C.length;j++)if(P[j].length===3&&P[j].every(v=>!F[v])){F[P[j][0]]=1;let z=energy(F);assert(z<=u+3,"root add");u=z;add++}
   assert(add<=u0,"root add count");
   while(true){let v=F.findIndex((b,i)=>b&&!witness(F,i));if(v<0)break;F[v]=0;let z=energy(F);assert(z<=u,"prune");u=z;prune++}
   assert(u<=4*u0,"energy bound");let prof=groups.map(g=>g.modes.indexOf(-1)>=0?g.modes.indexOf(-1):-1);
   for(let v=0;v<n;v++)if(F[v]){let j=negInc[v].find(j=>P[j].every(w=>w===v||!F[w])&&M[j].every(w=>F[w]));assert(j!==undefined,"witness");
     let g=own[j],i=groups[g].modes.indexOf(v);assert(i>=0&&(prof[g]<0||groups[g].modes[prof[g]]<0),"distinct witness");prof[g]=i}
   for(let g=0;g<groups.length;g++)if(prof[g]<0){prof[g]=groups[g].modes.findIndex(v=>F[v]);assert(prof[g]>=0,"root covered")}
   let f=decode(prof);assert(f.every((b,i)=>b===F[i]),"OR reconstruction");let E=ext(prof).errors;assert(u<=E&&E<=16*u,"trans owner energy");
   return {u,u0,add,prune,F,prof,E}
 }
 // Full monotone closure policy, preferred heads per mixed clause.
 let roots=P.map((p,j)=>p.length===3?j:-1).filter(j=>j>=0),mixed=P.map((p,j)=>p.length>0&&p.length<3?j:-1).filter(j=>j>=0);
 function closure(rootChoice,pref){let F=Array(n).fill(0),pending=Array(n).fill(0),watch=Array.from({length:n},()=>[]),need=Array(C.length).fill(0),queue=[];
   function add(v){if(!F[v]){F[v]=1;queue.push(v)}}
   for(let j of mixed){need[j]=M[j].length;for(let v of M[j])watch[v].push(j)}
   for(let v of rootChoice)add(v);
   for(let i=0;i<queue.length;i++)for(let j of watch[queue[i]])if(--need[j]===0)add(pref[j]);
   assert(roots.every(j=>P[j].some(v=>F[v]))&&mixed.every(j=>M[j].some(v=>!F[v])||P[j].some(v=>F[v])),"closure satisfies");
   let U=actual(F),risk=M.reduce((s,a,j)=>s+(!P[j].length&&a.every(v=>F[v])?1:0),0);assert(U===risk,"closure risk");
   return F
 }
 function targetClosure(F){assert(actual(F)===0,"target");let root=roots.map(j=>P[j].find(v=>F[v])),pref=Array(C.length).fill(-1);for(let j of mixed){pref[j]=M[j].every(v=>F[v])?P[j].find(v=>F[v]):P[j][0];assert(pref[j]!==undefined,"head target")}
   let T=closure(root,pref);assert(T.every((b,i)=>!b||F[i])&&actual(T)===0,"target subset");return T}
 return {n,C,d,P,M,groups,occ,tuples,positive,aux,neg,next,load,counts,localChecks,maxTuples,decode,energy,actual,ext,normalize,mapArb,roots,mixed,closure,targetClosure}
}
function evaluate(o,exhaustive,profiles=false){
 let {n,groups}=o,minU=Infinity,maxLoad=Math.max(0,...o.load),samples=0,targets=0,minTargets=0,closureTargets=0,add=0,prune=0,maxEnergyRatio=0;
 let ex=exhaustive?new Uint8Array(1<<n):null,sub=exhaustive?new Uint8Array(1<<n):null;
 let N=exhaustive?1<<n:128;
 for(let q=0;q<N;q++){
   let F=exhaustive?Array.from({length:n},(_,i)=>q>>>i&1):Array.from({length:n},()=>rng()&1);
   let r=o.mapArb(F);samples++;minU=Math.min(minU,r.u0);add+=r.add;prune+=r.prune;if(r.u0)maxEnergyRatio=Math.max(maxEnergyRatio,r.u/r.u0);
   if(r.u0===0){targets++;let T=o.targetClosure(F);closureTargets++;if(ex)ex[q]=1}
 }
 if(ex){for(let q=0;q<N;q++){let proper=false;for(let i=0;i<n;i++)if(q>>>i&1&&sub[q^(1<<i)])proper=true;sub[q]=ex[q]||proper;if(ex[q]&&!proper){let F=Array.from({length:n},(_,i)=>q>>>i&1),T=o.targetClosure(F);assert(T.every((b,i)=>b===F[i]),"minimal exact closure");minTargets++}}}
 let norm=0,randomPolicy=0,closureRisk=0,full=0,fullExact=0;
 for(let i=0;i<128;i++){
   let S=[];for(let v=0;v<o.next;v++)if(rng()&1)S.push(v);o.normalize(S);norm++;
   let mode=groups.map(()=>rng()%3),F=o.decode(mode),u=o.actual(F),e=o.ext(mode).errors;assert(u<=e&&e<=16*u,"profile energy");
   let root=o.roots.map(j=>o.P[j][rng()%o.P[j].length]),pref=Array(o.C.length).fill(-1);for(let j of o.mixed)pref[j]=o.P[j][rng()%o.P[j].length];let T=o.closure(root,pref);closureRisk+=o.actual(T);randomPolicy++;
 }
 if(profiles){let m=Array(groups.length).fill(0);function dfs(i){if(i===m.length){let F=o.decode(m),u=o.actual(F),e=o.ext(m).errors;assert(u<=e&&e<=16*u,"full profile");full++;if(!u)fullExact++;return}for(let t=0;t<3;t++){m[i]=t;dfs(i+1)}}dfs(0)}
 return{n,m:o.C.length,groups:groups.length,root:o.roots.length,mixed:o.mixed.length,tuples:o.counts,localChecks:o.localChecks,maxTuples:o.maxTuples,maxLoad,positive:o.positive.length,negative:o.neg.length,aux:o.aux.length,samples,targets,minTargets,closureTargets,minU,add,prune,maxEnergyRatio,norm,randomPolicy,closureRisk,full,fullExact}
}
function ring(b){let n=6*b,C=[];for(let i=0;i<n;i++)C.push([[i,1],[(i+1)%n,0],[(i+2)%n,0]]);for(let k=0;k<n;k+=6)C.push([[k,1],[k+1,1],[k+2,1]],[[k+3,1],[k,0],[k+4,0]],[[k+4,1],[k+1,0],[k+5,0]],[[k+5,1],[k+2,0],[k+3,0]]);return C}
function combinations(a,k,f,start=0,L=[]){if(k===0){f(L.slice());return}for(let i=start;i<=a.length-k;i++){L.push(a[i]);combinations(a,k-1,f,i+1,L);L.pop()}}
let fixed=[],triple=[],random=[];
combinations(Array.from({length:8},(_,a)=>[0,1,2].map(v=>[v,a>>>v&1])),5,C=>triple.push(evaluate(model(3,C),true,true)));
for(let b of [1,2,4])fixed.push({b,...evaluate(model(6*b,ring(b)),b<=2,b===1)});
for(let k=0;k<80;k++){let b=k<64?1:2,C=ring(b),used=new Set();C=C.map(c=>{let z,key;do{z=c.map(([v])=>[v,rng()&1]);key=z.map(a=>a.join(":")).sort().join(",")}while(used.has(key));used.add(key);return z});
 random.push(evaluate(model(6*b,C),true,false))}

function analyticNo(k){let C=[];for(let b=0;b<k;b++){let o=78*b,A=[];
 for(let i=0;i<8;i++)A.push([0,1,2].map(v=>[o+8*v+i,i>>>v&1]));
 for(let v=0;v<3;v++)for(let i=0;i<8;i++)for(let z=0;z<2;z++)A.push([[o+8*v+i,0],[o+8*v+(i+1)%8,1],[o+24+8*v+i,z]]);
 for(let r=0;r<72;r++)A.push([[o+24+(r/3|0),1],[o+48+r%15,0],[o+63+r%15,0]]);
 A.push([60,61,62].map(v=>[o+v,0]),[75,76,77].map(v=>[o+v,0]));C.push(...A)}
 for(let b=0;b<k-1;b++){let r=130*b+129,s=130*(b+1)+128,t=C[r][0];C[r][0]=C[s][0];C[s][0]=t}return C
}
let no=[];
for(let k of [1,2]){
  let o=model(78*k,analyticNo(k)),r=evaluate(o,false,false),up=[];
  for(let a=0;a<8;a++){let x=Array(o.n).fill(0);for(let b=0;b<k;b++)for(let v=0;v<3;v++)for(let i=0;i<8;i++)x[78*b+8*v+i]=a>>>v&1;let F=x.map((v,i)=>v^o.d[i]);assert(o.actual(F)===k,"analytic NO source");
    let z=o.mapArb(F);assert(z.u>=k&&z.u<=4*k,"NO map");up.push([z.u,z.E])}
  assert(r.targets===0&&r.minU>=k,"NO samples");no.push({k,...r,up})
}

let A=fixed.concat(triple,random),sum=k=>A.reduce((s,r)=>s+r[k],0);return {fixed,no,totals:{count:A.length,samples:sum("samples"),targets:sum("targets"),minTargets:sum("minTargets"),closureTargets:sum("closureTargets"),localChecks:sum("localChecks"),arity:[2,3,4].map(k=>A.reduce((s,a)=>s+a.tuples[k],0)),maxTuple:Math.max(...A.map(a=>a.maxTuples)),maxLoad:Math.max(...A.map(a=>a.maxLoad)),add:sum("add"),prune:sum("prune"),maxEnergyRatio:Math.max(...A.map(a=>a.maxEnergyRatio)),norm:sum("norm"),randomPolicy:sum("randomPolicy"),full:sum("full"),fullExact:sum("fullExact")},triple,random};

})();
console.log(JSON.stringify({fixed:r.fixed,no:r.no,totals:r.totals},null,2));
