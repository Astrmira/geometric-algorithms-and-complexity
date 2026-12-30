'use strict';
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
class Q{constructor(n,d=1n){n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d;}let g=gcd(n,d);this.n=n/g;this.d=d/g;}add(q){return new Q(this.n*q.d+q.n*this.d,this.d*q.d);}sub(q){return new Q(this.n*q.d-q.n*this.d,this.d*q.d);}mul(q){return new Q(this.n*q.n,this.d*q.d);}sq(){return this.mul(this);}sign(){return this.n<0n?-1:this.n>0n?1:0;}cmp(q){return this.sub(q).sign();}}
const q=(a,b=1)=>new Q(a,b),zero=q(0),one=q(1),two=q(2),sum=L=>L.reduce((x,y)=>x.add(y),zero),norm=P=>sum(P.map(x=>x.sq())),sub=(P,Q)=>P.map((x,i)=>x.sub(Q[i]));
function dot(P,Q){return sum(P.map((x,i)=>x.mul(Q[i])));}
function add(P,Q){return P.map((x,i)=>x.add(Q[i]));} function scale(P,k){return P.map(x=>x.mul(k));}
function dist2(P,Q){return norm(sub(P,Q));}
function pow(W,p){return dot(W,[norm(p),...p,one]);}
function physical(W,p){let A=W[0];assert(A.sign()>0);let center=W.slice(1,4).map(x=>new Q(-x.n*A.d,2n*x.d*A.n)),rad=norm(center).sub(new Q(W[4].n*A.d,W[4].d*A.n));assert(rad.sign()>0);return norm(sub(p,center)).sub(rad).mul(A);}
function triangleBank(n){
 let h=q(1,n),W=[one,zero,zero,zero,q(-1)],T=scale([one,zero,zero,zero,one],h.sq()),U=[[zero,one,zero,zero,zero],[zero,q(-3,5),q(4,5),zero,zero],[zero,q(-3,5),q(-4,5),zero,zero]],weights=[q(3,8),q(5,16),q(5,16)],Z=U.map(x=>add(add(W,T),scale(x,h)));
 for(let u of U)assert(norm(u).cmp(one)===0&&dot(u,W).sign()===0&&dot(u,T).sign()===0);
 let R2=norm(Z[0]);assert(Z.every(z=>norm(z).cmp(R2)===0&&dot(z,W).cmp(norm(W))===0&&norm(z).cmp(norm(W).mul(two))<0));
 let avg=Z.map((z,i)=>scale(sub(z,W),weights[i])).reduce(add);assert(dist2(avg,T).sign()===0,"near-zero tangent convex combination");
 let opposite=scale(add(sub(Z[1],W),sub(Z[2],W)),q(1,2)),first=sub(Z[0],W),endPlus=add(T,scale(U[0],h.mul(q(3,5)))),endMinus=opposite;
 assert(dist2(endPlus,add(scale(first,q(3,4)),scale(opposite,q(1,4)))).sign()===0,"symmetric chord actual convex combination");
 assert(dist2(scale(add(endPlus,endMinus),q(1,2)),T).sign()===0);let radius=h.mul(q(3,5));assert(norm(T).cmp(radius.sq().mul(h.sq()).mul(q(6)))<=0,"relative chord deficit");
 let points=[];for(let s of [-1,1])for(let i of [-1,0,1])for(let j of [-1,0,1])points.push([h.mul(q(i,8)),h.mul(q(j,8)),one.sub(h.sq().mul(q(1,16))).mul(q(s))]);
 let signs=0;for(let p of points){assert(pow(W,p).sign()<0&&pow(W,p).cmp(physical(W,p))===0);for(let z of Z){assert(pow(z,p).sign()>0&&pow(z,p).cmp(physical(z,p))===0);signs++;}}
 let rays=[W,...Z],rayEvents=0,samples=0;for(let p of rays)for(let a of [-1,0,1])for(let b of [-1,0,1])for(let c of [-1,0,1]){let g=add(scale(p,q(2)),[zero,h.mul(q(a)),h.mul(q(b)),h.mul(q(c)),zero]),count=0;for(let i=0;i<rays.length;i++){let w=rays[i],ww=norm(w),gw=dot(g,w);if(gw.sign()<=0)continue;if(rays.every(z=>dot(g,z).mul(ww).sub(gw.mul(dot(w,z))).sign()<=0))count++;}assert(count<=1,"disjoint cone-ray projection events");rayEvents+=count;samples++;}
 return{n,centralHits:points.length,actualGuardMisses:signs,virtualChords:1,raySamples:samples,rayEvents};
}
function floor(x,d){let q=x/d,r=x%d;return r<0n?q-1n:q;}
function key(p,n,a){let h=1n<<BigInt(n),sign=n%2?-1n:1n;return p.map((x,i)=>String(floor(3n*x-sign*BigInt(a[i])*h,3n*h))).join(",");}
function gridBank(N,seed,huge){
 let P=[],seen=new Set(),ri=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;};
 for(let j=0;j<N;j++){let a=BigInt(ri(143)-70),b=BigInt(ri(143)-70),g=BigInt(ri(143)-70),s=BigInt(ri(huge?301:17));let v=[a<<s,b<<s,g<<s];let k=v.join(",");if(seen.has(k)){j--;continue;}seen.add(k);P.push(v);}
 let A=[];for(let x=0;x<3;x++)for(let y=0;y<3;y++)for(let z=0;z<3;z++)A.push([x,y,z]);
 let maxv=P.flat().reduce((m,x)=>abs(x)>m?abs(x):m,1n),hi=maxv.toString(2).length+8,branchCounts=[],branchChecks=0,coverChecks=0;
 for(let a of A){let branch=new Set(),prev=new Map(P.map((p,i)=>[i,key(p,0,a)]));for(let n=1;n<=hi;n++){let G=new Map();for(let i=0;i<P.length;i++){let k=key(P[i],n,a);if(!G.has(k))G.set(k,{labels:[],children:new Set()});let g=G.get(k);g.labels.push(i);g.children.add(prev.get(i));prev.set(i,k);}for(let g of G.values())if(g.children.size>=2){let S=g.labels.join(",");assert(!branch.has(S),"unique branching membership");branch.add(S);}}assert(branch.size<=N-1,"compressed dyadic branching count");branchCounts.push(branch.size);branchChecks+=branch.size;}
 for(let t=0;t<300;t++){let S=[...new Set(Array.from({length:2+ri(12)},()=>ri(N)))];if(S.length<2)continue;let d=0n;for(let i of S)for(let j of S)for(let v=0;v<3;v++)if(abs(P[i][v]-P[j][v])>d)d=abs(P[i][v]-P[j][v]);let n=0,h=1n;while(h<=3n*d){h*=2n;n++;}assert(h<=6n*d);let chosen=A.find(a=>S.every(i=>key(P[i],n,a)===key(P[S[0]],n,a)));assert(chosen,"adjacent grid covers subset");while(n>0&&S.every(i=>key(P[i],n-1,chosen)===key(P[S[0]],n-1,chosen)))n--;assert(n>0&&(1n<<BigInt(n))<=6n*d,"true LCA branching fit");coverChecks++;}
 return{N,huge,scales:hi,branchChecks,coverChecks,maxBranches:Math.max(...branchCounts)};
}
const triangles=[16,32,128,512,2048].map(triangleBank),grids=[[24,1631,false],[40,76,true],[64,2031,true]].map(x=>gridBank(...x));
const result={triangles,grids,totalGuardMisses:triangles.reduce((s,c)=>s+c.actualGuardMisses,0),virtualChords:triangles.length,rayProjectionChecks:triangles.reduce((s,c)=>s+c.raySamples,0),rayEvents:triangles.reduce((s,c)=>s+c.rayEvents,0),branchingChecks:grids.reduce((s,c)=>s+c.branchChecks,0),coverChecks:grids.reduce((s,c)=>s+c.coverChecks,0)};
console.log(JSON.stringify(result,null,2));