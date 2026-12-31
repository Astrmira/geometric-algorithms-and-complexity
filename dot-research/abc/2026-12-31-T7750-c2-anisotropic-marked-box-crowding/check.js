'use strict';
// Dependency-free exact BigInt verification. Every hit/miss is a real 3D site.
const B=BigInt,ab=x=>x<0n?-x:x,sg=x=>x<0n?-1:x>0n?1:0,F=(x,y)=>x>=0n?x/y:-((-x+y-1n)/y);
const A=(x,m)=>{if(!x)throw Error(m);},eq=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]),min=x=>x.reduce((a,b)=>a<b?a:b),max=x=>x.reduce((a,b)=>a>b?a:b);
const mats=[[[1,0,0],[0,1,0],[0,0,1]],[[1,1,0],[1,-1,1],[2,1,-1]],[[0,1,0],[0,0,1],[1,0,0]]];
const chart=(P,M)=>P.map(p=>M.map(row=>row.reduce((v,x,j)=>v+B(x)*p[j],0n)));
function gaps(P){return P[0].map((_,j)=>{let S=P.map(p=>p[j]).sort(sgSort),g=[];for(let k=1;k<S.length;k++)if(S[k]>S[k-1])g.push(S[k]-S[k-1]);return g.length?min(g):1n;});}
function sgSort(a,b){return sg(a-b);}
function box(P,S){return P[0].map((_,j)=>[min(S.map(i=>P[i][j])),max(S.map(i=>P[i][j]))]);}
function expanded(P,V,E){return P.flatMap((p,i)=>p.every((x,j)=>ab(2n*x-V[j][0]-V[j][1])*E<=(V[j][1]-V[j][0])*(E+1n))?[i]:[]);}
function ball(P,c,r){return P.flatMap((p,i)=>p.reduce((z,x,j)=>z+(x-c[j])**2n,0n)<=r*r?[i]:[]);}
function snap(P,W,G,E,cache){let cuts=[],its=[],idx=[];
 for(let j=0;j<W.length;j++){let [l,r]=W[j],w=r-l,code=j+'|'+String(w),D=cache.get(code);
 if(!D){let s=16n*E,t=s+1n,b=G[j],it=w===0n?0:Math.max(0,Math.ceil(Math.log(8*Number(w)/Number(b))/Math.log1p(1/Number(s))));
 // Float only guesses prototype exponent. Both directions certified exactly.
 let valid=i=>b*t**B(i)>=8n*w*s**B(i);while(!valid(it))it++;while(it>0&&valid(it-1))it--;
 let n=b*t**B(it),d=16n*s**B(it);D={it,n,d};cache.set(code,D);}
 let {it,n,d}=D,den=d*16n*E,i=F((l+r)*den,2n*n),v=i*n,h=n*2n*(8n*E+1n);
 cuts.push({den,v,h});its.push(it);idx.push(String(i));}
 return {name:its.join(',')+'|'+idx.join(','),shape:its.join(','),foot:P.flatMap((p,i)=>p.every((x,j)=>ab(x*cuts[j].den-cuts[j].v)<=cuts[j].h)?[i]:[])};
}
let S={stocks:0,actualBallRows:0,proxies:0,coordinateChecks:0,zeroWidth:0,extremeAspect:0,eligible:0,blocks:0,shapes:0,maxPerShapeLabelMultiplicity:0};
for(let seed=1;seed<=9;seed++){
 let P=Array.from({length:32},(_,i)=>[B((7*i+3*seed)%23-11),B((11*i*i+2*seed)%17-8),B(((i+3)*seed)%11-5)]);
 if(seed%3===0)P.forEach((p,i)=>{p[2]=i<14?0n:10000n*p[2];});S.stocks++;
 let rows=[];for(let j=0;j<21;j++){let I=ball(P,[B(j%9-4),B((j*7+seed)%11-5),B(j%3-1)],B(2+j%9));if(I.length>=3)rows.push(I);}
 S.actualBallRows+=rows.length;
 for(let M of mats){let X=chart(P,M),G=gaps(X),E=B(seed%2?4:7),C=new Map,keys=new Map;
 for(let I of rows)for(let j=0;j<Math.min(7,I.length-2);j++){let h=Math.min(seed%2?3:5,I.length-j),J=I.slice(j,j+h),W=box(X,J),V=expanded(X,W,E),P0=snap(X,W,G,E,C),Wset=new Set(P0.foot),Vset=new Set(V);
  A(J.every(i=>Wset.has(i))&&P0.foot.every(i=>Vset.has(i)),'physical containment');
  S.proxies++;S.coordinateChecks+=3*P.length;let t=W.map(([a,b])=>b-a);if(t.some(x=>!x))S.zeroWidth++;let nz=t.filter(x=>x>0n);if(nz.length>1&&max(nz)>100n*min(nz))S.extremeAspect++;
  if(V.length<=4*h){S.eligible++;keys.set(P0.name,P0);A(P0.foot.length<=4*h&&P0.foot.filter(i=>I.includes(i)).length>=h,'true richness');}}
 let group=new Map;for(let V of keys.values()){if(!group.has(V.shape))group.set(V.shape,Array(P.length).fill(0));let x=group.get(V.shape);for(let i of V.foot)x[i]++;}
 for(let v of group.values())S.maxPerShapeLabelMultiplicity=Math.max(S.maxPerShapeLabelMultiplicity,...v);
 S.shapes+=group.size;S.blocks+=keys.size;}}
// Dedicated extremely anisotropic physical chart while the original rows remain balls.
for(let z=0;z<7;z++){
 let scale=1000000000n*B(z+1),U=Array.from({length:36},(_,j)=>[B((j*(z+1)+z)%5),B((j*j+z*j)%7),B(j)*scale]),I=ball(U,[0n,0n,18n*scale],18n*scale+1n),G=gaps(U),E=B(3+z),C=new Map;
 for(let j=0;j+3<I.length;j+=3){let h=4,J=I.slice(j,j+h),W=box(U,J),V=expanded(U,W,E),R=snap(U,W,G,E,C),Y=new Set(V);
 A(J.every(i=>R.foot.includes(i))&&R.foot.every(i=>Y.has(i)),'extreme aspect containment');
 if(V.length<=4*h)S.eligible++;S.proxies++;S.coordinateChecks+=3*U.length;let w=W.map(([a,b])=>b-a).filter(x=>x>0n);
 A(max(w)>1000000n*min(w),'deliberate elongated proxy');S.extremeAspect++;}
 S.stocks++;S.actualBallRows++;}
function subsets(I,h,f,C=[],at=0){if(C.length===h){f(C.slice());return;}for(let i=at;i<=I.length-(h-C.length);i++){C.push(I[i]);subsets(I,h,f,C,i+1);C.pop();}}
let k=7,L=9,T=4,E=8n,eps=1000000000n,b=B(4*k),den=i=>b**4n+i*i*b*b+i**4n,common=1n;for(let i=1n;i<=B(k);i++)common*=den(i);
let scale=eps*common,P=[],rows=[];
for(let j=0;j<T;j++){let c=[B(10*j)*scale,0n,0n],I=[];
 for(let i=1n;i<=B(k);i++){let z=common/den(i),v=[2n*i*b**3n,2n*i*i*b*b,b**4n-i*i*b*b-i**4n].map(x=>x*z);
  A(v.reduce((s,x)=>s+x*x,0n)===common*common,'sphere identity');let point=l=>v.map((x,h)=>c[h]+(eps+B(l))*x);
  I.push(P.length);P.push(point(-1));for(let l=1;l<=L;l++)P.push(point(l));}
 rows.push({c,I});}
let control={groups:T,hitsPerGroup:k,missesPerMark:L,N:P.length,R:P.length/k,trueTransversal:T,physicalBoxes:0,allLabelCoordinateTests:0,minExpandedToMarkRatio:1e10,maxRadialGrowth:0,eta:'1/8'};
for(let {c,I} of rows){A(eq(ball(P,c,scale),I),'actual disjoint ball row');let R=ball(P,c,scale*(E+1n)/E);A(R.length===k*(L+1),'actual substantial radial jump');control.maxRadialGrowth=Math.max(control.maxRadialGrowth,R.length/k);}
for(let M of mats){let X=chart(P,M);for(let {I} of rows)for(let h=2;h<=k;h++)subsets(I,h,J=>{let W=box(X,J),V=expanded(X,W,E),R=new Set(V);
 A(J.every(i=>Array.from({length:L+1},(_,j)=>i+j).every(j=>R.has(j))),'all actual near misses in every marked box');
 control.physicalBoxes++;control.allLabelCoordinateTests+=3*P.length;control.minExpandedToMarkRatio=Math.min(control.minExpandedToMarkRatio,V.length/h);});}
console.log(JSON.stringify({complete:true,sparsePhysical:S,crowdingNotSufficient:control},null,2));