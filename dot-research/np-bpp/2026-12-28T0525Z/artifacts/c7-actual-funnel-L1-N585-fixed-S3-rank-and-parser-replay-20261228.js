/* fixed one-shot actual L=1 funnel module control; replay, not a search
   Usage: node this.js local-template-and-result.json global-indexed-rows-and-known-kernel.json */
"use strict";
const fs = require("fs"), assert=require("assert");
const LOCAL=JSON.parse(fs.readFileSync(process.argv[2],"utf8")), GLOBAL=JSON.parse(fs.readFileSync(process.argv[3],"utf8")), P=65521;
function mod(x){x%=P;return x<0?x+P:x}
function pow(a,n){let b=1;while(n){if(n&1)b=mod(b*a);a=mod(a*a);n=Math.floor(n/2)}return b}
function elim(input,limit=null){const a=input.map(r=>Float64Array.from(r,x=>mod(x)));const nr=a.length,nc=a[0]?.length??0;let rank=0;const piv=[];for(let j=0;j<(limit??nc)&&rank<nr;j++){let i=rank;while(i<nr&&a[i][j]===0)i++;if(i===nr)continue;[a[i],a[rank]]=[a[rank],a[i]];const f=pow(a[rank][j],P-2);for(let c=j;c<nc;c++)a[rank][c]=mod(a[rank][c]*f);for(let r=rank+1;r<nr;r++){const q=a[r][j];if(!q)continue;a[r][j]=0;for(let c=j+1;c<nc;c++)a[r][c]=mod(a[r][c]-q*a[rank][c]);}piv.push(j);rank++}return {rank,a,piv}}
function rng(seed){let x=seed>>>0;return ()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return x>>>0}}
function build(){const rows=[],rkind=[],labels=new Set,kind={};const add=(ty,labs)=>{rows.push(labs);rkind.push(ty);labs.forEach(x=>labels.add(x));};const tag=(s,k)=>{kind[s]=k;return s};const ext=Array.from({length:45},(_,i)=>tag("ext"+i,"pad"));const seed=ext.slice(0,3),bulk=ext.slice(3);const child=Array.from({length:12},(_,i)=>tag("child"+i,"pad"));
for(let i=0;i<3;i++){const o=tag("eo"+i,"owner");add("guard",[seed[i],seed[(i+1)%3],o]);for(let j=0;j<2;j++)add("guard",[o,child[4*i+2*j],child[4*i+2*j+1]]);}
const inp=[...child,...bulk], priv=Array.from({length:54},(_,i)=>tag("fp"+i,"pad"));let stubs=[];for(let v of inp)stubs.push(v,v);for(let v of priv)stubs.push(v,v,v);const R=rng(0xC0FFEE);for(let i=stubs.length-1;i>0;i--){let j=R()%(i+1);[stubs[i],stubs[j]]=[stubs[j],stubs[i]];}
const pairs=Array.from({length:135},(_,i)=>[stubs[2*i],stubs[2*i+1]]);
const key=i=>Math.floor(i/3)+"|"+[...pairs[i]].sort().join(",");
function good(i){if(pairs[i][0]===pairs[i][1])return false;for(let j=0;j<135;j++)if(j!==i&&key(i)===key(j))return false;return true;}
let repairs=0;
for(;;){let i=pairs.findIndex((_,i)=>!good(i));if(i<0)break;if(repairs===200)throw Error("proper repair cap");let ok=false;for(let j=0;j<135;j++){if(j===i)continue;[pairs[i][1],pairs[j][1]]=[pairs[j][1],pairs[i][1]];if(good(i)&&good(j)){ok=true;repairs++;break;}[pairs[i][1],pairs[j][1]]=[pairs[j][1],pairs[i][1]];}if(!ok)throw Error("proper repair stuck");}
for(let i=0;i<135;i++)add("guard",[...pairs[i],tag("fo"+Math.floor(i/3),"owner")]);
let a=0;const X=Array.from({length:3},(_,m)=>Array.from({length:6},(_,j)=>tag("X"+m+"_"+j,"X")));
const ports=Array.from({length:3},(_,m)=>Array.from({length:3},(_,r)=>tag("P"+m+"_"+r,"port")));
for(let m=0;m<3;m++){const yc=Array.from({length:2},(_,j)=>tag("Yc"+m+"_"+j,"Y")),ys=Array.from({length:3},(_,j)=>tag("Ys"+m+"_"+j,"Y"));
for(let j=0;j<6;j++){add("eq",[X[m][j],yc[Math.floor(j/3)],ext[a++]]);add("eq",[X[m][j],ys[j%3],ext[a++]]);}
for(let j=0;j<3;j++)add("eq",[ports[m][j],ys[j],ext[a++]]);
}
for(let j=0;j<6;j++)add("src",[X[0][j],X[1][j],X[2][j]]);
assert(a===45);return {rows,rkind,labels:[...labels],kind,ports:ports.flat(),pairs,repairs};}
function matrix(rows,labels){const idx=new Map(labels.map((x,i)=>[x,i]));return rows.map(r=>{const a=Array(labels.length).fill(0);for(let v of r){assert(idx.has(v));a[idx.get(v)]++;}return a;});}
const T=build();assert.deepStrictEqual(T,LOCAL.template);
const pl=T.labels.filter(x=>T.kind[x]!=="port"), la=[...pl,...T.ports], Al=matrix(T.rows,la), El=elim(Al,pl.length), C=El.a.slice(El.rank).map(row=>Array.from(row.slice(pl.length)));
const cm=C.map(r=>Array.from({length:3},(_,j)=>mod(r[3*j]+r[3*j+1]+r[3*j+2])));
const contrast=C.map(r=>Array.from({length:6},(_,j)=>mod(r[3*Math.floor(j/2)]-r[3*Math.floor(j/2)+1+j%2])));
const Em=elim(cm.map((r,i)=>[...r,...contrast[i]]),3),C0=Em.a.slice(Em.rank).map(r=>Array.from(r.slice(3)));
const rado=[];for(let s=1;s<8;s++){const ids=[0,1,2].filter(j=>(s>>j)&1), cols=ids.flatMap(j=>[2*j,2*j+1]);rado.push({s,need:ids.length,rank:elim(C0.map(r=>cols.map(j=>r[j]))).rank});}
const local={privateRank:El.rank,fullRank:elim(Al).rank,constraintRows:C.length,meanRank:Em.rank,pureContrastRank:elim(C0).rank,rado,C0};assert.deepStrictEqual(local,LOCAL.result.local);
const perms=[[[0,1,2],[0,1,2],[0,1,2]],[[1,2,0],[0,2,1],[2,0,1]],[[1,0,2],[2,0,1],[0,2,1]]], grow=[],grkind=[],glabelsSet=new Set,info={};
for(let c=0;c<3;c++)for(let rid=0;rid<T.rows.length;rid++){let row=T.rows[rid].map(x=>{if(T.kind[x]==="port"){const [m,j]=x.slice(1).split("_").map(Number),n="S"+m+"_"+perms[c][m][j];info[n]={kind:"S",m};return n;}const n="c"+c+":"+x,m=(T.kind[x]==="X"?Number(x[1]):T.kind[x]==="Y"?Number(x[2]):null);info[n]={kind:T.kind[x],c,m};return n;});grow.push(row);grkind.push(T.rkind[rid]);row.forEach(x=>glabelsSet.add(x));}
const glabels=[...glabelsSet],idxg=new Map(glabels.map((x,i)=>[x,i]));assert.deepStrictEqual(glabels,GLOBAL.labels);assert.deepStrictEqual(grow.map(r=>r.map(x=>idxg.get(x))),GLOBAL.rows);assert.deepStrictEqual(grkind,GLOBAL.rowKinds);
const deg={};for(let r of grow)for(let x of r)deg[x]=(deg[x]??0)+1;
const proper=grow.every(r=>new Set(r).size===3), distinct=new Set(grow.map(r=>[...r].sort().join("|"))).size===grow.length, cubic=Object.values(deg).every(d=>d===3);
const neighbors=new Map(glabels.map(x=>[x,[]]));grow.forEach((r,i)=>r.forEach(x=>neighbors.get(x).push(i)));const seen=new Set([glabels[0]]),stack=[glabels[0]],seenR=new Set;while(stack.length){let x=stack.pop();for(let i of neighbors.get(x)){if(seenR.has(i))continue;seenR.add(i);for(let y of grow[i])if(!seen.has(y)){seen.add(y);stack.push(y)}}}
const basis=Array.from({length:5},(_,j)=>glabels.map(x=>{const z=info[x];if(j<3)return z.c===j?(z.kind==="pad"?1:z.kind==="owner"?-2:z.kind==="Y"?-1:0):0;const w=j===3?[1,0,-1]:[0,1,-1];return z.kind==="X"||z.kind==="S"?w[z.m]:z.kind==="Y"?-w[z.m]:0;}));assert.deepStrictEqual(basis,GLOBAL.basis);
const kernCheck=basis.every(v=>grow.every(r=>r.reduce((s,x)=>s+v[idxg.get(x)],0)===0)),basisRank=elim(basis).rank,rank=elim(matrix(grow,glabels)).rank;
assert(rank===580&&basisRank===5&&kernCheck&&proper&&distinct&&cubic&&seen.size===glabels.length&&seenR.size===grow.length);
const norms=glabels.map((_,i)=>basis.map(v=>v[i])),eq=(x,y)=>x.every((v,i)=>v===y[i]),repIdx=[];
for(let r=0;r<grow.length;r++){const [a,b,c]=grow[r].map(x=>norms[idxg.get(x)]);if((eq(a,b)&&a.some(Boolean))||(eq(a,c)&&a.some(Boolean))||(eq(b,c)&&b.some(Boolean)))repIdx.push(r);}
const repSet=new Set(repIdx),comps=[],visited=new Set;for(let r of repIdx){if(visited.has(r))continue;const Q=[r],Rs=[];visited.add(r);while(Q.length){const u=Q.pop();Rs.push(u);for(let x of grow[u])for(let v of neighbors.get(x))if(repSet.has(v)&&!visited.has(v)){visited.add(v);Q.push(v)}}comps.push({rows:Rs.length,kinds:[...new Set(Rs.map(i=>grkind[i]))]});}
const cb=[];for(let mask=0;mask<8;mask++){const vals=glabels.map(x=>{const z=info[x];return z.kind==="owner"?1:z.kind==="pad"?0:z.kind==="Y"?1-((mask>>z.m)&1):(mask>>z.m)&1;});const W=vals.reduce((a,b)=>a+b,0),Q=grow.filter(r=>r.reduce((s,x)=>s+vals[idxg.get(x)],0)!==1).length;cb.push({mask,W,Q});}
assert.deepStrictEqual(comps,LOCAL.result.repeatedComponents);assert.deepStrictEqual(cb,LOCAL.result.backfill);
console.log(JSON.stringify({proper,distinct,cubic,connected:true,rank,basisRank,kernCheck,repairs:T.repairs,local,repeatedComponents:comps,backfill:cb}));
