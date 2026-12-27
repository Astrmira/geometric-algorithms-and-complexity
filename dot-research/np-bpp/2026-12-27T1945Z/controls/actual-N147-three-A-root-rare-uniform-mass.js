'use strict';
// Actual three-A-class central-hub cubic rare-uniform-mass carrier.
const t=4,h=t*t,id=(p,q)=>((p+t)%t)*t+((q+t)%t),trip=[],removed=[];
for(let p=0;p<t;p++)for(let q=0;q<t;q++){const x=[id(p,q),id(p+1,q),id(p,q+1)];if((p===1&&q===0)||(p===2&&q===2))removed.push(x);else trip.push(x)}
if(new Set(removed.flat()).size!==6)throw Error("removed overlap");
let next=0,rows=[],classes=[],rowClass=[],hub=[];
for(let c=0;c<3;c++){const A=trip.map(()=>next++),special=Array.from({length:3},()=>next++),pq=Array.from({length:h},()=>[next++,next++]);classes.push({A,special});hub.push(pq);trip.forEach((vs,j)=>{for(const v of vs){rows.push([A[j],...pq[v]]);rowClass.push(c)}});for(let j=0;j<3;j++)for(const e of removed){rows.push([special[j],...pq[e[j]]]);rowClass.push(c)}}
for(let j=0;j<3;j++)rows.push(classes.map(a=>a.special[j]));const N=next,degree=Array(N).fill(0);rows.forEach(r=>r.forEach(v=>degree[v]++));if(N!==9*h+3||rows.length!==N||degree.some(d=>d!==3)||rows.some(r=>new Set(r).size!==3))throw Error("not cubic");
let M=rows.map(r=>r.reduce((s,v)=>s^(1n<<BigInt(v)),0n)),rank=0;for(let j=0;j<N;j++){const b=1n<<BigInt(j);let i=rank;while(i<N&&!(M[i]&b))i++;if(i===N)continue;[M[i],M[rank]]=[M[rank],M[i]];for(let p=rank+1;p<N;p++)if(M[p]&b)M[p]^=M[rank];rank++}if(N-rank!==3*h+2)throw Error("nullity");
let exact=0n,core=[];for(let b=0;b<8;b++){const aa=Array.from({length:3},(_,i)=>(b>>i)&1);if(aa.reduce((s,v)=>s^v,0)!==1)continue;const x=Array(N).fill(0);for(let c=0;c<3;c++){for(const v of classes[c].A.concat(classes[c].special))x[v]=aa[c];for(const[p,q]of hub[c]){x[p]=0;x[q]=1^aa[c]}}
 if(rows.some(r=>r.reduce((s,v)=>s^x[v],0)!==1))throw Error("odd");const good=rows.every(r=>r.reduce((s,v)=>s+x[v],0)===1);const count=good?2n**BigInt(h*aa.filter(x=>x===0).length):0n;exact+=count;core.push({aa,exact:String(count)})}
if(exact!==3n*2n**BigInt(2*h))throw Error("exact count");
const Aroot=new Set(classes.flatMap(c=>c.A.concat(c.special)));if(rows.some(r=>!r.some(v=>Aroot.has(v))))throw Error("A cover");const o={t,h,N,rank,nullity:N-rank,core,exactWords:String(exact),uniformOddWords:String(1n<<BigInt(N-rank)),uniformExactMass:"(3/4)*2^(-h)",allRowsHitAClass:true,allPass:true};if(typeof console!=="undefined")console.log(JSON.stringify(o,null,2));o;
