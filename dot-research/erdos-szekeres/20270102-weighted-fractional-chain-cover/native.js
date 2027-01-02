// Independent deterministic exact control.
function main(){
let seed=12140281;const rnd=m=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed%m;};
function H(P,r,a,c,W){let Q=P.map((p,i)=>({p,i})).filter(({p})=>p[r]>=a&&p[(r+1)%3]<=c).sort((x,y)=>x.p[r]-y.p[r]),D=[],m=0;for(let i=0;i<Q.length;i++){let v=0;for(let j=0;j<i;j++)if(Q[j].p[(r+1)%3]<Q[i].p[(r+1)%3])v=Math.max(v,D[j]);v+=W?W[Q[i].i]:1;D.push(v);m=Math.max(m,v)}return m;}
function bank(P,r){let n=P.length,A=P.map(p=>p[r]).sort((a,b)=>b-a),C=P.map(p=>p[(r+1)%3]).sort((a,b)=>a-b),T=Array.from({length:n+1},()=>Array(n+1).fill(0)),B=[];
for(let i=1;i<=n;i++){let Q=P.filter(p=>p[r]>=A[i-1]).sort((x,y)=>x[r]-y[r]),tails=[],end=new Map();
for(let q of Q){let v=q[(r+1)%3],l=0,h=tails.length;while(l<h){let m=(l+h)>>1;if(tails[m]<v)l=m+1;else h=m}tails[l]=v;end.set(v,l+1)}
let ht=0;for(let j=1;j<=n;j++){ht=Math.max(ht,end.get(C[j-1])||0);T[i][j]=ht;let e=ht-T[i-1][j]-T[i][j-1]+T[i-1][j-1];if(e===1)B.push([A[i-1],C[j-1]]);else if(e!==0)throw Error('mixed');}}
return B;}
function triples(P){let B=[0,1,2].map(r=>bank(P,r)),V=0,J=0;for(let f of B[0])for(let g of B[1])for(let h of B[2]){let u=[f[0],g[0],h[0]],l=[h[1],f[1],g[1]];if(!l.every((x,r)=>x<=u[r]))continue;let v=l.reduce((a,b)=>a+b,0)<=0&&u.reduce((a,b)=>a+b,0)>=0,j=P.some(p=>p.every((x,r)=>x>=l[r]))&&P.some(p=>p.every((x,r)=>x<=u[r]));if(j&&!v)throw Error('J not V');V+=v;J+=j}return [V,J];}
const stat={stocks:0,states:0,nonuniform:0,roots:0,clones:0,compatible:0,equality:0,incompatible:0,declaredV:0,expandedV:0,declaredJ:0,expandedJ:0,arcChecks:0,fullClusterChecks:0,candidateChecks:0,exact:0};
for(let t=0;t<231;t++){
let n=1+rnd(11),P=[],sets=[new Set(),new Set(),new Set()];while(P.length<n){let a=rnd(500)-250,c=rnd(500)-250,d=-a-c,p=[a,c,d];if(p.some((x,i)=>sets[i].has(x)))continue;P.push(p);p.forEach((x,i)=>sets[i].add(x));}stat.stocks++;
for(let r=0;r<3;r++){let Q=P.map(p=>[p[r],p[(r+1)%3],p[(r+2)%3]]),W=Q.map(()=>1+rnd(6)),M=6000,X=[],idx=[],ends=[];
for(let i=0;i<n;i++){let q=Q[i],w=W[i];for(let j=0;j<w;j++){let a=w===1?0:60*j/(w-1),c=w===1?60:a,d=-a-c;X.push([M*q[0]+a,M*q[1]+c,M*q[2]+d]);idx.push(i)}ends.push([X[X.length-w],X[X.length-1]])}
stat.states++;stat.nonuniform+=new Set(W).size>1;stat.roots+=n;stat.clones+=X.length;
let G=bank(Q,1),Hh=bank(Q,2),GX=bank(X,1),HX=bank(X,2);
let mapG=G.map(([c,d])=>[ends[Q.findIndex(p=>p[1]===c)][1][1],ends[Q.findIndex(p=>p[2]===d)][1][2]]);
let mapH=Hh.map(([d,a])=>[ends[Q.findIndex(p=>p[2]===d)][0][2],ends[Q.findIndex(p=>p[0]===a)][0][0]]);
const sort=x=>JSON.stringify(x.map(a=>a.join(',')).sort());
if(sort(GX)!==sort(mapG)||sort(HX)!==sort(mapH))throw Error('arc lift');stat.arcChecks+=G.length+Hh.length;
let V=0,J=0,VX=0,JX=0;
for(let i=0;i<G.length;i++)for(let j=0;j<Hh.length;j++){
let [C,D]=G[i],[E,A]=Hh[j],[c,d]=mapG[i],[e,a]=mapH[j];
if((D<=E)!==(d<=e))throw Error('compat');if(D>E){stat.incompatible++;continue}stat.compatible++;stat.equality+=D===E;
let lo=Math.max(A,-C-E),hi=Math.min(C,-A-D),lox=Math.max(a,-c-e),hix=Math.min(c,-a-d);
for(let k=0;k<X.length;k++){let q=Q[idx[k]],x=X[k];if((q[0]>=lo&&q[1]<=hi)!==(x[0]>=lox&&x[1]<=hix))throw Error('cluster filter');stat.fullClusterChecks++}
let v=H(Q,0,lo,hi,W),vx=H(X,0,lox,hix);if(v!==vx)throw Error('V bucket');V+=v;VX+=vx;
let S=Q.filter(p=>p[0]>=A&&p[2]>=D),T=Q.filter(p=>p[1]<=C&&p[2]<=E),SX=X.filter(p=>p[0]>=a&&p[2]>=d),TX=X.filter(p=>p[1]<=c&&p[2]<=e);
for(let k=0;k<X.length;k++){let q=Q[idx[k]],x=X[k];if((q[0]>=A&&q[2]>=D)!==(x[0]>=a&&x[2]>=d)||(q[1]<=C&&q[2]<=E)!==(x[1]<=c&&x[2]<=e))throw Error('candidate filter');stat.candidateChecks+=2}
if(!S.length||!T.length){if(SX.length&&TX.length)throw Error('candidate absent');continue}
let jc=Math.min(C,Math.max(...S.map(p=>p[1]))),ja=Math.max(A,Math.min(...T.map(p=>p[0]))),jcx=Math.min(c,Math.max(...SX.map(p=>p[1]))),jax=Math.max(a,Math.min(...TX.map(p=>p[0])));
let z=H(Q,0,ja,jc,W),zx=H(X,0,jax,jcx);if(z!==zx)throw Error('J bucket');J+=z;JX+=zx;
}
let [tv,tj]=triples(X);if(tv!==V||tj!==J||VX!==V||JX!==J)throw Error('direct count');stat.declaredV+=V;stat.expandedV+=tv;stat.declaredJ+=J;stat.expandedJ+=tj;stat.exact++;
}}
return stat;
}

console.log(JSON.stringify(main(),null,2));
