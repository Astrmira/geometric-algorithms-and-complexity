// Exact rational sphere powers, common coefficient records, outside-pole
// inversion, and shallow projected triple controls (no numerical geometry).
function assert(x,m){if(!x)throw Error(m)}
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a||1n}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);assert(b!==0n,"denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(x,y)=>R(x[0]*y[1]+y[0]*x[1],x[1]*y[1]);
const sub=(x,y)=>R(x[0]*y[1]-y[0]*x[1],x[1]*y[1]);
const mul=(x,y)=>R(x[0]*y[0],x[1]*y[1]);
const div=(x,y)=>R(x[0]*y[1],x[1]*y[0]);
const sq=x=>mul(x,x), neg=x=>[-x[0],x[1]], aa=x=>[abs(x[0]),x[1]];
const cmp=(x,y)=>{let t=x[0]*y[1]-y[0]*x[1];return t<0n?-1:t>0n?1:0}
const eq=(x,y)=>cmp(x,y)===0, zero=R(0),one=R(1);
const norm2=v=>v.reduce((s,x)=>add(s,sq(x)),zero);
const sv=(p,q)=>p.map((x,i)=>sub(x,q[i]));
const av=(p,q)=>p.map((x,i)=>add(x,q[i]));
const scale=(p,a)=>p.map(x=>mul(x,a));
const cross=(a,b)=>[sub(mul(a[1],b[2]),mul(a[2],b[1])),sub(mul(a[2],b[0]),mul(a[0],b[2])),sub(mul(a[0],b[1]),mul(a[1],b[0]))];
function floor(x){return x[0]>=0n?x[0]/x[1]:-((-x[0]+x[1]-1n)/x[1])}
function fmt(x){return x[0]+"/"+x[1]}
function hom(v){let d=v.reduce((a,x)=>a*x[1]/gcd(a,x[1]),1n);return {d,n:v.map(x=>x[0]*(d/x[1]))}}
function idiff(a,b){return {d:a.d*b.d,n:a.n.map((x,i)=>x*b.d-b.n[i]*a.d)}}
const inorm=v=>v.reduce((s,x)=>s+x*x,0n);
const icross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];

function max(a){return a.reduce((x,y)=>cmp(x,y)>=0?x:y)}
function record(C,r2,F){
 const A=add(one,max(C.map(aa))),b=div(sub(r2,norm2(C)),A);
 const bc=cmp(b,R(-8))<0?R(-8):cmp(b,R(8))>0?R(8):b;
 const coeff=[bc,...C.map(x=>div(mul(R(2),x),A)),div(R(-1),A)];
 return {A,b,coeff,key:coeff.map(x=>String(floor(mul(x,R(F**8n))))).join(",")};
}
function clipScore(rec,p){return rec.coeff.reduce((s,x,i)=>add(s,mul(x,i===0?one:i===4?norm2(p):p[i-1])),zero)}
let seed=1231781;function rnd(n){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed%n}
const tests=[];
for(const F of [64n,128n,256n])for(const rad of [1n,19n,1024n,1n<<127n]){
 const C=[zero,zero,R(rad)],r2=R(rad*rad),pole=[zero,zero,R(-4)],
       D=sub(norm2(sv(pole,C)),r2),newC=scale(sv(C,pole),div(one,D)),
       newR2=div(r2,sq(D)),A=add(one,R(rad)),eps=R(1,F**8n*rad*rad);
 assert(cmp(D,A)>=0&&cmp(norm2(newC),R(16))<=0,"outside pole normalized center");
 const P=[];
 // Real rational sphere points, with strict inward/outward offsets; a
 // line of neighboring parameter values probes near-collinear triples.
 const param=[];
 for(let j=-7;j<=7;j++)param.push([R(j,4n*F*rad),R(0)]);
 for(let i=0;i<27;i++)param.push([R(rnd(17)-8,64n*rad),R(rnd(17)-8,64n*rad)]);
 let powers=0,shallow=0,outs=0;
 for(let i=0;i<param.length;i++){
   const [u,v]=param[i],uv=add(sq(u),sq(v)),den=add(one,uv);
   const base=[div(mul(R(2n*rad),u),den),div(mul(R(2n*rad),v),den),div(mul(R(2n*rad),uv),den)];
   assert(eq(norm2(sv(base,C)),r2),"exact sphere parametrization");
   const gamma=i%7===0?add(one,eps):sub(one,eps),p=av(C,scale(sv(base,C),gamma));
   assert(p.every(x=>cmp(aa(x),R(1,2))<0),"inside normalized cube");
   const raw=sub(r2,norm2(sv(p,C))),g=div(raw,A),dp=norm2(sv(p,pole)),
      y=scale(sv(p,pole),div(one,dp)),slack=sub(newR2,norm2(sv(y,newC)));
   assert(eq(slack,div(raw,mul(D,dp))),"exact physical inversion powers");
   assert(cmp(slack,zero)===cmp(g,zero),"sign preservation");
   if(cmp(raw,zero)>0){assert(cmp(g,R(1,F**6n))<0&&cmp(slack,R(1,F**6n))<0,"actual shallow");P.push({p,y,hp:hom(p),hy:hom(y),dp});shallow++}else outs++;
   powers++;
 }
 const q=R(1,1000n*F),q2=sq(q),areaMin=div(mul(q2,mul(q2,q2)),R(6400));
 let pairs=0,triples=0,nearLineTriples=0,projectionStep=0,projectionEnumerated=0;
 const good=new Map();
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){
   const dx=idiff(P[i].hp,P[j].hp),dy=idiff(P[i].hy,P[j].hy),d0=inorm(dx.n),d1=inorm(dy.n);
   const a=P[i].dp,b=P[j].dp;
   assert(d1*dx.d*dx.d*a[0]*b[0]===d0*dy.d*dy.d*a[1]*b[1],"exact inversion distance identity");
   good.set(i+":"+j,d1*q2[1]>=q2[0]*dy.d*dy.d);pairs++;
 }
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++){
   if(!good.get(i+":"+j)||!good.get(i+":"+k)||!good.get(j+":"+k))continue;
   const A=idiff(P[j].hy,P[i].hy),B=idiff(P[k].hy,P[i].hy),n=icross(A.n,B.n),nd=A.d*B.d,n2=inorm(n);
   assert(n2*areaMin[1]>=areaMin[0]*nd*nd,"separated actual shallow triple area");
   triples++;if(k<12)nearLineTriples++;
   const T=R(128,F**12n),big=100n*n[0]*n[0]>=n2?0:100n*n[1]*n[1]>=n2?1:-1;
   if(big>=0){
      assert(abs(n[big])*T[1]>2n*T[0]*nd*F,"projection step separates tiny determinant");projectionStep++;
      if(triples%251===0){
        const fixed=BigInt(rnd(Number(F))),small=[];
        for(let z=0n;z<F;z++){
           const st=[fixed,fixed];st[big]=z;
           const val=n[2]*F+st[0]*n[0]+st[1]*n[1];
           if(abs(val)*T[1]<=T[0]*nd*F)small.push(z)
        }assert(small.length<=1,"fixed other coefficient, at most one mesh hit");projectionEnumerated++;
      }
   }else{
      const lower=abs(n[2])-abs(n[0])-abs(n[1]);
      assert(lower*T[1]>T[0]*nd,"normal z dominates bounded projection");
      projectionStep++;
   }
 }
 tests.push({F:String(F),radiusBits:rad.toString(2).length,powers,shallow,outs,pairs,triples,nearLineTriples,projectionStep,projectionEnumerated});
}
// Deep record controls with actual powers. Different squared radii can
// have identical clipped normalized records, including large constants.
let records=0,deepComparisons=0,clipChecks=0;
for(const F of [64n,128n,256n])for(const C of [[zero,zero,zero],[R(1,3),R(-2,5),R(7,13)],[R(1024),R(-17),zero]]){
 const base=add(norm2(C),R(6,5)),centers=[base,add(base,R(1,F**10n)),R(1,100),R(1n<<200n)];
 const recs=centers.map(r2=>record(C,r2,F));records+=recs.length;
 for(let z=0;z<120;z++){
   const p=[0,1,2].map(()=>R(rnd(999)-499,1000));
   const exact=centers.map((r2,i)=>div(sub(r2,norm2(sv(p,C))),recs[i].A));
   for(let i=0;i<centers.length;i++){
     const g=exact[i],gc=clipScore(recs[i],p);
     assert(cmp(g,zero)===cmp(gc,zero),"constant clipping sign");clipChecks++;
     if(cmp(g,R(1,F**6n))>=0){assert(cmp(gc,R(1,F**6n))>=0,"deep survives clip");
       for(let j=0;j<centers.length;j++)if(recs[i].key===recs[j].key){assert(cmp(exact[j],zero)>0,"same record preserves actual deep hit");deepComparisons++}
     }
   }
 }
}
const ans={tests,records,deepComparisons,clipChecks};
if(typeof module!=="undefined")module.exports=ans;if(typeof console!=="undefined")console.log(JSON.stringify(ans,null,2));
