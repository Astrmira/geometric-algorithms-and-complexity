// Exact sparse dyadic arithmetic for real free-3D level-split digit paths.
const assert=(x,m)=>{if(!x)throw Error(m)};
const Z=new Map(),O=new Map([[0,1n]]);
function mon(e,c=1n){return c===0n?Z:new Map([[e,c]])}
function add(A,B){let C=new Map(A);for(let [e,c] of B){let z=(C.get(e)||0n)+c;if(z)C.set(e,z);else C.delete(e)}return C}
function scale(A,c){if(!c)return Z;return new Map([...A].map(([e,a])=>[e,a*c]))}
const sub=(A,B)=>add(A,scale(B,-1n));
function mul(A,B){let C=new Map();for(let [e,a] of A)for(let[f,b]of B){let t=e+f,z=(C.get(t)||0n)+a*b;if(z)C.set(t,z);else C.delete(t)}return C}
const sq=A=>mul(A,A),sum=(...A)=>A.reduce(add,Z),prod=(...A)=>A.reduce(mul,O);
const abs=x=>x<0n?-x:x;
function sign(A){
 let L=[...A].sort((a,b)=>a[0]-b[0]);if(!L.length)return 0;
 let rest=L.reduce((s,z)=>s+abs(z[1]),0n),cur=0n,prev=L[0][0];
 for(let [e,c] of L){
   let gap=e-prev;
   if(cur&&gap>rest.toString(2).length)return cur<0n?-1:1;
   cur=(cur<<BigInt(gap))+c;rest-=abs(c);prev=e;
   if(abs(cur)>rest)return cur<0n?-1:1;
 }
 return cur<0n?-1:cur>0n?1:0;
}
let seed=8465931n;const rng=m=>{seed=(1664525n*seed+1013904223n)&((1n<<32n)-1n);return Number((seed>>8n)%BigInt(m))};
const Ebase=16;
function words(m){let a=[[]];for(let b of m){let z=[];for(let w of a)for(let i=0;i<b;i++)z.push([...w,i]);a=z}return a}
function makeCfg(m,mixed){
 let B=[1];for(let i=1;i<m.length;i++)B.push(16*3**(m[i-1]-1)*B[i-1]);
 let W=words(m),idx=new Map(W.map((w,i)=>[w.join(","),i]));
 let H=h=>1+h.reduce((s,z,i)=>s+3**z*B[i],0);
 let T=h=>h.reduce((A,z,i)=>add(A,mon(Ebase*3*3**z*B[i])),Z);
 let V=W.map(h=>{let v=[];for(let i=0;i<h.length;i++){
   let k=m[i];if(!mixed){v.push(h[i]);continue}
   let hash=i+13;for(let z of h.slice(i+1))hash=31*hash+z;for(let z of v)hash=31*hash+z;
   let j=(hash>>>0)%(k+1);v.push(j>=k||h[i]<j?h[i]:h[i]===j?k-1:h[i]-1)
 }return v});
 assert(new Set(V.map(w=>w.join(","))).size===W.length,"switch permutation");
 let points=[];
 for(let h=0;h<W.length;h++)for(let j=0;j<m.length;j++)if(W[h][j]>0){
   let HH=H(W[h]),w=mon(Ebase*4*HH),eta=mon(Ebase*(8*HH-B[j])),ee=Ebase*4*3**W[h][j]*B[j],eps=mon(ee);
   let y=add(T(V[h]),eps),D=add(O,sq(y));
   let Y=prod(add(O,eta),sub(O,sq(y))),Zp=scale(prod(add(O,eta),y),2n);
   points.push({h,j,w,eta,eps,ee,y,D,Y,Zp});
 }
 let queries=[];
 for(let a=0;a<W.length;a++)for(let t=0;t<W.length;t++){
   let u=mon(Ebase*4*H(W[a])+4),s=T(W[t]),Du=add(O,sq(u)),Ds=add(O,sq(s));
   let A=scale(u,2n),Y=scale(prod(sq(u),sub(O,sq(s))),2n),Zp=scale(prod(sq(u),s),4n);
   assert(sign(sub(Du,scale(sq(u),4n)))>0,"origin strict inner: 2rho<1");
   queries.push({a,t,u,s,Du,Ds,A,Y,Zp});
 }
 return {m,B,W,idx,H,T,V,points,queries,mixed};
}
function expected(cfg,p,Q){
 let h=cfg.W[p.h],a=cfg.W[Q.a],t=cfg.W[Q.t],v=cfg.V[p.h],i=h.length-1;
 while(i>=0&&h[i]===a[i])i--;
 if(i<0||h[i]<a[i])return {hit:false,c:0};
 if(i!==p.j)return {hit:false,c:i<p.j?1:2};
 for(let j=0;j<i;j++)if(v[j]!==t[j])return {hit:false,c:3};
 return {hit:v[i]===t[i]||Math.min(v[i],t[i])>=h[i],c:3};
}
function signSimplified(p,Q){
 let w=p.w,e=p.eta,u=Q.u,y=p.y,s=Q.s;
 let A=sum(prod(sum(sq(w),scale(e,2n),sq(e)),Q.Du),scale(prod(u,w),-4n),scale(prod(sq(u),e),-4n));
 let B=scale(prod(sq(u),add(O,e),sq(sub(y,s))),8n);
 return sign(add(prod(A,p.D,Q.Ds),B));
}
function signDirect(p,Q){
 let D=prod(p.D,Q.Du,Q.Ds);
 let dx=sub(mul(p.w,D),prod(Q.A,p.D,Q.Ds));
 let dy=sub(prod(p.Y,Q.Du,Q.Ds),mul(Q.Y,p.D));
 let dz=sub(prod(p.Zp,Q.Du,Q.Ds),mul(Q.Zp,p.D));
 return sign(sum(sq(dx),sq(dy),sq(dz),scale(sq(D),-1n)));
}
const stats={banks:[],points:0,queries:0,simplifiedChecks:0,directPowerChecks:0,caseHitMiss:[[0,0],[0,0],[0,0],[0,0]],noncancellationExponentChecks:0,reversalMaskBanks:[],upperChecks:0};
for(let [m,mixed,limit,allDirect] of [
 [[2,2],false,0,true],[[2,3],true,0,true],[[3,3],true,0,true],
 [[2,2,2],false,0,false],[[2,3,2],true,0,false],[[3,2,3],true,1500,false],
 [[2,2,2,2],true,1500,false],[[2,3,2,2],true,1200,false]
]){
 let cfg=makeCfg(m,mixed),P=cfg.points,Q=cfg.queries;stats.points+=P.length;stats.queries+=Q.length;
 for(let p of P)for(let l=0;l<m.length;l++)for(let z=0;z<m[l];z++){
   assert(Math.abs(p.ee-Ebase*3*3**z*cfg.B[l])>=Ebase,"guard exponent distinct");stats.noncancellationExponentChecks++;
 }
 let before=stats.simplifiedChecks,bd=stats.directPowerChecks,bc=JSON.parse(JSON.stringify(stats.caseHitMiss));
 function one(pi,qi){
   let p=P[pi],q=Q[qi],e=expected(cfg,p,q),s=signSimplified(p,q);assert(s!==0&&((s<0)===e.hit),"strict simplified digit rule");stats.simplifiedChecks++;stats.caseHitMiss[e.c][e.hit?1:0]++;
   if(allDirect||((pi*17+qi*13)%19===0)){let t=signDirect(p,q);assert(t===s,"actual squared distance sign");stats.directPowerChecks++}
 }
 if(limit){for(let k=0;k<limit;k++)one(rng(P.length),rng(Q.length));}
 else{for(let p=0;p<P.length;p++)for(let q=0;q<Q.length;q++)one(p,q)}
 stats.banks.push({m,mixed,points:P.length,queries:Q.length,signs:stats.simplifiedChecks-before,direct:stats.directPowerChecks-bd,cases:stats.caseHitMiss.map((z,i)=>z.map((v,j)=>v-bc[i][j]))});
}
function maskReplay(m,d){
 let cfg=makeCfg(Array(d).fill(m),false),n=cfg.W.length,N=cfg.points.length;
 const label=new Map(cfg.points.map((p,i)=>[p.h+":"+p.j,i]));
 let lines=[];
 for(let i=0;i<d;i++){let L=new Map();for(let h of cfg.W){let key=h.filter((_,j)=>j!==i).join(",");if(!L.has(key))L.set(key,Array(m).fill(null));if(h[i]>0)L.get(key)[h[i]]=label.get(cfg.idx.get(h.join(","))+":"+i)}lines.push(L)}
 let Mcount=N<=12?2**N:80,large=0;
 for(let mask=0;mask<Mcount;mask++){
   let marked=Array.from({length:N},(_,j)=>N<=12?!!(mask&(1<<j)):rng(5)===0),M=marked.filter(Boolean).length,perm=[],total=0;
   for(let i=0;i<d;i++){
     let L=new Map();
     for(let [key,edges] of lines[i]){
       let p=Array(m),l=0;
       for(let z=1;z<=m;z++)if(z===m||marked[edges[z]]){
         let r=z-1,s=r-l+1;total+=Math.floor(s*s/4);for(let a=l;a<=r;a++)p[a]=l+r-a;l=z;
       }
       L.set(key,p);
     }
     perm.push(L);
   }
   let count=0,max=0;
   for(let a=0;a<n;a++){
     let h=cfg.W[a],t=[];
     for(let i=0;i<d;i++){
       let key=[...t,...h.slice(i+1)].join(","),p=perm[i].get(key);assert(p,"line context");t.push(p[h[i]]);
     }
     let qi={a,t:cfg.idx.get(t.join(","))},c=0;
     for(let j=0;j<N;j++)if(expected(cfg,cfg.points[j],qi).hit){assert(!marked[j],"reversal avoids all marked labels");c++}
     count+=c;max=Math.max(max,c);
   }
   assert(count===total,"exact reversal sum");
   let B=d*n/m+M;assert(4*B*count>=n*n*d*d-B*B,"Cauchy run bound");assert(max*n>=count,"averaging");
   if(m===2&&M<=N/2){assert(max>=Math.floor(d/4),"binary bound");large++}
 }
 for(let k=1;k<=d*m;k++){
   let Q=Math.max(1,Math.ceil(k/d)),marked=cfg.points.map(p=>cfg.W[p.h][p.j]%Q===0);
   for(let q of cfg.queries){let blocked=false,count=0;for(let j=0;j<N;j++)if(expected(cfg,cfg.points[j],q).hit){count++;if(marked[j])blocked=true}
     if(!blocked)assert(count<k,"specified equal spacing upper");stats.upperChecks++}
 }
 stats.reversalMaskBanks.push({m,d,n,N,masks:Mcount,binaryHalfMarkChecks:large});
}
for(let [m,d] of [[2,2],[2,3],[3,2],[2,4],[4,2]])maskReplay(m,d);
console.log(JSON.stringify(stats,null,2));
