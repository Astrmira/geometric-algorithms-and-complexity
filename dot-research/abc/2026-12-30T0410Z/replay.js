
"use strict";
const A=(x,m)=>{if(!x)throw Error(m||"assert")},S=65536n,gm=S/8n,step=S/1024n,abs=x=>x<0n?-x:x;
function rng(seed){let x=seed>>>0;return n=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return(x>>>7)%n}}
const rnd=z=>{let a=abs(z);return(z<0n?-1n:1n)*((2n*a+step)/(2n*step))*step};
const evalp=(a,t)=>a.reduceRight((z,x)=>z*BigInt(t)+x,0n);
const key=a=>a.join(",");
function pFromRoots(R){let p=[1n];for(const r of R){let q=Array(p.length+1).fill(0n);for(let i=0;i<p.length;i++){q[i]-=p[i]*BigInt(r);q[i+1]+=p[i]}p=q}return[0n,...p.map((x,i)=>x*60n/BigInt(i+1))]}
function stock(){let P=[],r=rng(1);for(let t=-8;t<=8;t++)for(let i=0;i<4;i++){let f=1n<<BigInt(Math.max(0,(i+t+100)%8-4)),z=[BigInt(r(3000)-1500)*f,BigInt(r(3000)-1500)*f],j=0;while(abs(z[0])+abs(z[1])>1024n*(1n<<BigInt(j)))j++;P.push({t,z,h:z.map(rnd),j})}P.push({...P[10]});return P}
const P=stock(),Q=[],R=[[],[0],[1],[-1,1],[0,0],[-1,0,1],[-2,-2,1],[-3,-1,0,2]],V=[[0n,0n],[4n,0n],[-4n,0n],[3n,-3n],[-2n,4n],[0n,-4n]];
function score(q,i,rounded){let x=P[i],v=rounded?x.h:x.z;return evalp(q.p,x.t)*S+q.v[0]*v[0]+q.v[1]*v[1]}
for(const rr of R)for(const sg of [1n,-1n])for(const v of V)for(const b of [-2n,-1n,0n,1n,2n]){let p=pFromRoots(rr).map(x=>sg*x);p[0]=b;let q={p,v,roots:[...new Set(rr)].sort((a,b)=>a-b)};if(P.every((_,i)=>abs(score(q,i,false))>=gm))Q.push(q)}
for(const v of V)for(const b of [-2n,-1n,1n,2n]){let q={p:[b],v,roots:[]};if(P.every((_,i)=>abs(score(q,i,false))>=gm))Q.push(q)}
const layers=new Map();for(let i=0;i<P.length;i++){let j=P[i].j;if(!layers.has(j))layers.set(j,[]);layers.get(j).push(i)}
function Bins(ids){let b=new Map();for(const i of ids){let ky=key(P[i].h.map(String));if(!b.has(ky))b.set(ky,[]);b.get(ky).push(i)}for(const ar of b.values())ar.sort((a,b)=>P[a].t-P[b].t||a-b);return b}
function Inventory(ids,L){let b=Bins(ids),T=[...new Set(ids.map(i=>P[i].t))].sort((a,b)=>a-b),I=new Set();for(const s of [0,1])for(const t of [null,...T])for(const eq of [false,true]){let C=[];for(const ar of b.values()){let x=ar.filter(i=>t===null||(s===0?(eq?P[i].t>=t:P[i].t>t):(eq?P[i].t<=t:P[i].t<t)));C.push(...(s===0?x.slice(0,L):x.slice(-L)))}A(C.length<=L*b.size);I.add(key(C.sort((a,b)=>a-b)))}A(I.size<=4*(T.length+1));return{b,I}}
const total={margins:0,positive:0,negative:0,rootHits:0,rootMisses:0,monotone:0,aux:0,restricted:0,shallow:0,inventory:0,maxList:0,binOrders:0,candidateChecks:0,nontrivialShallow:0},stats=[];
for(const [j,ids] of layers){
  let aux=[];
  for(const q of Q){
    let hits=[];
    for(const i of ids){let a=score(q,i,false),b=score(q,i,true);A(abs(a)>=gm&&(a>0n)===(b>0n)&&b!==0n,"strict actual signs");total.margins++;if(a>0){total.positive++;hits.push(i);if(q.roots.includes(P[i].t))total.rootHits++}else{total.negative++;if(q.roots.includes(P[i].t))total.rootMisses++}}
    const R=[null,...q.roots,null],seen=[];
    for(let j=0;j+1<R.length;j++){
      let lo=R[j],hi=R[j+1],J=ids.filter(i=>(lo===null||P[i].t>=lo)&&(hi===null||P[i].t<hi)),sorted=J.slice().sort((a,b)=>P[a].t-P[b].t||a-b),vals=sorted.map(i=>evalp(q.p,P[i].t));
      let inc=vals.every((x,i)=>i===0||vals[i-1]<=x),dec=vals.every((x,i)=>i===0||vals[i-1]>=x);A(inc||dec,"continuous derivative-root interval");
      // derivative evaluated at an interior rational half-integer.
      let t2=lo===null?(hi===null?0:2*hi-1):hi===null?2*lo+1:lo+hi,der=0n;
      for(let r=1;r<q.p.length;r++)der+=BigInt(r)*q.p[r]*BigInt(t2)**BigInt(r-1)*(2n**BigInt(q.p.length-r-1));
      if(der>0n)A(inc);if(der<0n)A(dec);
      total.monotone++;
      let H=J.filter(i=>score(q,i,true)>0n);A(H.every(i=>score(q,i,false)>0n));seen.push(...H);aux.push({J,H,lo,hi,inc});
    }
    A(new Set(seen).size===seen.length&&key(seen.sort((a,b)=>a-b))===key(hits.sort((a,b)=>a-b)),"disjoint exact trace union");
  }
  total.aux+=aux.length;let st={j,labels:ids.length,aux:aux.length,shallow:0};
  for(const rr of [ids,ids.filter((_,i)=>i%3!==0),ids.filter((_,i)=>i%2!==0)]){
    if(!rr.length)continue;total.restricted++;let RS=new Set(rr);
    for(const L of [1,2,4]){
      let {b,I}=Inventory(rr,L);total.inventory+=I.size;
      for(const q of aux){
        const H=q.H.filter(i=>RS.has(i)),HS=new Set(H),JS=new Set(q.J);
        for(const ar of b.values()){
          const J=ar.filter(i=>JS.has(i)),S=J.filter(i=>HS.has(i)),expect=q.inc?J.slice(J.length-S.length):J.slice(0,S.length);
          A(key(S)===key(expect),"actual rounded prefix/suffix of restricted height bin");total.binOrders++;
        }
        if(H.length>L)continue;total.shallow++;st.shallow++;if(H.length)total.nontrivialShallow++;
        const cand=[];for(const ar of b.values()){
          const F=q.inc?ar.filter(i=>q.hi===null||P[i].t<q.hi):ar.filter(i=>q.lo===null||P[i].t>=q.lo);
          cand.push(...(q.inc?F.slice(-L):F.slice(0,L)))
        }
        A(H.every(i=>cand.includes(i)),"one-endpoint candidate contains true auxiliary hits");
        A(I.has(key(cand.slice().sort((a,b)=>a-b))),"candidate belongs to precomputed one-endpoint sweep");
        total.maxList=Math.max(total.maxList,cand.length);total.candidateChecks++;
      }
    }
  }stats.push(st);
}
const result={points:P.length,distinctKeys:new Set(P.map(p=>p.t)).size,tests:Q.length,meanL1ErrorInMarginUnits:Number(P.reduce((s,p)=>s+abs(p.z[0])+abs(p.z[1]),0n))/(P.length*1024),...total,stats};
console.log(JSON.stringify(result,null,2));

