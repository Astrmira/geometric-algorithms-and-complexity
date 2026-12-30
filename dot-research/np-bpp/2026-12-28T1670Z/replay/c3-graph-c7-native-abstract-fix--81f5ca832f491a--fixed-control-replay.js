
"use strict";const ck=(b,m)=>{if(!b)throw Error(m)};
function fact(n){let a=1n;for(let j=2;j<=n;j++)a*=BigInt(j);return a}
function binom(n,k){return fact(n)/(fact(k)*fact(n-k))}
function pow(a,b){return BigInt(a)**BigInt(b)}
let cnt=0,equalities=0;
for(let L=1;L<=32;L++)for(let a=0;a<=L;a++)for(let b=0;b<=L-a;b++){let c=L-a-b,n=[a,b,c];let left=pow(L,3*L)*n.reduce((s,x)=>s*pow(x,x),1n),right=n.reduce((s,x)=>s*pow(L-x,2*(L-x)),1n);ck(left>=right,"entropy product");let pure=n.some(x=>x===L);ck((left===right)===pure,"entropy equality");cnt++;if(pure)equalities++}
let typeChecks=0,marginalChecks=0,arrays=0;
function pop(x){let n=0;while(x){x&=x-1;n++}return n}
for(let L=1;L<=5;L++){let T=new Map(),P=new Map(),Q=1<<L;for(let a=0;a<Q;a++)for(let b=0;b<Q;b++)for(let c=0;c<Q;c++){let n=Array(8).fill(0);for(let i=0;i<L;i++)n[((a>>i)&1)+2*((b>>i)&1)+4*((c>>i)&1)]++;let s=n.join(","),m=[pop(a),pop(b),pop(c)].join(",");T.set(s,(T.get(s)||0)+1);P.set(m,(P.get(m)||0)+1);arrays++}for(let [s,k] of T){let n=s.split(",").map(Number);ck(BigInt(k)===fact(L)/n.reduce((v,a)=>v*fact(a),1n),"multinomial");typeChecks++}for(let [s,k] of P){let a=s.split(",").map(Number);ck(BigInt(k)===a.reduce((v,b)=>v*binom(L,b),1n),"marginal denominator");marginalChecks++}}
let col=[0,1,0,2,0,2,1,2,1],rows=Array.from({length:9},()=>[]);for(let e=0;e<9;e++){let i=Math.floor(e/3),j=e%3;rows[i].push(e);rows[3+j].push(e);rows[6+col[e]].push(e)}ck(rows.every(r=>r.length===3&&new Set(r).size===3)&&new Set(rows.map(r=>r.join(","))).size===9,"base proper/distinct");let deg=Array(9).fill(0);for(let r of rows)for(let e of r)deg[e]++;ck(deg.every(x=>x===3),"cubic");ck(col.every((_,e)=>rows.slice(6).filter(r=>r.includes(e)).length===1),"dual exact");let legal=0,minD=9,targets=0,hist={};for(let x=0;x<512;x++){let a=rows.map(r=>r.reduce((s,e)=>s+((x>>e)&1),0));if(a.every(v=>v===1))targets++;if(pop(x)<=3){legal++;let D=a.filter(v=>v%2===0).length,P=a.filter(v=>v!==1).length;ck(2*P<=3*D,"legal bad bound");minD=Math.min(minD,D);hist[D]=(hist[D]||0)+1}}ck(targets===0&&minD>0,"base NO");
return {localEntropy:{integerProfileChecks:cnt,pureEqualities:equalities,maxDenominator:32},localType:{arrays,typeChecks,marginalChecks,maxSheets:5},base:{N:9,legalWords:legal,exactTargets:targets,minimumLegalD:minD,dualExact:true,legalDefectHistogram:hist}};
