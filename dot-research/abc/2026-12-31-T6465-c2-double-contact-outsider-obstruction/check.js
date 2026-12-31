// Double-contact uniform-mesh intended incidence and actual sphere outsider.
// Integer/rational controls. The toy lattice sizes are reduced; exact actual
// sphere controls use the literal large-scale normalization separately.
"use strict";
function ck(x,s){if(!x)throw Error(s)}
const R={toyBanks:0,integerRows:0,completeLabels:0,intendedIncidences:0,
 actualPairCodegreeChecks:0,prunedRows:0,prunedLabels:0,prunedIncidences:0,
 firstContactChecks:0,secondContactChecks:0,reciprocalProductChecks:0,
 trueProjectionChecks:0,exactCommonThresholdChecks:0,
 uniformMeshControls:0,physicalSphereLabels:0,physicalIntendedHits:0,
 actualOutsiderHits:0,actualNestedRadiusChecks:0,banks:[]};
function toy(B,k,d,X,Z){
 const K=k-1,A=B**(k-1),W=2*X+1,V=2*Z+1,M=W**3*V**2;
 const rows=Array.from({length:M},(_,i)=>{
  const z2=i%V;i=Math.floor(i/V);const z1=i%V;i=Math.floor(i/V);
  const y=i%W;i=Math.floor(i/W);const s=i%W;i=Math.floor(i/W);const x=i;
  return [x-X,s-X,y-X,z1-Z,z2-Z]});
 const marks=Array.from({length:M},()=>[]),labels=[];
 const inside=(x,s,y,z1,z2)=>Math.abs(x)<=X&&Math.abs(s)<=X&&Math.abs(y)<=X&&Math.abs(z1)<=Z&&Math.abs(z2)<=Z;
 for(let j=0;j<k;j++){
  const a=K*B**j,c=-j*B**j,h=B**(k-1-j),map=new Map();
  for(let i=0;i<M;i++){
   const [x,s,y,z1,z2]=rows[i],t=Math.floor(x/a),u1=y*a-x*h,u2=y*c-s*h,
   x0=x-t*a,s0=s-t*c,y0=y-t*h,z10=z1-t*u1,z20=z2-t*u2,
   blk=Math.floor(t/d),l=blk*d,r=l+d-1;
   if(!inside(x0+l*a,s0+l*c,y0+l*h,z10+l*u1,z20+l*u2)||
      !inside(x0+r*a,s0+r*c,y0+r*h,z10+r*u1,z20+r*u2))continue;
   const key=[x0,s0,y0,z10,z20,blk].join(":");let p=map.get(key);
   if(p===undefined){p=labels.length;map.set(key,p);labels.push({j,a,c,h,ids:[]})}
   marks[i].push(p);labels[p].ids.push(i);R.intendedIncidences++;
  }
 }
 for(const p of labels)ck(p.ids.length===d,"complete five-dimensional trajectory label");
 R.toyBanks++;R.integerRows+=M;R.completeLabels+=labels.length;
 const seen=new Set();
 for(const S of marks)for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){
  const z=S[i]*labels.length+S[j];ck(!seen.has(z),"actual enumerated abstract pair codegree");seen.add(z);R.actualPairCodegreeChecks++;
 }
 // Small exact nontrivial pruning; the asymptotic proof uses k/128,d/128.
 const dr=Int16Array.from(marks.map(s=>s.length)),dl=Int16Array.from(labels.map(p=>p.ids.length)),
  ar=new Uint8Array(M).fill(1),al=new Uint8Array(labels.length).fill(1),Qr=[],Ql=[];
 for(let i=0;i<M;i++)if(dr[i]<1)Qr.push(i);for(let p=0;p<labels.length;p++)if(dl[p]<2)Ql.push(p);
 let ir=0,il=0;
 while(ir<Qr.length||il<Ql.length){
  while(ir<Qr.length){const i=Qr[ir++];if(!ar[i])continue;ar[i]=0;for(const p of marks[i])if(al[p]&&--dl[p]<2)Ql.push(p)}
  while(il<Ql.length){const p=Ql[il++];if(!al[p])continue;al[p]=0;for(const i of labels[p].ids)if(ar[i]&&--dr[i]<1)Qr.push(i)}
 }
 const mr=ar.reduce((a,b)=>a+b,0),nl=al.reduce((a,b)=>a+b,0);ck(mr>0&&nl>0,"nonempty pruned exact toy bank");
 let E=0;
 for(let p=0;p<labels.length;p++)if(al[p]){
  const L=labels[p],ids=L.ids.filter(i=>ar[i]);
  ck(ids.length===dl[p]&&ids.length>=2,"retained label actual degree");
  E+=ids.length;
  const [x,s,y,z1,z2]=rows[ids[0]],yp=L.j*x+K*s,Tp=L.j*z1+K*z2+L.j*x*y+K*s*y;
  for(const i of ids){
   const [xx,ss,yy,zz1,zz2]=rows[i];
   ck(L.j*xx+K*ss===yp,"actual uniform-x projected line identity");R.trueProjectionChecks++;
   ck(L.j*zz1+K*zz2+L.j*xx*yy+K*ss*yy===Tp,"exact common true sphere linear threshold");R.exactCommonThresholdChecks++;
  }
  for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++){
   const [x,s,y,z1,z2]=rows[ids[i]],[xx,ss,yy,zz1,zz2]=rows[ids[j]],dy=yy-y;
   ck((zz1-xx*yy)-(z1-x*y)+(x+xx)*dy===0,"first exact contact");R.firstContactChecks++;
   ck((zz2-ss*yy)-(z2-s*y)+(s+ss)*dy===0,"second exact contact");R.secondContactChecks++;
   ck(Math.abs((xx-x)*dy)<=d*d*K*A&&Math.abs((ss-s)*dy)<=d*d*K*A,"both reciprocal product upper bounds");R.reciprocalProductChecks++;
  }
 }
 R.prunedRows+=mr;R.prunedLabels+=nl;R.prunedIncidences+=E;
 R.banks.push({B,k,d,X,Z,M,labels:labels.length,survivingRows:mr,survivingLabels:nl,survivingIncidences:E,
  reducedBoxAndPruningThresholds:true});
}
toy(2,2,2,2,4);toy(2,3,2,3,6);
// Exact mesh occupancy upper controls for several arbitrary label selections.
for(const k of [1024,4096,8192]){
 for(const gap of [1,3,7,19]){
  const A=[];for(let j=0;j<k;j+=gap)A.push(j);
  for(let l=0;l<k;l+=Math.floor(k/17)){
   const count=A.filter(j=>j>=l&&64*(j-l)<=k-1).length;
   ck(64*count<=k-1+128,"uniform projected mesh interval count");R.uniformMeshControls++;
  }
 }
}
// Actual physical balls, literal normalization, use exact rational root
// bisection for three concrete labels. All intended trajectories give equal
// true score, and outsider with same (x,s,y,z1) and lower z2 genuinely hits.
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a}
function f(a,b=1n){if(b<0n){a=-a;b=-b}let d=gcd(a,b);return [a/d,b/d]}
const z=f(0n),o=f(1n),add=(a,b)=>f(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),
 sub=(a,b)=>f(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>f(a[0]*b[0],a[1]*b[1]),
 div=(a,b)=>f(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),
 eql=(a,b)=>a[0]*b[1]===b[0]*a[1],le=(a,b)=>a[0]*b[1]<=b[0]*a[1],lt=(a,b)=>a[0]*b[1]<b[0]*a[1];
const B=257n,k=5n,K=k-1n,A=B**(k-1n),d=A,X=10n*d*K*A,Z=4n*X*d*K*A,kap=f(1n,100n*K*A);
function pars([x,s,y,z1,z2]){return {m:f(x,X),b:f(s,X),be:f(y,X),al:f(z1-x*y,2n*X*X),ta:f(z2-s*y,2n*X*X)}}
function threshold(p,x,y){return add(add(mul(p.al,x),mul(p.be,y)),p.ta)}
function score(p,x,y,h){return sub(sub(sub(h,threshold(p,x,y)),mul(kap,add(sq(x),sq(y)))),mul(kap,sq(h)))}
function root(C,den){
  function good(Z){return (Z*den*kap[1]-kap[0]*Z*Z)*C[1]>=C[0]*den*den*kap[1]}
  let lo=-8n*den,hi=8n*den;ck(!good(lo)&&good(hi),"actual positive root branch bracket");
  while(hi-lo>1n){let m=(lo+hi)>>1n;if(good(m))hi=m;else lo=m}
  return f(hi,den);
}
const initial=[2n,3n,5n,7n,11n],p0=pars(initial);
for(const j of [0n,2n,4n]){
 const a=K*B**j,c=-j*B**j,h=B**(K-j),u1=initial[2]*a-initial[0]*h,u2=initial[2]*c-initial[1]*h;
 const pointX=f(j,K),pointY=add(mul(p0.m,pointX),p0.b),T=threshold(p0,pointX,pointY),
  target=mul(kap,f(1n,1n<<80n)),den=1n<<300n,
  Zp=root(add(add(T,target),mul(kap,add(sq(pointX),sq(pointY)))),den);
 const trueScore=score(p0,pointX,pointY,Zp);
 for(const t of [0n,1n,7n,d-1n]){
  const q=[initial[0]+t*a,initial[1]+t*c,initial[2]+t*h,initial[3]+t*u1,initial[4]+t*u2];
  ck(abs(q[0])<=X&&abs(q[1])<=X&&abs(q[2])<=X&&abs(q[3])<=Z&&abs(q[4])<=Z,"actual literal large-scale orbit row within outer cube");
  const p=pars(q);
  ck(eql(add(mul(p.m,pointX),p.b),pointY),"true projected line at intended label");
  ck(eql(threshold(p,pointX,pointY),T),"exact same sphere linear threshold");
  const sc=score(p,pointX,pointY,Zp);
  ck(eql(sc,trueScore)&&lt(z,sc)&&le(sc,mul(f(2n),target)),"true shallow intended actual sphere hit");
  R.physicalIntendedHits++;
 }
 const out=pars([initial[0],initial[1],initial[2],initial[3],initial[4]-1n]),outs=score(out,pointX,pointY,Zp);
 ck(lt(out.ta,p0.ta)&&eql(out.al,p0.al)&&eql(out.be,p0.be),"actual larger outsider radius same center");
 ck(lt(trueScore,outs)&&lt(z,outs),"strict actual positive outsider sphere hit");
 R.actualNestedRadiusChecks++;R.actualOutsiderHits++;R.physicalSphereLabels++;
}
console.log(JSON.stringify(R,null,2));
