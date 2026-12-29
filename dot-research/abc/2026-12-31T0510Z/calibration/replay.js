"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;

const sum=A=>A.reduce((s,x)=>s.add(x),q(0));


const range=n=>Array.from({length:n},(_,i)=>i),min=(a,b)=>a.cmp(b)<=0?a:b,sgn=x=>x.cmp(0);
function bitFloor(x){assert(x.cmp(0)>0,"positive dyadic logarithm");let e=x.a.toString(2).length-x.b.toString(2).length;
 let p=e>=0?q(1n<<B(e)):dyad(-e);if(p.cmp(x)>0)e--;return e;
}
function pow2(e){return e>=0?q(1n<<B(e)):dyad(-e)}
function hit(p,s,t,d){return Math.floor(s/2**(d-p.j))===p.hp&&Math.floor(t/2**p.j)===p.vp}
function gr(f,w){return dot(f,w)}
function spatial(w,lam){let l2=lam.pow(2);return [w[1].mul(lam).div(2),w[3].div(2),w[4].div(2),w[0].mul(l2).sub(w[2]).div(2)]}
let rowsChecked=0,featurePerturbations=0,signChecks=0,marginComparisons=0,strictMarginImprovements=0,interpolationIdentities=0,neighborGapChecks=0,bracketMarginUpperChecks=0,calibrationZeroNeighborChecks=0,affineDominanceChecks=0,chargeLowerChecks=0,endpointPrefixChecks=0,endpointIncidenceChecks=0,endpointGreedyBounds=0,endpointHeavyQueries=0;const banks=[];
for(let d of [3,4]){
 let n=2**d,S=range(d+1).map(j=>dyad(4*8**j)),A=[],Z=[],V=[];
 for(let s=0;s<n;s++){let a=q(1),z=0;for(let k=1;k<=d;k++)if((s>>(d-k))&1){a=a.add(S[k].mul(2));z+=18*8**(d-k)}A.push(a);Z.push(z);V.push(dyad(2*z))}
 let lam=dyad(4*Z[n-1]+12*8**d+10),lam2=lam.pow(2),P=[];
 for(let j=0;j<=d;j++)for(let hp=0;hp<2**j;hp+=2)for(let vp=0;vp<2**(d-j);vp+=2){
  let X=A[hp*2**(d-j)].sub(S[j].pow(3).div(4)),Y=S[j].pow(2).div(dyad(Z[vp*2**j])),H=Y.pow(2),L=lam2.mul(X.pow(2)).add(lam2.pow(2).mul(H.pow(2).add(H.pow(4))));
  P.push({j,hp,vp,X,Y,H,L,f:[q(1),X,X.pow(2).add(lam2.mul(H.pow(2).add(H.pow(4)))),H,H.pow(2)]});rowsChecked++;
 }
 let paths=d===3?[[2,0],[4,0],[2,2],[0,0],[6,0],[4,4]]:[[2,0],[4,0],[6,0],[2,4],[0,0],[14,0],[8,8]];
 const featureMax=P.flatMap(p=>p.f.map(z=>z.abs())).reduce(max);
 for(let [s,t] of paths){
  let a=A[s],vv=V[t],w=[a.pow(2),a.mul(-2),q(1),vv.mul(-2),vv.pow(2)],G=P.map(p=>gr(p.f,w)),truth=P.map(p=>hit(p,s,t,d));
  for(let i=0;i<P.length;i++)assert(G[i].cmp(0)===(truth[i]?-1:1),"literal original calibrated sign");
  let minAbs=G.map(z=>z.abs()).reduce(min),eps=pow2(bitFloor(minAbs)-bitFloor(featureMax)-5);
  assert(eps.mul(featureMax).mul(8).cmp(minAbs)<=0,"exact perturbation sign safety");
  let variants=[w];for(let k=0;k<5;k++)for(let sg of [-1,1])if(d===3||sg===1)variants.push(w.map((z,i)=>i===k?z.add(eps.mul(sg)):z));
  let neg=G.filter((_,i)=>truth[i]),pos=G.filter((_,i)=>!truth[i]);if(neg.length&&pos.length){let shift=neg.reduce(max).add(pos.reduce(min)).div(-2);variants.push(w.map((z,i)=>i===0?z.add(shift):z))}
  let refMargin=null;
  for(let wi=0;wi<variants.length;wi++){
   let cw=variants[wi],Zs=P.map(p=>gr(p.f,cw)),N=norm(spatial(cw,lam));assert(N.cmp(0)>0,"proper arbitrary actual affine representative");
   for(let i=0;i<P.length;i++){assert(Zs[i].cmp(0)===(truth[i]?-1:1),"actual alternate calibrated sign");signChecks++}
   if(wi>0)featurePerturbations++;
   let closest=0;for(let i=1;i<P.length;i++){
    if(Zs[i].abs().mul(q(1).add(P[closest].L)).cmp(Zs[closest].abs().mul(q(1).add(P[i].L)))<0)closest=i;marginComparisons++;
   }
   let mg={num:Zs[closest].pow(2),den:q(1).add(P[closest].L).pow(2).mul(N)}; // factor lambda^4 cancels common comparison
   if(wi===0)refMargin=mg;else if(mg.num.mul(refMargin.den).cmp(refMargin.num.mul(mg.den))>0)strictMarginImprovements++;
   for(let mode=0;mode<3;mode++){
    let W=P.map((p,i)=>mode===0?1:(mode===1?((i+1)%3===0?0:1):(p.hp%4===0?0:1)));
    let H=range(P.length).filter(i=>truth[i]&&W[i]>0);if(!H.length)continue;
    let deepest=Math.max(...H.map(i=>P[i].j)),id=H.find(i=>P[i].j===deepest),p=P[id];
    if(p.hp===0||p.hp===2**p.j-2)continue;
    let l=P.findIndex(q0=>q0.j===p.j&&q0.vp===p.vp&&q0.hp===p.hp-2),r=P.findIndex(q0=>q0.j===p.j&&q0.vp===p.vp&&q0.hp===p.hp+2);
    assert(l>=0&&r>=0&&!truth[l]&&!truth[r]&&P[l].H.eq(p.H)&&P[r].H.eq(p.H),"literal two fixed-H calibration misses");if(W[l]===0||W[r]===0)calibrationZeroNeighborChecks++;
    let dL=p.X.sub(P[l].X),dR=P[r].X.sub(p.X),D=dL.add(dR),product=dL.mul(dR);
    assert(dL.cmp(0)>0&&dR.cmp(0)>0&&(dL.eq(S[p.j-1].mul(2))||dR.eq(S[p.j-1].mul(2)))&&product.cmp(S[p.j-1].mul(2))<=0,"real adjacent prefix gap");neighborGapChecks++;
    assert(Zs[id].mul(D).eq(dR.mul(Zs[l]).add(dL.mul(Zs[r])).sub(cw[2].mul(D).mul(product))),"exact arbitrary affine quadratic interpolation");interpolationIdentities++;
    assert(cw[2].cmp(0)>0&&cw[2].pow(2).cmp(N.mul(4))<=0,"proper normalized actual curvature coefficient");
    assert(Zs[closest].pow(2).mul(4).cmp(cw[2].pow(2).mul(product.pow(2)).mul(q(1).add(P[closest].L).pow(2)))<=0,"actual new normalized margin interpolation upper");bracketMarginUpperChecks++;
   }
  }
  // Fixed arbitrary unit affine rows, compared against the universal larger margin upper.
  let jQ=Math.max(...P.filter(p=>hit(p,s,t,d)).map(p=>p.j));if(jQ<4)continue;
  let dp=P.find(p=>p.j===jQ&&hit(p,s,t,d));if(dp.hp===0||dp.hp===2**jQ-2)continue;
  let m=jQ-3;
  for(let J of [v(1,0,0,0,0),v(0,1,0,0,0),v(0,0,1,0,0),v(0,0,0,1,0),v(0,0,0,0,1),v(1,-1,1,-1,1)]){
   let W=[J[0].add(J[4]).div(lam2),J[1].mul(2).div(lam),J[0].sub(J[4]),J[2].mul(2),J[3].mul(2)],b2=q(1).div(vv),coeff=[W[0].add(W[1].mul(a)).add(W[2].mul(a.pow(2))),W[1].neg().sub(W[2].mul(a).mul(2)),W[2],W[3].mul(b2),W[4].add(W[2].mul(lam2)).mul(b2.pow(2)),W[2].mul(lam2).mul(b2.pow(4))];
   for(let p of P.filter(p=>p.j<=m&&hit(p,s,t,d))){
    let Del=a.sub(p.X),h2=p.H.mul(vv),terms=[coeff[0],coeff[1].mul(Del),coeff[2].mul(Del.pow(2)),coeff[3].mul(h2),coeff[4].mul(h2.pow(2)),coeff[5].mul(h2.pow(4))],F=sum(terms);
    assert(F.eq(gr(p.f,W)),"exact residual affine expansion on calibrated table");
    let mags=terms.map(x=>x.abs()).filter(x=>x.cmp(0)>0).sort((a,b)=>-a.cmp(b)),exc=false;
    for(let i=0;i<mags.length;i++)for(let j=i+1;j<mags.length;j++)if(mags[i].cmp(mags[j].mul(16))<=0)exc=true;
    if(exc)continue;
    assert(F.abs().cmp(mags[0].mul(q(11,16)))>=0,"six-window nonexceptional residual dominance");affineDominanceChecks++;
    let expo=Math.floor(75*4*8**jQ/896),E=q(1n<<B(expo)).div(1n<<15n);
    assert(F.abs().cmp(q(1).add(p.L).mul(S[jQ-1]).mul(2).mul(E))>=0,"new arbitrary-query bracket margin charge lower");chargeLowerChecks++;
   }
  }
 }
 banks.push({d,rows:P.length,queryPaths:paths.length});
}
// Exact dyadic-table prefix controls at all endpoint addresses and variable retained depths.
// No huge physical coordinates are needed to check the incidence after calibration.
for(let d of [4,5,6,7]){
 let n=2**d,rows=[];
 for(let j=0;j<=d;j++)for(let hp=0;hp<2**j;hp+=2)for(let vp=0;vp<2**(d-j);vp+=2)rows.push({j,hp,vp});
 for(let mode=0;mode<5;mode++){
  let weights=rows.map((p,i)=>((i*17+mode*13)%7===0)?0:1+(i+mode)%10),ql=[[],[]];
  // Include all addresses at d<=5 and a deterministic sparse bank at deeper levels.
  for(let s=0;s<n;s++)for(let t=0;t<n;t++){
   if(d>5&&(s+3*t)%11!==0&&s!==0&&s!==n-1)continue;
   let H=range(rows.length).filter(i=>weights[i]>0&&hit(rows[i],s,t,d));if(!H.length)continue;
   let jQ=Math.max(...H.map(i=>rows[i].j));if(jQ<4)continue;
   let dp=rows[H.find(i=>rows[i].j===jQ)],m=jQ-3,ep=dp.hp===0?0:dp.hp===2**jQ-2?1:-1;
   if(ep<0)continue;let ref=ep===0?0:n-1;assert(Math.floor(s/2**(d-m))===Math.floor(ref/2**(d-m)),"variable deepest endpoint exact prefix");endpointPrefixChecks++;
   for(let i=0;i<rows.length;i++)if(rows[i].j<=m){assert(hit(rows[i],s,t,d)===hit(rows[i],ref,t,d),"exact endpoint shallow incidence");endpointIncidenceChecks++}
   ql[ep].push({s,t,m,ref});
  }
  for(let ep=0;ep<2;ep++)for(let r of [3,8,16,32]){
   let marks=new Set,witness=new Set,eligible=[];
   for(let Q of ql[ep].sort((x,y)=>x.m-y.m||x.t-y.t)){
    let H=range(rows.length).filter(i=>weights[i]>0&&rows[i].j<=Q.m&&hit(rows[i],Q.ref,Q.t,d));
    if(H.reduce((s,i)=>s+weights[i],0)<r)continue;eligible.push(Q);
    if(H.some(i=>marks.has(i)))continue;
    for(let i of H){assert(!witness.has(i),"disjoint weighted endpoint interval witnesses");witness.add(i)}
    let left=i=>rows[i].vp*2**rows[i].j,right=i=>(rows[i].vp+1)*2**rows[i].j-1;
    marks.add(H.reduce((i,j)=>left(i)<=left(j)?i:j));marks.add(H.reduce((i,j)=>right(i)>=right(j)?i:j));
   }
   for(let Q of eligible){assert([...marks].some(i=>rows[i].j<=Q.m&&hit(rows[i],Q.s,Q.t,d)),"all actual endpoint shallow heavy queries hit");endpointHeavyQueries++}
   assert(marks.size*r<=2*weights.reduce((a,b)=>a+b,0),"linear endpoint interval count");endpointGreedyBounds++;
  }
 }
}
const result={rowsChecked,featurePerturbations,signChecks,marginComparisons,strictMarginImprovements,interpolationIdentities,neighborGapChecks,bracketMarginUpperChecks,calibrationZeroNeighborChecks,affineDominanceChecks,chargeLowerChecks,endpointPrefixChecks,endpointIncidenceChecks,endpointGreedyBounds,endpointHeavyQueries,banks};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
