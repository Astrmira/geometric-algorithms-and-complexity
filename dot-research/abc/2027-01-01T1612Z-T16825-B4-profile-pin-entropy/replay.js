
"use strict";
function rng(seed){let x=seed>>>0;return n=>{x^=x<<13;x^=x>>>17;x^=x<<5;x>>>=0;return n===undefined?x/4294967296:Math.floor(x/4294967296*n)}}
function assert(x,m){if(!x)throw Error(m)}
function profile(A,L){let M=[0,0,0,0];for(let e of A)M[e.reduce((s,v)=>s+L[v],0)]++;return{H:L.reduce((s,x)=>s+x,0),M}}
function repair(A,L,W,bits,target){
 let n=L.length,D=Array(n).fill(0);for(let e of A)for(let v of e)D[v]++;
 let V=new Map(W.map((v,i)=>[v,bits[i]]));assert(V.size===W.length,"duplicate pin");
 for(let e of A)if(e.every(v=>V.has(v)))assert(e.some(v=>V.get(v)),"bad local cover");
 let out=L.slice(),changed=new Set;for(let [v,x]of V)if(out[v]!==x){out[v]=x;changed.add(v)}
 const initialChanges=changed.size;let stopped=0;
 for(let e of A)if(e.every(v=>!out[v])){let v=e.find(v=>!V.has(v));assert(v!==undefined,"uncoverable");out[v]=1;changed.add(v);stopped++}
 const forced=changed.size,affected=A.reduce((s,e)=>s+ +(e.some(v=>changed.has(v))),0),p=profile(A,out);assert(p.M[0]===0,"cover repair");
 let R=0,used=new Set(W);for(let v of changed)used.add(v);
 for(let j=1;j<=3;j++)while(p.M[j]>target.M[j]){
  let h=[1,2,3].find(x=>p.M[x]<target.M[x]);assert(h!==undefined,"no deficit");
  let ix=A.findIndex(e=>e.every(v=>D[v]===1&&!used.has(v))&&e.reduce((s,v)=>s+out[v],0)===j);assert(ix>=0,"no isolated slot");
  let e=A[ix];for(let k=0;k<3;k++){let v=e[k],x=+(k<h);p.H+=x-out[v];out[v]=x;used.add(v)}p.M[j]--;p.M[h]++;R++
 }
 let Vadj=0;while(p.H!==target.H){let x=+(p.H<target.H),v=out.findIndex((y,i)=>y!==x&&D[i]===0&&!used.has(i));assert(v>=0,"no isolated vertex");out[v]=x;p.H+=x?1:-1;Vadj++;used.add(v)}
 let P=profile(A,out);assert(P.H===target.H&&P.M.every((x,i)=>x===target.M[i]),"wrong totals");assert(W.every((v,i)=>out[v]===bits[i]),"pin changed");
 return{initialChanges,stopped,forced,affected,recolored:R,isolates:Vadj,hamming:out.reduce((s,x,i)=>s+ +(x!==L[i]),0),out}
}
function stock(R,nCore=12,mCore=20,k=16){
 let L=Array.from({length:nCore},()=>R(2)),A=[];for(let t=0;t<mCore;){let a=R(nCore),b=R(nCore),c=R(nCore);if(a===b||a===c||b===c)continue;let e=[a,b,c];if(e.every(v=>!L[v]))L[a]=1;A.push(e);t++}
 for(let x=0;x<=1;x++)for(let i=0;i<k;i++)L.push(x);for(let j=1;j<=3;j++)for(let i=0;i<k;i++){let s=L.length;for(let z=0;z<3;z++)L.push(+(z<j));A.push([s,s+1,s+2])}return{A,L,nCore,k}
}
function choosePins(R,L,A,m){let W=[];while(W.length<m){let x=R(L.length);if(!W.includes(x))W.push(x)}let b=W.map(()=>R(2)),map=new Map(W.map((x,i)=>[x,i]));for(let e of A)if(e.every(v=>map.has(v))&&e.every(v=>b[map.get(v)]===0))b[map.get(e[0])]=1;return{W,b}}
function aggregate(rows){let K=["initialChanges","stopped","forced","affected","recolored","isolates","hamming"],out={runs:rows.length};for(let k of K){out[k]=rows.reduce((s,r)=>s+r[k],0);out["max_"+k]=Math.max(...rows.map(r=>r[k]))}return out}
function packet(mode){let R=rng(0x51e9bc),rows=[],examples=[];
 for(let it=0;it<(mode==="small"?150:1500);it++){let {A,L,k}=stock(R,10+R(12),15+R(20),24),{W,b}=choosePins(R,L,A,R(6)+1),target=profile(A,L),j=1+R(3),h=1+R(3);if(j!==h){let d=1+R(3);target.M[j]-=d;target.M[h]+=d}target.H+=R(7)-3;let out=repair(A,L,W,b,target);rows.push(out);if(it<3)examples.push({A,L,W,b,target,result:out})}
 let {A,L,nCore}=stock(R,8,12,30),p=profile(A,L),exact=[];for(let i=0;i<nCore;i++)for(let j=i+1;j<nCore;j++)for(let k=j+1;k<nCore;k++)for(let z=0;z<8;z++){let W=[i,j,k],b=[z&1,(z>>1)&1,(z>>2)&1],ok=A.every(e=>!e.every(v=>W.includes(v))||e.some(v=>b[W.indexOf(v)]));if(!ok)continue;for(let h=0;h<3;h++){let T={H:p.H+h-1,M:p.M.slice()};if(h===0){T.M[1]--;T.M[2]++}if(h===2){T.M[3]--;T.M[1]++}exact.push(repair(A,L,W,b,T))}}
 return{random:aggregate(rows),exhaustivePinned:aggregate(exact),examples}
}
console.log(JSON.stringify(packet(process.argv[2]||"small"),null,2))
