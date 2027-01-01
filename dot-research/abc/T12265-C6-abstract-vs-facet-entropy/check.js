"use strict";
const A=(x,m)=>{if(!x)throw Error(m)};
function comb(n,k){let out=[];function rec(a,p){if(p.length===k){out.push(p.slice());return;}for(let j=a;j+k-p.length<=n;j++){p.push(j);rec(j+1,p);p.pop();}}rec(0,[]);return out;}
function C(n,k){if(k<0||n<k)return 0n;let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x;}
function pop(x){let n=0;while(x){x&=x-1;n++;}return n;}
function alpha(n,E,alive){let best=0;for(let s=0;s<(1<<n);s++)if((s&alive)===s&&pop(s)>best&&E.every(e=>(e&s)!==e))best=pop(s);return best;}
function cycles(n,E,g,alive){let out=[];
 for(let start=0;start<n;start++){if(!(alive&(1<<start)))continue;
  function rec(V,I){let x=V[V.length-1];for(let i=0;i<E.length;i++){if(I.includes(i)||!(E[i]&(1<<x)))continue;for(let y=0;y<n;y++){if(y===x||!(E[i]&(1<<y))||!(alive&(1<<y)))continue;
    if(y===start&&V.length>=2){out.push({V:V.slice(),I:I.concat(i)});}
    else if(V.length<g&&y>start&&!V.includes(y)){V.push(y);I.push(i);rec(V,I);I.pop();V.pop();}
   }}
  }rec([start],[]);
 }return out;
}
let stats={banks:[],hypergraphs:0,cycleChecks:0,inducedAlphaChecks:0,inverseFiberChecks:0,independenceProbabilityChecks:0};
for(let [n,m,g] of [[6,2,3],[6,3,3],[7,2,4],[7,3,4]]){
 let B=comb(n,4).map(e=>e.reduce((s,x)=>s|(1<<x),0)),ALL=comb(B.length,m),P=new Map(),ind=Array(n+1).fill(0),maxr=0,maxDelta=0,cycleTotal=0;
 for(let I of ALL){
  let E=I.map(i=>B[i]),alive=(1<<n)-1,old=cycles(n,E,g,alive),del=0;
  for(let c of old)del|=1<<c.V[0];
  let keep=alive^del,F=E.filter(e=>(e&keep)===e),r=pop(del),deg=Array.from({length:n},(_,i)=>E.filter(e=>e&(1<<i)).length),D=Math.max(...deg);
  A(!cycles(n,F,g,keep).length,"short cycles gone");A(E.length-F.length<=r*D,"degree loss bound");A(alpha(n,F,keep)<=alpha(n,E,alive),"alpha monotonic");
  stats.cycleChecks+=old.length;stats.inducedAlphaChecks++;cycleTotal+=old.length;maxr=Math.max(maxr,r);maxDelta=Math.max(maxDelta,D);
  let ren=Array(n).fill(-1),t=0;for(let i=0;i<n;i++)if(keep&(1<<i))ren[i]=t++;
  let newF=F.map(e=>{let z=0;for(let i=0;i<n;i++)if(e&(1<<i))z|=1<<ren[i];return z}).sort((a,b)=>a-b);
  let key=t+"|"+newF.join(",");P.set(key,(P.get(key)||0)+1);
  for(let s=0;s<=n;s++){let S=(1<<s)-1;if(E.every(e=>(e&S)!==e))ind[s]++;}
 }
 for(let [key,c] of P){let [n2,body]=key.split("|"),r=n-Number(n2),m2=body?body.split(",").length:0;let upper=C(n,r)*C(B.length,m-m2);A(BigInt(c)<=upper,"inverse fiber");stats.inverseFiberChecks++;}
 for(let s=0;s<=n;s++) {A(BigInt(ind[s])===C(B.length-Number(C(s,4)),m),"uniform fixed-size independence probability");stats.independenceProbabilityChecks++;}
 stats.hypergraphs+=ALL.length;stats.banks.push({n,m,g,all:ALL.length,outputs:P.size,maxDeleted:maxr,maxDelta,orderedCycles:cycleTotal});
}
console.log(JSON.stringify(stats,null,2));
