
"use strict";
function assert(x,msg="assert"){if(!x)throw Error(msg)}
const B=x=>BigInt(x),abs=x=>x<0n?-x:x,sig=x=>x>0n?1:x<0n?-1:0;
function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n)}
function comb(n,k){let S=[];function go(i,a){if(a.length===k){S.push(a.slice());return}for(let j=i;j<=n-k+a.length;j++){a.push(j);go(j+1,a);a.pop()}}go(0,[]);return S}
function det(M){if(!M.length)return 1n;let A=M.map(x=>x.slice()),n=A.length,sign=1n,old=1n;for(let k=0;k<n-1;k++){let p=k;while(p<n&&A[p][k]===0n)p++;if(p===n)return 0n;if(p!==k){[A[p],A[k]]=[A[k],A[p]];sign=-sign}let z=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let t=A[i][j]*z-A[i][k]*A[k][j];assert(t%old===0n);A[i][j]=t/old}for(let i=k+1;i<n;i++)A[i][k]=0n;old=z}return sign*A[n-1][n-1]}
function kerRows(A){return A.map((_,i)=>(i%2?-1n:1n)*det(A.filter((_,j)=>j!==i)))}
function support(A){let n=A[0].length;return Array.from({length:n},(_,j)=>(j%2?-1n:1n)*det(A.map(r=>r.filter((_,k)=>k!==j))))}
function key(a){return a.join(",")}
function Pset(n,m){let parts=[];function go(A,blocks){if(!A.length){parts.push(blocks.slice());return}for(let I of comb(A.length-1,m-1)){let S=[A[0],...I.map(i=>A[i+1])];blocks.push(S);go(A.filter(a=>!S.includes(a)),blocks);blocks.pop()}}go(Array.from({length:n},(_,i)=>i),[]);return parts}

function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function lcm(a,b){return abs(a/gcd(a,b)*b)}
function facets(rows){let d=rows[0].length-1,N=rows.length,F=[],normal=[];for(let I of comb(N,d)){let c=support(I.map(a=>rows[a])),s=rows.filter((_,j)=>!I.includes(j)).map(r=>sig(dot(r,c)));assert(s.every(x=>x!==0),"nongp");if(s.every(x=>x===s[0])){if(s[0]<0)c=c.map(x=>-x);F.push(I);normal.push(c)}}return {F,normal}}
function subset(A,B0){return A.every(a=>B0.includes(a))}

function rankMap(A){let r=[];A.forEach((x,j)=>r[x]=j);return r}
function graph(A){let S=Array.from({length:A.length},(_,i)=>i),E=new Set();for(let a of A){if(S.length>=2)for(let i=0;i<S.length;i++)E.add(key([S[i],S[(i+1)%S.length]].sort((a,b)=>a-b)));S=S.filter(x=>x!==a)}return E}
function facetSub(rows,S){let g=facets(S.map(a=>rows[a]));return {F:g.F.map(I=>I.map(i=>S[i])),normal:g.normal}}
function visibleCount(rows,S,b){let sub=S.filter(x=>x!==b),{F,normal}=facetSub(rows,sub);return F.filter((I,j)=>dot(normal[j],rows[b])<0n).length}
function firstLift(A,sa){let n=A.length,r=rankMap(A),base=B(1000*(n+1)**4);return Array.from({length:n},(_,i)=>[1n,B(i),B(i*i),B(sa[i])*base**B(n-r[i])])}
function secondLift(Q,O,sb){let n=Q.length,r=rankMap(O),mx=1n;for(let I of comb(n,4)){let x=abs(det(I.map(a=>Q[a])));assert(x>0n);if(x>mx)mx=x}
 // Q rows all homogeneous with positive heights. Normalize to common denominator before lex weights.
 let L=Q.reduce((x,a)=>lcm(x,a[0]),1n),P=Q.map(a=>a.map(x=>x*L/a[0]));mx=1n;for(let I of comb(n,4)){let x=abs(det(I.map(a=>P[a])));if(x>mx)mx=x}let base=10n*mx+1n;
 return P.map((a,i)=>[...a,B(sb[i])*base**B(n-r[i])])}
function fanInfo(A,sa,S){let order=A.filter(a=>S.includes(a)),x=order[0],j=1;while(j<order.length&&sa[order[j]]===sa[x])j++;let centers=[x];if(j<order.length)centers.push(order[j]);return {centers,J:j,order}}
function check(Q,O,sb,meta=null,subCache=null){let n=Q.length,rows=secondLift(Q,O,sb),F=facets(rows).F,v={},checks=0;
 for(let j=0;j<n-4;j++){let S=O.slice(j),b=O[j],S0=S.slice(1);let old=subCache?subCache.get(key(S.slice().sort((a,b)=>a-b))):facetSub(Q,S);
 let vb=subCache?old.v[b]:visibleCount(Q,S,b);v[S.length]=vb;let db=old.F.filter(I=>I.includes(b)).length;assert(vb===db-2,"Euler");checks++}
 let t=n-1;while(t>=5&&sb[O[n-t]]===sb[O[0]])t--;if(t<5)t=4;
 let expected=2*n-6;for(let s=t+1;s<=n-1;s++)expected+=v[s];expected+=t===4?1:2*t-6-v[t];assert(F.length===expected,"facet exact count");
 let runs=n-t;let bound=4*n+Object.values(v).reduce((a,b)=>a+b,0);assert(F.length<=bound);
 let gResult=null;
 if(meta){let {A,sa}=meta,rB=rankMap(O),E=new Set(),first=O[0],second=t>=5?O[n-t]:null,debt=0,uncovered=0,triangleChecks=0;
 let stars=[first];if(second!==null)stars.push(second);for(let c of stars)for(let x=0;x<n;x++)if(x!==c)E.add(key([c,x].sort((a,b)=>a-b)));
 let outMap=new Map();
 for(let j=0;j<n-4;j++){let b=O[j],S=O.slice(j+1),info=fanInfo(A,sa,S);debt+=info.J;
 let base=facetSub(Q,S).F,ears=base.filter(I=>!I.some(a=>info.centers.includes(a)));assert(ears.length<=info.J,"fan-ears");triangleChecks+=base.length;
 outMap.set(b,{...info,base,ears});for(let a of info.centers)E.add(key([a,b].sort((a,b)=>a-b)))}
 for(let I of F){if(I.some(a=>stars.includes(a)))continue;let b=I.reduce((x,y)=>rB[x]<rB[y]?x:y),R=I.filter(x=>x!==b);if(!outMap.has(b)){assert(t===4&&rB[b]===n-4);E.add(key([I[0],I[1]]));continue}let info=outMap.get(b),S=O.slice(rB[b]+1);assert(info.base.some(J=>key(J.slice().sort((a,b)=>a-b))===key(R)),"push horizon triangle");
 if(!R.some(a=>info.centers.includes(a))){assert(info.ears.some(J=>key(J.slice().sort((a,b)=>a-b))===key(R)));E.add(key([R[0],R[1]]));uncovered++}}
 assert(E.size<=4*n+debt);assert(F.every(I=>I.some((a,j)=>I.slice(j+1).some(b=>E.has(key([a,b]))))));let Agraph=new Set([...graph(A),...graph(O)]),notHit=F.filter(I=>!I.some((a,j)=>I.slice(j+1).some(b=>Agraph.has(key([a,b])))));
 gResult={edges:E.size,debt,uncovered,triangleChecks,oldGraphsMiss:notHit};
 }
 return {N:n,order:O,secondSigns:sb,v,t,facets:F.length,expected,bound,checks,graph:gResult,facetLabels:F}
}
let seed=398941;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
function perm(n){let A=Array.from({length:n},(_,i)=>i);for(let j=n-1;j>0;j--){let k=rnd()%(j+1);[A[j],A[k]]=[A[k],A[j]]}return A}
function randSigns(n){return Array.from({length:n},()=>rnd()>>>30&1?1:-1)}
function sphereQ(n){let P=[];while(P.length<n){let x=B(rnd()%43)-21n,y=B(rnd()%37)-18n,q=x*x+y*y+1n,R=[q,2n*x,2n*y,q-2n];if(P.some(a=>a.slice(1).every((z,j)=>z*R[0]===R[j+1]*a[0])))continue;if(P.length>=3&&comb(P.length,3).some(I=>det([...I.map(a=>P[a]),R])===0n))continue;P.push(R)}return P}
function cache(Q){let n=Q.length,M=new Map(),tests=0;for(let s=4;s<=n;s++)for(let S of comb(n,s)){let q=facetSub(Q,S),v={};if(s>=5){let sum=0;for(let b of S){let z=visibleCount(Q,S,b);assert(z===q.F.filter(I=>I.includes(b)).length-2);v[b]=z;sum+=z;tests++}assert(sum===4*s-12)}M.set(key(S),{...q,v})}return {M,tests}}
function permSum(Q){let n=Q.length,{M,tests}=cache(Q),sum=0,count=0,min=Infinity,max=0;
 function go(A,left,score){if(left.length===4){let f=2*n-5+score;sum+=f;count++;min=Math.min(min,f);max=Math.max(max,f);return}for(let b of left){let add=left.length===n?0:M.get(key(left)).v[b];go([...A,b],left.filter(x=>x!==b),score+add)}}
 go([],Array.from({length:n},(_,i)=>i),0);let denom=1n;for(let j=1;j<=n-1;j++)denom=lcm(denom,B(j));let exp=6n*B(n)*denom-12n*Array.from({length:n-1},(_,i)=>denom/B(i+1)).reduce((a,b)=>a+b,0n);assert(B(sum)*denom===B(count)*exp);return {n,tests,count,sum,min,max,expectedNumerator:String(exp),expectedDenominator:String(denom)}
}
let sphere=sphereQ(8),S=cache(sphere),sphereChecks=[];for(let j=0;j<24;j++)sphereChecks.push(check(sphere,perm(8),j%3===0?Array(8).fill(1):randSigns(8),null,S.M));
let poly=[];for(let n of [7,9,12,15])for(let j=0;j<8;j++){let A=perm(n),sa=j%4===0?Array(n).fill(1):randSigns(n),O=perm(n),sb=j%3===0?Array(n).fill(1):randSigns(n),Q=firstLift(A,sa);poly.push({n,A,sa,...check(Q,O,sb,{A,sa})})}
let A=[0,2,5,4,10,12,1,8,14,7,9,13,6,3,11],O=[6,10,4,8,12,3,0,9,7,13,5,1,2,14,11],sa=[1,-1,1,1,1,1,-1,-1,-1,1,1,-1,-1,-1,1],sb=[1,-1,-1,1,-1,-1,1,1,1,1,-1,1,1,-1,-1],counter=check(firstLift(A,sa),O,sb,{A,sa});assert(counter.graph.oldGraphsMiss.some(I=>key(I)==="3,7,10,12"));
let result={sphereRows:sphere.map(r=>r.map(String)),sphereChecks,allPermutation:permSum(sphere),poly,counter:{A,sa,...counter}};
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(result));