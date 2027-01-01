"use strict";
const stats={assertions:0,exactOutcomeBanks:0,heterogeneousBanks:0,inactiveLabels:0,sampleOutcomes:0,
  energyMomentChecks:0,markCapOutcomeChecks:0,nontrivialTrimOutcomes:0,exactGoodEvents:0,
  fixedWitnessSampleChecks:0,geometricBanks:0,actualBallFaces:0,actualBallSigns:0,
  inscribedFaces:0,actualCapSigns:0,geometryEnergyChecks:0,highOverlapNeighborChecks:0,
  largeOverlapPairs:0,maxActiveLabelsPerFace:0};
function ok(v,m){if(!v)throw Error(m);stats.assertions++}
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c}return a||1n}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,R(-b[0],b[1])),
mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),
sq=a=>mul(a,a),cmp=(a,b)=>{let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0};
const z=R(0),one=R(1),sum=a=>a.reduce(add,z),prod=a=>a.reduce(mul,one),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),
max=a=>a.reduce((x,y)=>cmp(x,y)>=0?x:y,z);
const has=(m,i)=>!!(m&(1n<<BigInt(i))), mask=a=>a.reduce((m,i)=>m|(1n<<BigInt(i)),0n);
const ids=(m,n)=>Array.from({length:n},(_,i)=>i).filter(i=>has(m,i));
function pop(x){let n=0;for(;x;x&=x-1n)n++;return n}
function setup(n,edges,p,weights){
 const A=ids(mask(p.map((x,i)=>cmp(x,z)>0?i:-1).filter(i=>i>=0)),n),P=sum(p);
 const lam=m=>sum(ids(m,n).map(i=>p[i])),pi=m=>prod(ids(m,n).map(i=>sub(one,p[i]))),active=mask(A);
 const E=edges.map((m,i)=>({m,w:weights[i],l:lam(m),s:div(weights[i],pi(m))})).filter(e=>cmp(e.l,z)>0);
 const mu=sum(E.map(e=>mul(e.l,e.w))),d=div(mu,P),deg=p.map((_,v)=>sum(E.filter(e=>has(e.m,v)).map(e=>e.w)));
 ok(cmp(mu,dot(p,deg))===0,"first weighted intensity");
 let Q=z,Y2=z;
 for(const e of E)for(const f of E){const m=e.m&f.m,a=div(mul(e.w,f.w),pi(m));Q=add(Q,mul(lam(m),a));Y2=add(Y2,mul(mul(e.l,f.l),a))}
 const Xi=div(Y2,sq(mu)),energy=div(mul(P,Q),sq(mu)),K2=div(dot(p,deg.map(sq)),mul(P,sq(d)));
 ok(cmp(Xi,one)>=0&&cmp(energy,Xi)>=0,"second moment Cauchy and Jensen");
 return {A,P,E,mu,d,deg,Q,Y2,Xi,energy,K2,active,lam,pi}
}
function verifyOutcomes(n,edgeIds,p,weights){
 const edges=edgeIds.map(mask),T=setup(n,edges,p,weights);
 const {P,E,mu,d,Q,Y2,Xi,energy,active}=T,cap=mul(R(128),mul(mul(energy,Xi),d)),
 caps=[d,mul(R(2),d),mul(R(4),d),cap],lossExp=caps.map(()=>z);
 let total=z,EY=z,EY2=z,EQ=z,goodProb=z,goodWitnesses=[];
 for(let b=0;b<(1<<n);b++){
  const m=BigInt(b),pr=prod(p.map((x,i)=>has(m,i)?x:sub(one,x)));
  const W=E.filter(e=>!(e.m&m)),Z=p.map((_,v)=>sum(W.filter(e=>has(e.m,v)).map(e=>e.s)));
  const Y=sum(W.map(e=>mul(e.l,e.s))),Qout=dot(p,Z.map(sq));
  ok(cmp(Y,dot(p,Z))===0,"surviving intensity");
  total=add(total,pr);EY=add(EY,mul(pr,Y));EY2=add(EY2,mul(pr,sq(Y)));EQ=add(EQ,mul(pr,Qout));
  for(let j=0;j<caps.length;j++){
    const L=caps[j],a=Z.map((x,i)=>has(active,i)&&cmp(x,L)<=0?x:z),
      Ym=dot(p,a),loss=sub(Y,Ym);
    ok(cmp(loss,div(Qout,L))<=0,"pointwise second moment clipping");
    ok(a.every(x=>cmp(x,L)<=0),"marked degree cap");
    if(cmp(loss,z)>0)stats.nontrivialTrimOutcomes++;
    lossExp[j]=add(lossExp[j],mul(pr,loss));stats.markCapOutcomeChecks++;
    if(j===caps.length-1 && cmp(Ym,mul(R(3,8),mu))>=0&&cmp(Ym,mul(R(3,4),Y))>=0){
      goodProb=add(goodProb,pr);stats.exactGoodEvents++;
      if(goodWitnesses.length<15&&cmp(pr,z)>0)goodWitnesses.push({W,a,Y,Ym});
    }
  }
  stats.sampleOutcomes++;
 }
 ok(cmp(total,one)===0&&cmp(EY,mu)===0,"exact first moment");
 ok(cmp(EY2,Y2)===0&&cmp(EQ,Q)===0,"both exact pair overlap energies");stats.energyMomentChecks+=2;
 for(let j=0;j<caps.length;j++)ok(cmp(lossExp[j],div(Q,caps[j]))<=0,"expected energy clipping loss");
 ok(cmp(goodProb,div(R(3,16),Xi))>=0,"exact promised marked-good event lower");
 const lmin=E.reduce((x,e)=>cmp(e.l,x)<0?e.l:x,E[0].l);
 for(const w of goodWitnesses)for(let b=0;b<(1<<n);b++){
   const m=BigInt(b),bad=w.W.every(e=>cmp(R(pop(e.m&m)),mul(R(1,2),lmin))<0);
   if(bad){
     const I=sum(w.a.filter((_,i)=>has(m,i)));ok(cmp(I,mul(R(2,3),w.Ym))<=0,"full-edge-small implies marked lower tail");
     stats.fixedWitnessSampleChecks++;
   }
 }
 stats.exactOutcomeBanks++;if(p.some(x=>cmp(x,p[0])!==0))stats.heterogeneousBanks++;
 stats.inactiveLabels+=p.filter(x=>cmp(x,z)===0).length;
}
const B=[
 [7,[[0,1],[0,1,2],[0,2,3],[1,4,5],[2,3,6],[0,4,6],[4,5],[0,1,2]]],
 [8,[[0,1,2,3],[0,1],[1,2,4],[2,5,6],[0,3,7],[1,6,7],[4,5,7],[2,4]]],
 [8,[[0,1,2,3,4],[0,4,5],[1,2,6],[2,3,7],[4,5,6],[6,7],[1,5],[0,7,4],[3,6]]]
];
for(const [n,edges] of B)for(let j=0;j<3;j++){
 const p=Array.from({length:n},(_,i)=>j===0?R(1,3):j===1?R(1+i%4,6):i%3===0?z:R(1+i%4,7));
 verifyOutcomes(n,edges,p,edges.map((_,i)=>R(1+(i*7)%13)));
}
function geomEnergy(points,faces,caseId){
 const n=points.length,p=points.map((_,i)=>((i*7+caseId)%5===0?z:R(1+(i+caseId)%3,6))),
 weights=faces.map((_,i)=>R(1+i%3)),T=setup(n,faces,p,weights);
 const {E,energy,K2,d,active}=T,K=Math.max(...E.map(e=>pop(e.m&active))),W=max(E.map(e=>e.s));
 stats.maxActiveLabelsPerFace=Math.max(stats.maxActiveLabelsPerFace,K);
 for(let i=0;i<E.length;i++){
   let high=0;for(let j=0;j<E.length;j++)if(j!==i&&pop(E[i].m&E[j].m&active)>=3)high++;
   ok(high<=4*K,"active high-overlap neighbors");stats.highOverlapNeighborChecks++;stats.largeOverlapPairs+=high;
 }
 ok(cmp(energy,add(mul(R(9),K2),div(mul(R(4*K+1),W),d)))<=0,"geometry automatic energy bound");
 stats.geometryEnergyChecks++;stats.geometricBanks++;
}
function tuples(a){if(!a.length)return [[]];return a[0].flatMap(x=>tuples(a.slice(1)).map(y=>[x,...y]))}
function cuboid(coords){
 const P=tuples(coords),opts=coords.map(C=>C.flatMap((x,i)=>i+1<C.length?[[x],[x,C[i+1]]]:[[x]])),F=[];
 for(const O of tuples(opts)){
   if(O.every(a=>a.length===1))continue;
   const c2=O.map(a=>a[0]+a[a.length-1]),r4=O.reduce((s,a)=>s+(a[a.length-1]-a[0])**2,0),v=[];
   ok(r4>0,"positive true circumsphere");
   for(let i=0;i<P.length;i++){
      const power4=P[i].reduce((s,x,j)=>s+(2*x-c2[j])**2,0)-r4,
       pred=O.every((a,j)=>a.includes(P[i][j]));
      ok((power4===0)===pred&&power4>=0,"actual empty cuboid face sphere");
      ok((power4-1<0)===pred,"strict actual expanded ball");
      if(pred)v.push(i);stats.actualBallSigns+=2;
   }
   F.push(mask(v));stats.actualBallFaces++;
 }
 for(let c=0;c<3;c++)geomEnergy(P,F,c)
}
cuboid([[0,2,5],[0,3,7],[0,4,9]]);
cuboid([[0,2],[0,3,7],[0,4,9]]);
function polygonProduct(){
 const A=[[R(1),z],[z,R(1)],[R(-1),z],[z,R(-1)]],
 B=[[R(1),z],[R(3,5),R(4,5)],[z,R(1)],[R(-1),z],[z,R(-1)]],
 Ap=A.map(a=>a.map(x=>mul(x,R(3,5)))),Bp=B.map(a=>a.map(x=>mul(x,R(4,5))));
 const P=Ap.flatMap(a=>Bp.map(b=>a.concat(b)));for(const p of P)ok(cmp(dot(p,p),one)===0,"actual rational S3");
 const faces=C=>{
   const ids=C.map((_,i)=>i),L=ids.map(i=>({ids:[i],n:C[i],b:dot(C[i],C[i])}));
   for(const i of ids){const j=(i+1)%C.length,n=C[i].map((x,t)=>add(x,C[j][t]));L.push({ids:[i,j],n,b:dot(n,C[i])})}
   L.push({ids,n:[z,z],b:z});return L
 };
 const F=[];
 for(const a of faces(Ap))for(const b of faces(Bp)){
   if(a.ids.length===Ap.length&&b.ids.length===Bp.length)continue;
   const v=[],n=a.n.concat(b.n),b0=add(a.b,b.b);
   let gap=null;
   for(let i=0;i<P.length;i++){
      const pred=a.ids.includes(Math.floor(i/Bp.length))&&b.ids.includes(i%Bp.length),
         g=sub(b0,dot(n,P[i]));ok(cmp(g,z)>=0&&(cmp(g,z)===0)===pred,"actual exposed product face");
      if(pred)v.push(i);else if(gap===null||cmp(g,gap)<0)gap=g;
      stats.actualCapSigns++;
   }
   ok(gap!==null&&cmp(gap,z)>0,"strict support gap");
   const threshold=sub(b0,mul(R(1,2),gap));
   for(let i=0;i<P.length;i++){ok((cmp(dot(n,P[i]),threshold)>0)===v.includes(i),"actual strict cap");stats.actualCapSigns++}
   F.push(mask(v));stats.inscribedFaces++;
 }
 for(let j=0;j<3;j++)geomEnergy(P,F,j)
}
polygonProduct();
console.log(JSON.stringify(stats,null,2));