
"use strict";
const mod=(x,p=3)=>((x%p)+p)%p,add=(a,b,p=3)=>a.map((x,j)=>mod(x+b[j],p)),key=a=>a.join(""),z=n=>Array(n).fill(0);
function tuples(sizes){return sizes.reduce((A,n)=>A.flatMap(a=>Array.from({length:n},(_,j)=>[...a,j])),[[]]);}
function checkBank(name,B,p,r){
 const T=tuples(B.map(M=>M.length)),sums=T.map(a=>a.reduce((v,j,i)=>add(v,B[i][j],p),z(r))),fib=new Map();
 for(let i=0;i<T.length;i++){const k=key(sums[i]);if(!fib.has(k))fib.set(k,[]);fib.get(k).push(T[i]);}
 let checks=0,max=0,maxW=null,ratioMin=Infinity;const cap=(p-1)*r;
 for(const [k,L]of fib){ratioMin=Math.min(ratioMin,L.length/T.length);for(let j=0;j<T.length;j++){const a=T[j];let dist=Infinity,w=null;for(const b of L){const v=b.reduce((s,x,i)=>s+Number(x!==a[i]),0);if(v<dist){dist=v;w=b;}}if(dist>cap)throw Error("arbitrary tuple-to-fiber Davenport");if(dist>max){max=dist;maxW={from:a,to:w,residue:k};}checks++;}}
 const maxL=Math.max(...B.map(M=>M.length)),D=Math.min(cap,B.length);let ball=1n,choose=1n;for(let j=1;j<=D;j++){choose=choose*BigInt(B.length-j+1)/BigInt(j);ball+=choose*BigInt(maxL-1)**BigInt(j);}
 for(const L of fib.values())if(BigInt(L.length)*ball<BigInt(T.length))throw Error("uniform Hamming ball density");
 return {name,p,r,packets:B.length,tuples:T.length,syndromes:fib.size,distanceChecks:checks,maxDistance:max,bound:cap,maxW,uniformMinMass:ratioMin,ball:String(ball)};
}
const B1=[[[0,0],[1,0],[0,1]],[[0,0],[2,1]],[[0,0],[1,1]],[[0,0],[0,2],[1,2]],[[0,0],[2,0]],[[0,0],[2,2]]];
const B2=Array.from({length:6},(_,j)=>[z(3),Array.from({length:3},(_,i)=>Number(i===Math.floor(j/2)))]);
const B3=[[[0,0,0],[1,1,0],[2,1,1]],[[0,0,0],[1,0,1]],[[0,0,0],[0,1,1],[0,2,0]],[[0,0,0],[1,2,1]],[[0,0,0],[2,1,0]],[[0,0,0],[2,2,2]]];
function source(t){const n=6*t,C=[];for(let i=0;i<n;i++)C.push([[i,1],[(i+1)%n,0],[(i+2)%n,0]]);for(let b=0;b<n;b+=6){C.push([[b,1],[b+1,1],[b+2,1]]);for(const [a,x,y]of [[3,0,4],[4,1,5],[5,2,3]])C.push([[b+a,1],[b+x,0],[b+y,0]]);}
 const S=Array.from({length:n},()=>[0,0]),neigh=Array.from({length:n},()=>new Set());for(const c of C){if(new Set(c.map(x=>x[0])).size!==3)throw Error("proper");for(const [v,s]of c){S[v][s]++;for(const [w]of c)if(w!==v)neigh[v].add(w);}}if(S.some(a=>a[0]!==3||a[1]!==2)||new Set(C.map(c=>c.map(x=>x.join(":")).sort().join(","))).size!==C.length)throw Error("exact5");
 const I=[];for(let i=0;i<n;i++)if(I.every(j=>!neigh[j].has(i)))I.push(i);if(I.length<n/11)throw Error("disjoint neighborhood bound");const occ=I.map(v=>C.flatMap((c,i)=>c.flatMap(([w,s],j)=>w===v?[{i,j,s}]:[])));const sets=occ.map(A=>new Set(A.map(x=>x.i)));for(let i=0;i<sets.length;i++)for(let j=0;j<i;j++)if([...sets[i]].some(v=>sets[j].has(v)))throw Error("disjoint clauses");
 return {n,C,I,occ};
}
function conf(S,a){const T=Array.from({length:S.n},()=>[0,0]);for(let i=0;i<S.C.length;i++){const [v,s]=S.C[i][a[i]];T[v][s]++;}const B=T.filter(v=>v[0]&&v[1]).length,x=T.map(v=>Number(v[1]>v[0])),U=S.C.filter(c=>!c.some(([v,s])=>x[v]===s)).length;
 if(U>2*B)throw Error("selector majority conversion");return {B,U};}
function exactSource(){
 const S=source(1),J=S.C.length,T=tuples(Array(J).fill(3)),D=new Map();let sumB=0,B0=0,sumU=0;
 // Two actual additive syndrome coordinates built from selected literal sign and clause-position parity.
 for(const a of T){const {B,U}=conf(S,a);sumB+=B;sumU+=U;if(!B)B0++;const v=a.reduce((x,j,i)=>{const [w,s]=S.C[i][j];return [mod(x[0]+s),mod(x[1]+w+j+i)];},[0,0]),k=key(v);if(!D.has(k))D.set(k,{n:0,zero:0,sumB:0});const o=D.get(k);o.n++;o.sumB+=B;if(!B)o.zero++;}
 const ball=Array.from({length:5},(_,j)=>{let u=1;for(let i=0;i<j;i++)u=u*(J-i)/(i+1);return u*2**j;}).reduce((a,b)=>a+b,0);
 for(const o of D.values())if(o.n*ball<T.length||o.zero*T.length>B0*ball*o.n)throw Error("condition density transfer");
 const p0=S.C.map(()=>0),modal=conf(S,p0);if(modal.B*T.length>9*sumB)throw Error("modal conflicts");
 return {n:S.n,clauses:J,selectors:T.length,disjointVariables:S.I,allIndependentZeroConflicts:B0,meanConflicts:sumB/T.length,meanDecodedU:sumU/T.length,modal,rank2ConditionBall:ball,conditionFibers:Object.fromEntries(D)};
}
function RNG(seed){let s=seed>>>0;return k=>{const lim=0x100000000-(0x100000000%k);while(1){s^=s<<13;s^=s>>>17;s^=s<<5;s>>>=0;if(s<lim)return s%k;}};}
const S=source(32),rng=RNG(0x5e1ec70);const samples=Array.from({length:64},()=>conf(S,S.C.map(()=>rng(3))));
return {banks:[checkBank("rank2 mixed menus",B1,3,2),checkBank("rank3 sharp",B2,3,3),checkBank("rank3 mixed menus",B3,3,3)],exactSource:exactSource(),largeSource:{n:S.n,clauses:S.C.length,disjointVariables:S.I.length,samples,minB:Math.min(...samples.map(x=>x.B)),maxB:Math.max(...samples.map(x=>x.B)),meanB:samples.reduce((s,x)=>s+x.B,0)/samples.length}};
