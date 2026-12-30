
'use strict';
const assert=(q,m)=>{if(!q)throw Error(m);};
function* C(n,k,s=0,a=[]){if(!k){yield a;return;}for(let i=s;i<=n-k;i++)yield*C(n,k-1,i+1,a.concat(i));}
const mask=a=>a.reduce((s,i)=>s|1<<i,0), pc=a=>{let z=0;while(a){a&=a-1;z++;}return z;};
const abs=a=>a<0n?-a:a,sg=a=>a<0n?-1:a>0n?1:0;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t;}return a;}
function Q(n,d=1n){n=BigInt(n);d=BigInt(d);assert(d!==0n,'nonzero denominator');if(d<0n){d=-d;n=-n;}let g=gcd(n,d);return [n/g,d/g];}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>sg(a[0]*b[1]-b[0]*a[1]);
const sc=(a,b)=>mul(a,Q(b)), F=(t,w)=>sub(sc(w,t),Q(t*t)), mid=(a,b)=>a&&b?div(add(a,b),Q(2)):a?add(a,Q(1)):b?sub(b,Q(1)):Q(0);
function sum(xs){return xs.reduce(add,Q(0));}
function lineBallCatalog(base,heights,L,K,ksafe=5){
 let t=heights.map(x=>x.map(BigInt)),lam=L.map(BigInt),k=Q(K),B=[],P=[];for(let i=0;i<t.length;i++){B.push(P.length);for(let z of t[i])P.push([BigInt(base[i][0]),BigInt(base[i][1]),z]);}
 assert(lam.reduce((s,x)=>s+x,0n)===0n,'affine dependence sum');for(let j=0;j<2;j++)assert(lam.reduce((s,x,i)=>s+x*BigInt(base[i][j]),0n)===0n,'affine dependence vector');
 assert(lam.reduce((s,x,i)=>s+x*(BigInt(base[i][0])**2n+BigInt(base[i][1])**2n),0n)===BigInt(K),'actual K');
 let cuts=[...new Set(t.flatMap(x=>[...C(x.length,2)].map(([i,j])=>String(x[i]+x[j]))))].map(BigInt).sort((a,b)=>sg(a-b)).map(x=>Q(x)),E=[null,...cuts,null],T=new Map,powers=0,boxChecks=0;
 for(let J of C(P.length,3)){let m=mask(J),selected=t.map((x,i)=>x.map((_,j)=>j).filter(j=>m>>(B[i]+j)&1)),found=null;for(let a=0;a+1<E.length;a++){let lo=E[a],hi=E[a+1],probe=mid(lo,hi),bounds=t.map((x,i)=>{let A=x.map((v,j)=>({v,j,p:F(v,probe)})).sort((a,b)=>cmp(a.p,b.p)),inside=A.filter(y=>selected[i].includes(y.j)),outside=A.filter(y=>!selected[i].includes(y.j));let L=outside.length?outside.at(-1).v:null,U=inside.length?inside[0].v:null;return {L,U};});if(bounds.some(b=>b.L!==null&&b.U!==null&&cmp(F(b.L,probe),F(b.U,probe))>=0))continue;
 let lower=[0n,0n],upper=[0n,0n];for(let i=0;i<t.length;i++){let l=lam[i];if(!l)continue;let a=l>0n?bounds[i].L:bounds[i].U,b=l>0n?bounds[i].U:bounds[i].L;if(lower){if(a===null)lower=null;else {lower[0]+=l*a;lower[1]-=l*a*a;}}if(upper){if(b===null)upper=null;else {upper[0]+=l*b;upper[1]-=l*b*b;}}}
 // Require lower(w) < K < upper(w). Strict rational interval clipping.
 let A=lo,Z=hi,ok=true;function clip(c,d){ // c*w+d<0
  if(!c){if(d>=0n)ok=false;return;}let r=Q(-d,c);if(c>0n){if(!Z||cmp(r,Z)<0)Z=r;}else if(!A||cmp(r,A)>0)A=r;
 }
 if(lower)clip(lower[0],lower[1]-BigInt(K));if(upper)clip(-upper[0],BigInt(K)-upper[1]);boxChecks++;if(!ok||A&&Z&&cmp(A,Z)>=0)continue;
 let w=mid(A,Z),V=bounds.map(b=>[b.L===null?null:F(b.L,w),b.U===null?null:F(b.U,w)]);assert(V.every(([l,u])=>!l||!u||cmp(l,u)<0),'actual nonempty strict line box');
 let Uminus,Uplus,km,kp;for(let j=0;j<300;j++){let delta=Q(1n,1n<<BigInt(j+3)),big=Q(1n<<BigInt(j+3));function pair([a,b]){if(a&&b){let h=mul(sub(b,a),delta);return [add(a,h),sub(b,h)];}if(a)return [add(a,delta),add(a,big)];if(b)return [sub(b,big),sub(b,delta)];return [sc(big,-1n),big];}let W=V.map(pair);Uminus=W.map((x,i)=>x[lam[i]>=0n?0:1]);Uplus=W.map((x,i)=>x[lam[i]>=0n?1:0]);km=sum(Uminus.map((u,i)=>sc(u,lam[i])));kp=sum(Uplus.map((u,i)=>sc(u,lam[i])));if(cmp(km,k)<0&&cmp(k,kp)<0)break;}assert(cmp(km,k)<0&&cmp(k,kp)<0,'projected interval witness');let f=div(sub(k,km),sub(kp,km)),U=Uminus.map((u,i)=>add(u,mul(f,sub(Uplus[i],u))));assert(cmp(sum(U.map((u,i)=>sc(u,lam[i]))),k)===0,'affine K equation');assert(U.every((u,i)=>(!V[i][0]||cmp(V[i][0],u)<0)&&(!V[i][1]||cmp(u,V[i][1])<0)),'box witness');
 // concrete base[0]=(0,0), base[1]=(A,0), base[2]=(0,B)
 let x=div(sub(add(Q(BigInt(base[1][0])**2n),U[0]),U[1]),Q(2n*BigInt(base[1][0]))),y=div(sub(sub(add(Q(BigInt(base[2][0])**2n+BigInt(base[2][1])**2n),U[0]),U[2]),sc(x,2n*BigInt(base[2][0]))),Q(2n*BigInt(base[2][1]))),z=div(w,Q(2)),center=[x,y,z],r2=sub(sum(center.map(q=>mul(q,q))),U[0]);assert(cmp(r2,Q(0))>0,'positive radius');
 for(let [i,p] of P.entries()){let d2=sum(p.map((v,j)=>{let q=sub(Q(v),center[j]);return mul(q,q);})),e=cmp(d2,r2);assert(e===(m>>i&1?-1:1),'direct strict actual sphere power');powers++;}
 found={m,w:w.map(String),center:center.map(q=>q.map(String)),r2:r2.map(String),cell:a};break;
 }if(found)T.set(m,found);
 }let F5=[...C(P.length,ksafe)].map(mask).filter(m=>[...T.keys()].every(t=>(m&t)!==t));let F4=[...C(P.length,ksafe-1)].map(mask).filter(m=>[...T.keys()].every(t=>(m&t)!==t));
 return {P:P.map(p=>p.map(String)),triples:[...T.keys()].sort((a,b)=>a-b),witnesses:[...T.values()].sort((a,b)=>a.m-b.m),safe4:F4,safe5:F5,powers,boxChecks};
}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),vsub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function independentSupportCatalog(raw){let P=raw.map(p=>p.map(BigInt)),n=P.length,ns=P.map(p=>dot(p,p)),T=new Set,dependent=0,independent=0,powers=0,extra=0;for(let F of C(n,4)){let a=F[0],u=vsub(P[F[1]],P[a]),v=vsub(P[F[2]],P[a]),w=vsub(P[F[3]],P[a]),cols=[cross(v,w),cross(w,u),cross(u,v)],d=dot(u,cols[0]);if(!d){dependent++;continue;}independent++;let B=Array.from({length:3},(_,j)=>cols.reduce((s,x,k)=>s+x[j]*(ns[F[k+1]]-ns[a]),0n)),c=d*ns[a]-dot(B,P[a]),I=0,zero=false;for(let i=0;i<n;i++){let e=sg(d)*sg(d*ns[i]-dot(B,P[i])-c);powers++;if(e===0&&!F.includes(i))zero=true;if(e<0)I|=1<<i;}if(zero){extra++;continue;}let k=pc(I);if(k<=3)for(let J of C(4,3-k))T.add(I|mask(J.map(j=>F[j])));}return {triples:[...T].sort((a,b)=>a-b),dependent,independent,powers,extra};}
