'use strict';
/* Rational lens controls and finite independent-cell adaptive-reveal analog.
   These controls are independent of the continuous PPP asymptotic proof. */
function gcd(a,b){a=a<0n?-a:a;while(b){let t=a%b;a=b;b=t;}return a;}
function F(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];}
function add(a,b){return F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);}
function sub(a,b){return F(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);}
function mul(a,b){return F(a[0]*b[0],a[1]*b[1]);}
function div(a,b){return F(a[0]*b[1],a[1]*b[0]);}
function sq(a){return mul(a,a);}
function pow(a,n){return F(a[0]**BigInt(n),a[1]**BigInt(n));}
function cmp(a,b){return a[0]*b[1]>b[0]*a[1]?1:a[0]*b[1]<b[0]*a[1]?-1:0;}
function min(a,b){return cmp(a,b)<=0?a:b;}
const zero=F(0),one=F(1),two=F(2),four=F(4);
function assert(x,msg){if(!x)throw Error(msg);}
function lenses(){
 let banks=0,slices=0,maxima=0,subcritical=0;
 for(let den=2;den<=16;den++)for(let num=1;num<=den;num++){
   const m=F(num,den),m2=sq(m);
   if(cmp(m2,F(1,2))<=0||cmp(m,one)>=0)continue;
   let M2=sub(one,div(one,mul(four,m2)));
   let ratio=div(M2,m2),delta=pow(sub(one,div(one,mul(two,m2))),2);
   assert(cmp(ratio,sub(one,delta))===0&&cmp(M2,m2)<0,'positive exponent identity');subcritical++;
   for(let extra of [F(0),F(1,100),F(1,20)])for(let rr of [F(1),F(101,100),F(21,20)]){
     let b=add(m,extra),b2=sq(b),r2=sq(rr);
     if(cmp(r2,mul(two,b2))>=0)continue;
     let a=div(sub(mul(two,b2),r2),mul(two,b)),cap=sub(b2,sq(a));
     assert(cmp(a,zero)>0&&cmp(cap,sub(r2,div(sq(r2),mul(four,b2))))===0,'intersection identity');banks++;
     for(let h=0;h<=8;h++){
       let c=add(b,mul(rr,F(h,8))),c2=sq(c);
       if(cmp(c,add(b,rr))>0)continue;
       let ac=div(sub(add(b2,c2),r2),mul(two,c));
       assert(cmp(ac,a)>=0,'axial boundary monotonic');
       let mx=sub(b2,sq(ac));
       assert(cmp(mx,cap)<=0,'cross section max');maxima++;
       for(let j=-32;j<=32;j++){
         let x=mul(b,F(j,32)),x2=sq(x),d2=sq(sub(x,c));
         let exact=min(sub(b2,x2),sub(r2,d2));
         if(cmp(exact,zero)>=0)assert(cmp(exact,cap)<=0&&cmp(exact,mx)<=0,'literal slice exceeds maximum');
         slices++;
       }
     }
   }
 }
 return {banks,slices,maxima,subcritical};
}
function pc(x){let c=0;while(x){x&=x-1;c++;}return c;}
const dsq=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2;
function adapt(points,seed,innerR2,r2,occ,maxB){
 const N=points.length,all=(1<<N)-1;let targets=0;
 for(let i=0;i<N;i++)if(dsq(points[i],[0,0])<=innerR2)targets|=1<<i;
 assert(dsq(seed,[0,0])>innerR2,'seed in target');
 const contact=[...points,seed].map(x=>points.reduce((m,y,j)=>dsq(x,y)<=r2?m|(1<<j):m,0));
 let width=pc(targets&contact[N]);
 for(let i=0;i<N;i++)if(!(targets>>i&1))width=Math.max(width,pc(targets&contact[i]));
 const q=sub(one,occ),local=sub(one,pow(q,width));
 const cache=new Map();let branches=0;
 function solve(revealed,occupied,B){
   if(occupied&targets)return one;
   if(!B)return zero;
   const key=(BigInt(revealed)<<BigInt(N+8))|(BigInt(occupied)<<8n)|BigInt(B);
   if(cache.has(key))return cache.get(key);
   let best=zero;
   for(let i=0;i<=N;i++)if(i===N||(occupied>>i&1)){
     const addMask=contact[i]&~revealed&all;
     if(!addMask)continue;
     let value=zero,count=pc(addMask);
     for(let s=addMask;;s=(s-1)&addMask){
       branches++;
       let w=mul(pow(occ,pc(s)),pow(q,count-pc(s)));
       value=add(value,mul(w,solve(revealed|addMask,occupied|s,B-1)));
       if(!s)break;
     }
     if(cmp(value,best)>0)best=value;
   }
   cache.set(key,best);return best;
 }
 let opts=[];
 for(let B=1;B<=maxB;B++){
  let o=solve(0,0,B),ub=min(one,mul(F(B),local));
  assert(cmp(o,ub)<=0,'adaptive union bound fails');
  opts.push({B,opt:o.map(String),bound:ub.map(String)});
 }
 return {N,targets:pc(targets),width,states:cache.size,branches,opts};
}
function banks(){
 let s=123456789;
 function rnd(){s=(Math.imul(s,1664525)+1013904223)>>>0;return s;}
 let out=[];
 const core=[[0,0],[1,0],[-1,0],[0,1],[0,-1],[2,0],[2,1],[2,-1],[3,0],[3,1],[3,-1],[4,0],[4,1],[4,-1],[1,1],[1,-1]];
 for(let j=0;j<20;j++){
   const a=core.slice();
   for(let i=a.length-1;i>0;i--){const k=rnd()%(i+1);[a[i],a[k]]=[a[k],a[i]];}
   const points=a.slice(0,8+j%4),r2=[2,4,5,8,9][j%5],occ=[F(1,3),F(1,2),F(2,3)][j%3],seed=[5,0];
   out.push({points,r2,occ:occ.map(String),...adapt(points,seed,1,r2,occ,5)});
 }
 return out;
}
const examples=[.02,.10,.20,.30,.34].map(alpha=>{const m=Math.exp(-alpha),M=Math.sqrt(1-1/(4*m*m)),gamma=Math.log(m/M);return{alpha,m,M,gamma,ratioToCriticalGapSquared:gamma/(Math.log(2)/2-alpha)**2}});

function weightedControls(){
 let banks=0,pairs=0,symchecks=0,derivChecks=0,strictImprove=0;
 // M ratio neighbor-radius/nearest, L'^2 < L^2.
 for(let den=3;den<=20;den++)for(let num=den+1;num<2*den;num++){
  const M=F(num,den),M2=sq(M);
  if(cmp(M2,two)>=0)continue;
  const L2=div(sq(M2),mul(four,sub(M2,one)));
  const Fxy=(x,y)=>{const w=div(sub(add(sq(x),sq(y)),M2),mul(two,mul(x,y)));
    return cmp(w,one)>=0?zero:mul(mul(x,y),sub(one,sq(w)));};
  for(let bden of [4,8,12])for(let bi=bden;bi<=bden*3;bi++){
    const B=F(bi,bden);
    if(cmp(sq(B),L2)>=0)continue;
    const bd=Fxy(B,B);if(cmp(bd,zero)<=0)continue;banks++;
    for(let xi=0;xi<=32;xi++){let x=add(B,F(xi,16));if(cmp(sq(x),L2)>=0)break;
      const f=Fxy(x,B);
      // Strict weighted improvement over diagonal lens bound for x<L.
      if(cmp(f,zero)>0){assert(cmp(f,mul(div(x,B),bd))<=0,'monotone angular cosine');
      if(xi)assert(cmp(f,mul(div(x,B),bd))<0,'strict cosine increase');strictImprove++;}
      const derivative=add(sub(mul(two,add(sq(B),M2)),mul(F(3),sq(x))),div(sq(sub(sq(B),M2)),sq(x)));
      const rootpoly=sub(sub(mul(F(3),sq(sq(x))),mul(mul(two,add(sq(B),M2)),sq(x))),sq(sub(sq(B),M2)));
      assert(cmp(derivative,zero)===-cmp(rootpoly,zero),'derivative root sign');derivChecks++;
      for(let yi=0;yi<=32;yi++){const y=add(B,F(yi,16));if(cmp(sq(y),L2)>=0)break;
       const ff=Fxy(x,y),s=div(add(x,y),two);
       assert(cmp(ff,one)<0,'weighted strict subcritical contraction');pairs++;
       assert(cmp(ff,Fxy(s,s))<=0,'fixed-sum diagonal dominance');symchecks++;
      }
    }
  }
 }
 return{banks,pairs,symchecks,derivChecks,strictImprove};
}
const tradeoff=[];
for(const alpha of [.02,.05,.10,.20,.30,.34]){const M=Math.exp(alpha),L=M*M/(2*Math.sqrt(M*M-1));for(const fraction of [0,.25,.75]){const B=1+fraction*(L-1),x=Math.min(L,Math.sqrt((B*B+M*M+2*Math.sqrt(B**4-B*B*M*M+M**4))/3)),w=(x*x+B*B-M*M)/(2*x*B),f=x*B*(1-w*w);tradeoff.push({alpha,L,B,x,weightedEta:.5*Math.log(L/B/f),lensEta:-.5*Math.log(M*M-M**4/(4*B*B))});}}

const data={lenses:lenses(),adaptive:banks(),examples,weighted:weightedControls(),tradeoff};
if(typeof console!=='undefined')console.log(JSON.stringify(data));
data;