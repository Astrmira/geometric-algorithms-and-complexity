'use strict';
let asserts=0;function ck(a,m){asserts++;if(!a)throw Error(m+':'+asserts)}
const R=BigInt,abs=x=>x<0n?-x:x,min=(x,y)=>x<y?x:y;
function product(A){let p=[[]];for(let a of A)p=p.flatMap(q=>a.map(v=>[...q,v]));return p}
const stats={grids:0,separableQueries:0,weightedBanks:0,weightedQueries:0,oneSidedGapCases:0,digitalLevels:0,digitalPointChecks:0,digitalBoxChecks:0,nestingChecks:0,fineCubeRefinements:0,actualBoxLabelChecks:0};
let seed=123456789;function rnd(n){seed=(1664525*seed+1013904223)>>>0;return seed%n}
for(let lengths of [[1,8,5],[2,3,7],[4,4,4],[8,2,6],[3,9,1]]){
 let axes=lengths.map((n,i)=>Array.from({length:n},(_,j)=>R(j-n+2)*([1n,2n**31n,2n**75n][i])+R(i-2)));
 let P=product(axes.map(a=>a.map((_,i)=>i)));
 for(let trial=0;trial<80;trial++){
  let center=axes.map(a=>a[rnd(a.length)]+R(rnd(19)-9)),mode=trial%2;
  let F=(i,j)=>{let x=axes[i][j],t=x-center[i],sq=t*t;return mode===0?sq: sq*sq+R(i+1)*sq+R(i-1)*x};
  let vals=P.map(p=>p.reduce((s,j,i)=>s+F(i,j),0n)).sort((a,b)=>a<b?-1:a>b?1:0);
  let threshold=vals[rnd(vals.length)]+R(trial%3===0?0:1),closed=trial%3===0;
  let inside=p=>{let v=p.reduce((s,j,i)=>s+F(i,j),0n);return closed?v<=threshold:v<threshold},hits=P.filter(inside);if(!hits.length)continue;
  let q=axes.map((a,i)=>a.reduce((best,_,j)=>F(i,j)<F(i,best)?j:best,0));
  let best=[],sign=[];for(let s of product(lengths.map(()=>[-1,1]))){let h=hits.filter(p=>p.every((v,i)=>s[i]*(v-q[i])>=0));if(h.length>best.length){best=h;sign=s}}
  let u=q.map((x,i)=>Math.max(...best.map(p=>Math.abs(p[i]-x)))),T=threshold-q.reduce((s,j,i)=>s+F(i,j),0n);
  for(let i=0;i<q.length;i++)ck(F(i,q[i]+sign[i]*u[i])-F(i,q[i])<=T,'axis reach true budget');
  let J=product(u.map((v,i)=>Array.from({length:Math.floor(v/(2*q.length))+1},(_,j)=>q[i]+sign[i]*j)));
  ck(J.every(inside),'actual convex separable contained grid box');
  ck(J.length*(4*q.length)**q.length>=hits.length,'true heavy box fraction');
  stats.actualBoxLabelChecks+=J.length;stats.separableQueries++;
 }
 stats.grids++;
}
// Arbitrary sparse product marginals, exact integer weights.
for(let bank=0;bank<6;bank++){
 let lists=[
  [-20,-19,-1,0,1,19,20],
  [-100,-99,0,70,71,100],
  [-12,-11,-10,1,20]
 ].map((a,i)=>a.map((x,j)=>({x:R(x)*(i===1?2n**R(bank*3):1n),w:R(1+rnd(9))})));
 let P=product(lists),weight=p=>p.reduce((s,a)=>s*a.w,1n),mass=U=>U.reduce((s,p)=>s+weight(p),0n);
 function axisMass(i,c,r){return lists[i].reduce((s,p)=>s+(abs(p.x-c)<=r?p.w:0n),0n)}
 for(let trial=0;trial<40;trial++){
  let c=lists.map(a=>a[rnd(a.length)].x+R(rnd(17)-8)),phi=(i,r)=>trial%2?r**4n*R(i+1):r*r*R(i+1),F=p=>p.reduce((s,a,i)=>s+phi(i,abs(a.x-c[i])),0n);
  let th=F(P[rnd(P.length)])+R(trial%3===0?0:1),closed=trial%3===0,inside=p=>closed?F(p)<=th:F(p)<th,hits=P.filter(inside),hm=mass(hits);if(hm===0n)continue;
  let best=[],sign=[];for(let s of product(lists.map(()=>[-1n,1n]))){let H=hits.filter(p=>p.every((a,i)=>(a.x-c[i])*s[i]>=0n));if(mass(H)>mass(best)){best=H;sign=s}}
  let q=lists.map((a,i)=>a.filter(x=>(x.x-c[i])*sign[i]>=0n).reduce((b,x)=>abs(x.x-c[i])<abs(b.x-c[i])?x:b)),u=q.map((x,i)=>best.reduce((s,p)=>abs(p[i].x-x.x)>s?abs(p[i].x-x.x):s,0n));
  let d=R(q.length),J=product(lists.map((a,i)=>a.filter(p=>abs(p.x-q[i].x)*2n*d<=u[i]))),T=th-q.reduce((s,x,i)=>s+phi(i,abs(x.x-c[i])),0n);
  for(let i=0;i<q.length;i++)ck(phi(i,abs(q[i].x-c[i])+u[i])-phi(i,abs(q[i].x-c[i]))<=T,'weighted side reach budget');
  ck(J.every(inside),'symmetric actual weighted box inside');
  let productProjection=q.reduce((z,x,i)=>z*axisMass(i,x.x,u[i]),1n);
  ck(productProjection>=mass(best),'entire orthant trace projection product');
  let cubeMass=mass(J);ck(cubeMass>0n,'true weighted box positive');
  // Test exact concentration ratio against marginal closed doubling bounds,
  // checking sampled support-distance transition radii of r and 2r; the conservative total/min bound is valid at all radii.
  let D=1n;
  for(let i=0;i<lists.length;i++){
   let worst=1n;
   for(let a of lists[i])for(let x of lists[i])for(let delta of [-1n,0n,1n]){
    let rad2=2n*abs(x.x-a.x)+delta;if(rad2<0n)continue;
    let lo=lists[i].reduce((s,p)=>s+(2n*abs(p.x-a.x)<=rad2?p.w:0n),0n),hi=axisMass(i,a.x,rad2);
    let ratio=(hi+lo-1n)/lo;if(ratio>worst)worst=ratio;
   }
   // Conservative exact doubling bound from total weight also covers unsampled half-radii.
   let total=lists[i].reduce((s,p)=>s+p.w,0n),small=lists[i].reduce((s,p)=>min(s,p.w),lists[i][0].w),safe=(total+small-1n)/small;
   ck(worst<=safe,'finite doubling arithmetic bound');D*=safe**3n;
   if(u[i]>0n&&lists[i].filter(p=>(p.x-q[i].x)*sign[i]>0n&&abs(p.x-q[i].x)*2n*d<=u[i]).length===0)stats.oneSidedGapCases++;
  }
  ck(cubeMass*D>=productProjection,'weighted symmetric contraction mass bound');stats.weightedQueries++;
 }
 stats.weightedBanks++;
}
// Polynomial digital CRT (prime bases) and whole elementary box/cube refinement.
function plus(a,b,p){return (a+b)%p}function bin(n,k){let x=1;for(let i=1;i<=k;i++)x=x*(n-i+1)/i;return x}
function dig(f,a,p,m){let out=[];for(let i=0;i<m;i++){let s=0;for(let j=i;j<f.length;j++)s=plus(s,f[j]*bin(j,i)*(a**(j-i)),p);out.push(s)}return out}
function key(x,b){let z=0;for(let q of x)z=z*b+q;return z}
for(let [d,b,maxm] of [[2,3,5],[3,3,5],[4,5,4]]){
 let prev=[];
 for(let m=1;m<=maxm;m++){
  let pol=product(Array.from({length:m},()=>Array.from({length:b},(_,i)=>i))),points=pol.map(f=>Array.from({length:d},(_,a)=>dig(f,a,b,m)));
  let ptr=new Set(points.map(p=>p.map(a=>key(a,b)).join(':')));ck(ptr.size===b**m,'all distinct digital points');stats.digitalPointChecks+=points.length;
  for(let q of prev){let k=q.map(a=>key([...a,0],b)).join(':');ck(ptr.has(k),'nested polynomial point');stats.nestingChecks++}
  for(let lens of product(Array.from({length:d},()=>Array.from({length:m+1},(_,i)=>i))).filter(l=>l.reduce((s,q)=>s+q,0)===m)){
   let pref=new Set(points.map(p=>p.map((a,i)=>key(a.slice(0,lens[i]),b)).join(':')));
   ck(pref.size===b**m,'CRT every elementary box unique');stats.digitalBoxChecks+=pref.size;
   for(let p of points){
    for(let i=0;i<d;i++){let v=key(p[i],b),l=lens[i],parent=key(p[i].slice(0,l),b),scale=b**(m-l);ck(v>=parent*scale&&v+1<=(parent+1)*scale,'fine cube exact refinement');stats.fineCubeRefinements++}
   }
  }
  prev=points;stats.digitalLevels++;
 }
}
console.log(JSON.stringify({assertions:asserts,...stats}));
