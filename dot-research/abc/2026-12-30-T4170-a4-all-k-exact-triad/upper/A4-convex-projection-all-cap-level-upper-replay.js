'use strict';
let checks=0;const ck=x=>{if(!x)throw Error('assert '+checks);checks++};
const abs=x=>x<0n?-x:x,sign=x=>x<0n?-1:x>0n?1:0,ori=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),key=(i,j)=>i<j?i+','+j:j+','+i;
function comb(A,k,fn,s=0,V=[]){if(!k){fn(V.slice());return}for(let i=s;i<=A.length-k;i++){V.push(A[i]);comb(A,k-1,fn,i+1,V);V.pop()}}
function lift(P,i,j,k,l){let a=P[i],b=P[j],c=P[k],d=P[l],D=ori(a,b,c);return (D*d[2]-ori(b,c,d)*a[2]-ori(c,a,d)*b[2]-ori(a,b,d)*c[2])*BigInt(sign(D))}
function generic(P){let A=P.map((_,i)=>i),valid=true;comb(A,3,([i,j,k])=>{if(ori(P[i],P[j],P[k])===0n)valid=false});if(!valid)return false;comb(A,4,([i,j,k,l])=>{if(lift(P,i,j,k,l)===0n)valid=false});return valid}
function projHull(P,A){let S=A.slice().sort((i,j)=>P[i][0]!==P[j][0]?sign(P[i][0]-P[j][0]):sign(P[i][1]-P[j][1]));const half=S=>{let H=[];for(let i of S){while(H.length>=2&&ori(P[H[H.length-2]],P[H[H.length-1]],P[i])<=0n)H.pop();H.push(i)}return H};let L=half(S),U=half(S.slice().reverse());return [...L.slice(0,-1),...U.slice(0,-1)]}
let facetTests=0;
function hull(P,A){let V=new Set(),E=new Set(),T=[];comb(A,3,([i,j,k])=>{facetTests++;for(let l of A)if(l!==i&&l!==j&&l!==k&&lift(P,i,j,k,l)<0n)return;
 V.add(i);V.add(j);V.add(k);E.add(key(i,j));E.add(key(i,k));E.add(key(j,k));T.push([i,j,k])});
 let b=projHull(P,A).length;ck(E.size===3*V.size-b-3);return {V,E,T,b};
}
let feasibility=0,elims=0;
function feasible(rows){let pos=[],neg=[],zero=[];for(let r of rows){if(r[1]>0n)pos.push(r);else if(r[1]<0n)neg.push(r);else zero.push([r[0],r[2]])}
 let lo=null,hi=null;
 function bound(A,C){elims++;if(A===0n)return C>0n;if(A>0n){if(hi===null||C*hi[1]<hi[0]*A)hi=[C,A]}else{A=-A;C=-C;if(lo===null||C*lo[1]>lo[0]*A)lo=[C,A]}return lo===null||hi===null||lo[0]*hi[1]<hi[0]*lo[1]}
 for(let [a,c] of zero)if(!bound(a,c))return false;
 for(let [a,b,c] of neg)for(let [d,e,f] of pos)if(!bound(a*e-d*b,c*e-f*b))return false;
 return true;
}
function traces(P,A,m){let S=[],pairs=new Set();comb(A,m,V=>{feasibility++;let rows=[];for(let i of V)for(let j of A)if(!V.includes(j)){let p=P[i],q=P[j];rows.push([q[0]-p[0],q[1]-p[1],q[2]-p[2]])}
 if(feasible(rows)){S.push(V);comb(V,2,([i,j])=>pairs.add(key(i,j)))}});return {S,pairs}}
function equalSet(A,B){return A.size===B.size&&[...A].every(x=>B.has(x))}
function inTriangle(P,p,T){let D=sign(ori(P[T[0]],P[T[1]],P[T[2]]));return [0,1,2].every(i=>sign(ori(P[T[(i+1)%3]],P[T[(i+2)%3]],P[p]))===D)}

const gcd=(a,b)=>b===0n?abs(a):gcd(b,a%b),lcm=(a,b)=>a/gcd(a,b)*b;
let seed=31313153;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function projections(n,kind){if(kind==='parabola'){let x=0n;return Array.from({length:n},()=>{x+=BigInt(1+rnd(7));return [x,x*x]})}
 let ts=Array.from({length:n},(_,i)=>BigInt(2*i-(n-1))),den=ts.reduce((s,t)=>lcm(s,1n+t*t),1n);return ts.map(t=>[(1n-t*t)*(den/(1n+t*t)),2n*t*(den/(1n+t*t))])}
function superH(X){let H=[1n,2n,4n];for(let j=3;j<X.length;j++){let best=1n;comb(Array.from({length:j},(_,i)=>i),3,([a,b,c])=>{
 let ids=[a,b,c,j],co=ids.map((_,k)=>{let V=ids.filter((_,z)=>z!==k);return BigInt(k%2?1:-1)*ori(...V.map(i=>X[i]))}),sum=0n;
 ck(co[0]<0n&&co[1]>0n&&co[2]<0n&&co[3]>0n);for(let k=0;k<3;k++)sum+=abs(co[k]*H[ids[k]]);let z=sum/co[3]+2n;if(z>best)best=z;
 });H.push(best)}return H}
let pairEvents=0,tripleSigns=0,totalPairs=0,FMcounts=0,belowChecks=0,banks=[];
function check(X,H,kind,mode,direct){let n=X.length,P=X.map((r,i)=>[...r,H[i]]),A=P.map((_,i)=>i);
 ck(generic(P));comb(A,3,([i,j,k])=>ck(ori(P[i],P[j],P[k])>0n));
 let counts=Array(n-2).fill(0),level=new Map(),minimum=Array.from({length:n},()=>Array(n).fill(n));
 comb(A,3,([i,j,k])=>{let r=0;for(let l of A)if(l!==i&&l!==j&&l!==k){let z=lift(P,i,j,k,l);ck(z!==0n);tripleSigns++;if(z<0n)r++}
 counts[r]++;level.set([i,j,k].join(','),r);for(let [u,v] of [[i,j],[i,k],[j,k]])minimum[u][v]=Math.min(minimum[u][v],r);
 if(mode==='super')ck(r===i+k-j-1);
 });
 counts.forEach((x,r)=>ck(x===(r+1)*(n-r-2)));
 let Dcounts=Array(n-2).fill(0),eventCounts=Array(n-2).fill(0),pairMin=[];
 comb(A,2,([i,j])=>{let a=P[i],b=P[j],d=[b[0]-a[0],b[1]-a[1]],D=d[0]*d[0]+d[1]*d[1],height=b[2]-a[2],roots=[];
 for(let k of A)if(k!==i&&k!==j){let p=P[k],dx=p[0]-a[0],dy=p[1]-a[1],coef=D*(-d[1]*dx+d[0]*dy),C=D*(p[2]-a[2])-height*(d[0]*dx+d[1]*dy);
  ck(coef!==0n);roots.push({k,num:coef>0n?C:-C,den:abs(coef),direction:coef>0n?1:-1})}
 roots.sort((a,b)=>sign(a.num*b.den-b.num*a.den));for(let t=1;t<roots.length;t++)ck(roots[t].num*roots[t-1].den>roots[t-1].num*roots[t].den);
 let below=roots.filter(x=>x.direction<0).length,start=below,minR=below,arc=j-i-1;ck(start===arc||start===n-2-arc);
 for(let e of roots){let r=Math.min(below,below+e.direction),T=[i,j,e.k].sort((a,b)=>a-b).join(',');ck(r===level.get(T));eventCounts[r]++;pairEvents++;below+=e.direction;minR=Math.min(minR,below)}
 ck(below===n-2-start&&minR===minimum[i][j]);belowChecks++;pairMin.push({i,j,arc,minR});for(let r=minR;r<n-2;r++)Dcounts[r]++;
 });
 totalPairs+=pairMin.length;counts.forEach((x,r)=>ck(eventCounts[r]===3*x));
 let bound=[];for(let r=0;r<n-2;r++){if(n<=2*r+3)ck(Dcounts[r]===n*(n-1)/2);if(n>2*r+2){let B=pairMin.filter(x=>Math.min(x.arc,n-2-x.arc)<=r).length;ck(B===n*(r+1));let U=(3*counts[r]+B)/2;ck(U===2*(r+1)*n-3*(r+1)*(r+2)/2);ck(Dcounts[r]<=U);bound.push({k:r+2,pairs:Dcounts[r],upper:U,short:B})}}
 if(direct){let ks=n<=9?Array.from({length:n-2},(_,j)=>j+2):[2,3,4];for(let k of ks){let T=traces(P,A,k);ck(T.pairs.size===Dcounts[k-2]&&pairMin.every(p=>T.pairs.has(key(p.i,p.j))===(p.minR<=k-2)));FMcounts++}}
 banks.push({n,kind,mode,counts,Dcounts,bound,direct,bits:Math.max(...P.flat().map(x=>abs(x).toString(2).length))});
}
for(let n of [5,6,8,9,12,18])for(let kind of ['parabola','circle']){let X=projections(n,kind);comb(X,3,([a,b,c])=>ck(ori(a,b,c)>0n));
 for(let mode of ['super','random1','random2']){let H=mode==='super'?superH(X):null;if(!H)for(let tryN=0;tryN<10000;tryN++){H=X.map(()=>BigInt(rnd(2000000)-1000000));if(generic(X.map((p,i)=>[...p,H[i]])))break}check(X,H,kind,mode,n<=9||mode==='random1')}
}
console.log(JSON.stringify({checks,tripleSigns,pairEvents,totalPairs,belowChecks,FMcounts,feasibility,elims,banks}));
