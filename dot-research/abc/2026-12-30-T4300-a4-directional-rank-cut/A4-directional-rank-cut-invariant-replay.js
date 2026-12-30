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

let seed=246813579;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
const pop=M=>{let n=0;for(;M;M&=M-1)n++;return n};
let tieIntervals=0,Fchecks=0,tripleSigns=0,slopeCells=0,retainedChecks=0,eventChecks=0;
function check(P,kind){let n=P.length,O=P.map((_,i)=>i),R=n-2,levels=Array(R).fill(0),tri=new Map(),pairs=new Map(),cells=O.map(()=>new Set()),Gp=Array.from({length:R},()=>O.map(()=>[])),Blevels=Array(R).fill(0),Etrips=[];
 ck(generic(P));
 comb(O,3,T=>{let r=0,M=0;for(let i of O)if(!T.includes(i)){let v=lift(P,...T,i);ck(v!==0n);tripleSigns++;if(v<0n){r++;M|=1<<i}}levels[r]++;tri.set(T.join(','),r);Etrips.push({T,r,M});
  for(let k=0;k<3;k++)Gp[r][T[k]].push((1<<T[(k+1)%3])|(1<<T[(k+2)%3]));
 });
 comb(O,2,([i,j])=>{let p=P[i],q=P[j],dx=q[0]-p[0],dy=q[1]-p[1],N=dx*dx+dy*dy,h=q[2]-p[2],records=[],minus=0,plus=0;
  for(let k of O)if(k!==i&&k!==j){let x=P[k],u=x[0]-p[0],v=x[1]-p[1],A=N*(-dy*u+dx*v),C=N*(x[2]-p[2])-h*(dx*u+dy*v);ck(A!==0n);records.push({k,num:A>0n?C:-C,den:abs(A),dir:A>0n?1:-1});if(A>0n)plus|=1<<k;else minus|=1<<k}
  records.sort((a,b)=>sign(a.num*b.den-b.num*a.den));for(let k=1;k<records.length;k++)ck(records[k].num*records[k-1].den>records[k-1].num*records[k].den);
  let start=pop(minus),end=pop(plus),event=Array(R).fill(0),third=Array(R).fill(0),mask=minus,minR=start,intervals=[mask];
  for(let e of records){let b=pop(mask),r=Math.min(b,b+e.dir),T=[i,j,e.k].sort((a,b)=>a-b);ck(r===tri.get(T.join(',')));eventChecks++;event[r]++;third[r]|=1<<e.k;mask^=1<<e.k;ck(pop(mask)===b+e.dir);minR=Math.min(minR,pop(mask));intervals.push(mask)}
  ck(mask===plus&&pop(mask)===end);let S=event.map((t,r)=>Number(start<=r)+Number(end<=r)),m=event.map((t,r)=>(t+S[r])/2);for(let r=0;r<R;r++){ck(Number.isInteger(m[r])&&((m[r]>0)===(minR<=r)));Blevels[r]+=S[r];
    for(let x of intervals){let count=pop(x),g=pop(x&third[r]);ck(g===m[r]-Number(count<=r));tieIntervals++}}
  for(let B of intervals){cells[i].add(B);cells[i].add(B|1<<j);cells[j].add(B);cells[j].add(B|1<<i)}
  pairs.set(key(i,j),{i,j,start,end,event,S,m,minR,minus,plus});
 });
 // All cells sample all open regions of relative-to-p slope arrangement, each by an edge perturb.
 let ranks=cells.map(C=>Math.min(...[...C].map(pop))),Bmin=cells.map((C,i)=>[...C].filter(B=>pop(B)===ranks[i]).sort((a,b)=>a-b)[0]);
 slopeCells+=cells.reduce((s,C)=>s+C.size,0);ck(cells.every(C=>C.size>=n));
 let common=null;
 for(let a=0;a<10000;a++){let x=BigInt(a%29),y=BigInt(Math.floor(a/29)+1),f=P.map(p=>p[2]-x*p[0]-y*p[1]);if(new Set(f.map(String)).size===n){common=f.map((v,i)=>f.reduce((M,w,j)=>w<v?M|1<<j:M,0));break}}
 ck(common!==null&&common.every((B,i)=>cells[i].has(B)));
 let stats=[];
 for(let r=0;r<R;r++){let D=[...pairs.values()].filter(p=>p.minR<=r).length,v=O.filter(i=>ranks[i]<=r).length,E=levels[r],B=Blevels[r],Fsum=0,A_r=0,J_r=0;
  let used=new Set();
  function evalF(i,M){let cut=Gp[r][i].filter(e=>pop(e&M)===1).length,b=pop(M),s=0;for(let j of O)if(M>>j&1)s+=pairs.get(key(i,j)).S[r];return 2*Math.max(0,r+1-b)+cut+s}
  for(let i of O){let val=evalF(i,Bmin[i]);for(let M of cells[i]){ck(evalF(i,M)===val);Fchecks++}Fsum+=evalF(i,common[i]);if(ranks[i]>r){ck(val===0);continue}
    let M=Bmin[i],calc=2*(r+1),inside=Gp[r][i].filter(e=>(e&M)===e).length;J_r+=inside;calc-=2*inside;
    for(let j of O)if(M>>j&1){ck(ranks[j]<ranks[i]&&!used.has(key(i,j)));used.add(key(i,j));let m=pairs.get(key(i,j)).m[r];calc+=2*(m-1);if(m===0)A_r++}ck(calc===val)
  }
  ck(Fsum===(r+1)*(r+2)+E+B);
  let totalM=[...pairs.values()].reduce((s,p)=>s+Math.max(0,p.m[r]-1),0);ck(2*totalM===3*E+B-2*D);
  let rhs=E+(r+1)*v-(r+1)*(r+2)/2;ck(D+A_r+J_r<=rhs);
  // Exact retention of every shallow triple and oriented side on the min-rank retained stock.
  let V=O.filter(i=>ranks[i]<=r),maskV=V.reduce((s,i)=>s|1<<i,0);ck(v>=r+3);
  for(let {T,r:lev,M} of Etrips){
    let keeps=T.every(i=>maskV>>i&1);if(lev<=r){ck(keeps&&(M&maskV)===M);retainedChecks++}
    if(keeps&&pop(M&maskV)<=r){ck((M&maskV)===M);retainedChecks++}
  }
  for(let p of pairs.values())for(let M of [p.minus,p.plus]){let keeps=(maskV>>p.i&1)&&(maskV>>p.j&1);if(pop(M)<=r){ck(keeps&&(M&maskV)===M);retainedChecks++}
    if(keeps&&pop(M&maskV)<=r){ck((M&maskV)===M);retainedChecks++}}
  let Mplus=0,M=0;for(let j=0;j<=r;j++){Mplus+=(j+1)*(2*n-j-2)-Blevels[j];M+=levels[j]}
  ck(Mplus-M>=(r+1)*(r+2)*(n-v));stats.push({r,D,v,E,B,A:A_r,J:J_r,rhs,deficit:Mplus-M})
 }
 return {kind,n,ranks,stats,cells:cells.map(C=>C.size)};
}
let banks=[];
for(let n of [5,6,8,11,14])for(let kind of ['convex','hull3','random'])for(let t=0;t<2;t++){let P;
 for(let j=0;j<10000;j++){P=Array.from({length:n},(_,i)=>kind==='convex'?[BigInt(i*3+1),BigInt((i*3+1)**2),BigInt(rnd(100000)-50000)]:kind==='hull3'&&i<3?[...([[-3000,-2000],[3000,-2000],[0,4000]][i].map(BigInt)),BigInt(rnd(10000)-5000)]:[BigInt(rnd(1000)-500),BigInt(rnd(1000)-500),BigInt(rnd(10000)-5000)]);if(generic(P))break}banks.push(check(P,kind))}
let summary=banks.flatMap(x=>x.stats).reduce((s,x)=>{s.levels++;s.A+=x.A;s.J+=x.J;s.strictVsSimple+=x.rhs<(3*x.E+x.B)/2?1:0;s.extraTight+=x.D+x.A+x.J===x.rhs?1:0;return s},{levels:0,A:0,J:0,strictVsSimple:0,extraTight:0});
console.log(JSON.stringify({checks,tieIntervals,Fchecks,tripleSigns,slopeCells,retainedChecks,eventChecks,summary,banks}));
